
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter
} from '@/components/ui/table';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { addJournalEntry, type JournalEntryFormValues } from '@/firebase/firestore/journal';
import { FilePlus, CalendarIcon, Trash2, PlusCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, toDate } from 'date-fns';
import { pt } from 'date-fns/locale';

// Mock data, in real app this would be fetched
const pgcAccounts = [
  { code: '11', name: 'Imobilizações Corpóreas' },
  { code: '113', name: 'Equipamento Básico' },
  { code: '12', name: 'Imobilizações Incorpóreas' },
  { code: '211', name: 'Mercadorias' },
  { code: '311', name: 'Clientes c/c' },
  { code: '321', name: 'Fornecedores c/c' },
  { code: '343', name: 'Imposto sobre o Rendimento do Trabalho' },
  { code: '344', name: 'Imposto de Consumo' },
  { code: '41', name: 'Depósitos à Ordem' },
  { code: '43', name: 'Caixa' },
  { code: '51', name: 'Capital' },
  { code: '61', name: 'Custo das Mercadorias Vendidas e Matérias Consumidas' },
  { code: '62', name: 'Fornecimentos e Serviços Externos' },
  { code: '631', name: 'Remunerações' },
  { code: '635', name: 'Encargos sobre Remunerações' },
  { code: '71', name: 'Vendas' },
  { code: '72', name: 'Prestações de Serviços' },
  { code: '88', name: 'Resultado Líquido do Exercício' },
];

const transactionTemplates = {
    'salary': {
        description: 'Pagamento de salários referente ao mês de ',
        lines: [
            { accountId: '631', type: 'debit' },
            { accountId: '41', type: 'credit' },
        ]
    },
    'sales': {
        description: 'Venda de mercadorias a ',
        lines: [
            { accountId: '43', type: 'debit' }, // Caixa
            { accountId: '71', type: 'credit' }, // Vendas
        ]
    },
    'purchase': {
        description: 'Compra de mercadorias a ',
        lines: [
            { accountId: '211', type: 'debit' }, // Mercadorias
            { accountId: '41', type: 'credit' }, // Depósitos à Ordem
        ]
    }
};


const entryLineSchema = z.object({
    accountId: z.string().min(1, 'Conta é obrigatória'),
    accountName: z.string().optional(),
    debit: z.coerce.number().min(0).default(0),
    credit: z.coerce.number().min(0).default(0),
});

const journalEntrySchema = z.object({
    date: z.date({ required_error: 'A data é obrigatória.' }),
    documentRef: z.string().optional(),
    description: z.string().min(1, 'Descrição é obrigatória.'),
    lines: z.array(entryLineSchema).min(2, 'São necessárias pelo menos duas linhas.'),
}).superRefine((data, ctx) => {
    const totalDebit = data.lines.reduce((acc, line) => acc + line.debit, 0);
    const totalCredit = data.lines.reduce((acc, line) => acc + line.credit, 0);
    if (Math.abs(totalDebit - totalCredit) > 0.001) { // Use tolerance for float comparison
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'O total de débitos e créditos deve ser igual.',
            path: ['lines'],
        });
    }
});



const numberFormat = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
};


export function JournalEntryDialog() {
    const { toast } = useToast();
    const firestore = useFirestore();
    const [open, setOpen] = useState(false);
    
    const form = useForm<JournalEntryFormValues>({
        resolver: zodResolver(journalEntrySchema),
        defaultValues: {
            date: new Date(),
            description: '',
            documentRef: '',
            lines: [
                { accountId: '', accountName: '', debit: 0, credit: 0 },
                { accountId: '', accountName: '', debit: 0, credit: 0 },
            ],
        },
    });

    const { fields, append, remove, replace } = useFieldArray({
        control: form.control,
        name: "lines",
    });

    const watchLines = form.watch('lines');

    const handleTransactionTypeChange = (type: keyof typeof transactionTemplates) => {
        const template = transactionTemplates[type];
        const monthName = format(form.getValues('date'), 'MMMM', { locale: pt });
        form.setValue('description', template.description + (type === 'salary' ? monthName : ''));

        const newLines = template.lines.map(line => {
            const account = pgcAccounts.find(a => a.code === line.accountId);
            return {
                accountId: account?.code || '',
                accountName: account?.name || '',
                debit: 0,
                credit: 0
            }
        });
        replace(newLines);
    };

    const handleValueChange = (index: number, field: 'debit' | 'credit', value: number) => {
        const currentLines = form.getValues('lines');
        const otherField = field === 'debit' ? 'credit' : 'debit';
        
        // Update the field that was changed
        currentLines[index][field] = value;
        currentLines[index][otherField] = 0; // Ensure only one value per line

        // Simple auto-balance for 2 lines
        if(currentLines.length === 2) {
            const otherIndex = index === 0 ? 1 : 0;
            currentLines[otherIndex][otherField] = value;
            currentLines[otherIndex][field] = 0;
        }

        replace(currentLines);
    }

    const totals = useMemo(() => {
        return watchLines.reduce((acc, line) => ({
            debit: acc.debit + (line.debit || 0),
            credit: acc.credit + (line.credit || 0),
        }), { debit: 0, credit: 0 });
    }, [watchLines]);

    const isBalanced = useMemo(() => totals.debit > 0 && Math.abs(totals.debit - totals.credit) < 0.001, [totals]);

    const onSubmit = async (data: JournalEntryFormValues) => {
        if (!firestore) {
            toast({
                title: "Erro",
                description: "A base de dados não está disponível.",
                variant: "destructive"
            });
            return;
        }
        try {
            await addJournalEntry(firestore, data);
            toast({
                title: 'Lançamento Submetido!',
                description: 'O seu lançamento foi registado com sucesso.',
            });
            form.reset({
                 date: new Date(),
                 description: '',
                 documentRef: '',
                 lines: [
                     { accountId: '', accountName: '', debit: 0, credit: 0 },
                     { accountId: '', accountName: '', debit: 0, credit: 0 },
                 ],
            });
            setOpen(false);
        } catch (error) {
             toast({
                title: 'Erro ao Guardar',
                description: 'Não foi possível guardar o lançamento.',
                variant: "destructive"
            });
        }
    };

    const handleAccountSelect = (lineIndex: number, accountCode: string) => {
        const account = pgcAccounts.find(a => a.code === accountCode);
        if(account) {
            form.setValue(`lines.${lineIndex}.accountId`, account.code);
            form.setValue(`lines.${lineIndex}.accountName`, account.name);
        }
    }


    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button><FilePlus className="mr-2 h-4 w-4" /> Novo Lançamento</Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle className="font-headline">Novo Lançamento no Livro Diário</DialogTitle>
                    <DialogDescription>Registe uma nova transação contabilística.</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-3 gap-4 items-end">
                             <FormItem>
                                <FormLabel>Tipo de Transação (Modelo)</FormLabel>
                                 <Select onValueChange={(value) => handleTransactionTypeChange(value as keyof typeof transactionTemplates)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecione um modelo..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="salary">Pagamento de Salários</SelectItem>
                                        <SelectItem value="sales">Venda a Dinheiro</SelectItem>
                                        <SelectItem value="purchase">Compra a Dinheiro</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormItem>
                            <FormField name="date" control={form.control} render={({ field }) => (
                                <FormItem>
                                <FormLabel>Data do Lançamento</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                        <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !field.value && "text-muted-foreground")}>
                                            <CalendarIcon className="mr-2 opacity-50" />
                                            {field.value ? format(field.value, "PPP", { locale: pt }) : <span>Selecione a data</span>}
                                        </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent>
                                </Popover>
                                <FormMessage />
                                </FormItem>
                            )} />
                             <FormField name="documentRef" control={form.control} render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Documento de Suporte</FormLabel>
                                    <FormControl><Input placeholder="Ex: Fatura FT001/24" {...field} /></FormControl>
                                </FormItem>
                             )} />
                        </div>
                         <FormField name="description" control={form.control} render={({ field }) => (
                            <FormItem>
                                <FormLabel>Descrição do Movimento</FormLabel>
                                <FormControl><Textarea placeholder="Descreva a natureza da transação" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                         )} />

                        <div className="border rounded-md">
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-1/2">Conta</TableHead>
                                        <TableHead className="text-right">Débito</TableHead>
                                        <TableHead className="text-right">Crédito</TableHead>
                                        <TableHead className="w-12"></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {fields.map((field, index) => (
                                        <TableRow key={field.id}>
                                            <TableCell>
                                                <FormField
                                                    control={form.control}
                                                    name={`lines.${index}.accountId`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                          <Popover>
                                                                <PopoverTrigger asChild>
                                                                    <FormControl>
                                                                        <Button variant="outline" role="combobox" className={cn("w-full justify-between", !field.value && "text-muted-foreground")}>
                                                                            {field.value ? `${form.watch(`lines.${index}.accountId`)} - ${form.watch(`lines.${index}.accountName`)}` : "Selecione uma conta"}
                                                                        </Button>
                                                                    </FormControl>
                                                                </PopoverTrigger>
                                                                <PopoverContent className="w-[400px] p-0">
                                                                     <Command>
                                                                        <CommandInput placeholder="Pesquisar conta..." className="h-9" />
                                                                        <CommandList>
                                                                            <CommandEmpty>Nenhuma conta encontrada.</CommandEmpty>
                                                                            <CommandGroup>
                                                                                {pgcAccounts.map((account) => (
                                                                                    <CommandItem
                                                                                        value={`${account.code} - ${account.name}`}
                                                                                        key={account.code}
                                                                                        onSelect={() => handleAccountSelect(index, account.code)}
                                                                                    >
                                                                                    {account.code} - {account.name}
                                                                                    </CommandItem>
                                                                                ))}
                                                                            </CommandGroup>
                                                                        </CommandList>
                                                                    </Command>
                                                                </PopoverContent>
                                                            </Popover>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <FormField control={form.control} name={`lines.${index}.debit`} render={({ field }) => (<FormItem><FormControl><Input type="number" className="text-right" value={field.value} onChange={(e) => handleValueChange(index, 'debit', parseFloat(e.target.value) || 0)} /></FormControl></FormItem>)} />
                                            </TableCell>
                                            <TableCell>
                                                <FormField control={form.control} name={`lines.${index}.credit`} render={({ field }) => (<FormItem><FormControl><Input type="number" className="text-right" value={field.value} onChange={(e) => handleValueChange(index, 'credit', parseFloat(e.target.value) || 0)}/></FormControl></FormItem>)} />
                                            </TableCell>
                                            <TableCell>
                                                 <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 2}>
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                                 <TableFooter>
                                    <TableRow>
                                        <TableCell><Button type="button" variant="outline" size="sm" onClick={() => append({ accountId: '', accountName: '', debit: 0, credit: 0 })}><PlusCircle className="mr-2"/>Adicionar Linha</Button></TableCell>
                                        <TableCell className="text-right font-bold">{numberFormat(totals.debit)}</TableCell>
                                        <TableCell className="text-right font-bold">{numberFormat(totals.credit)}</TableCell>
                                        <TableCell></TableCell>
                                    </TableRow>
                                </TableFooter>
                            </Table>
                        </div>
                         {form.formState.errors.lines && (
                             <p className="text-sm font-medium text-destructive">{form.formState.errors.lines.root?.message}</p>
                         )}

                        <DialogFooter>
                            <DialogClose asChild><Button type="button" variant="outline">Cancelar</Button></DialogClose>
                            <Button type="submit" disabled={!isBalanced || form.formState.isSubmitting}>
                                {form.formState.isSubmitting && <Loader2 className="mr-2 animate-spin"/>}
                                Guardar Lançamento
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
