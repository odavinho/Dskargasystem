
'use client';

import { useState, useMemo, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';

import { DashboardHeader } from '@/components/dashboard/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, PlusCircle, Trash2, Users, Printer, Eraser, Search, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useCandidates, type Candidate } from '@/hooks/use-candidates';
import { Logo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { addRequisition } from '@/firebase/firestore/requisitions';

const requisitionSchema = z.object({
  guideNumber: z.string().optional(),
  requestingArea: z.string().min(1, 'Área é obrigatória'),
  responsible: z.string().min(1, 'Responsável é obrigatório'),
  requestDate: z.date({ required_error: 'Data é obrigatória' }),
  reason: z.string().min(1, 'Motivo é obrigatório'),
  mainActivities: z.string().min(1, 'Atividades são obrigatórias'),
  estimatedTime: z.string().min(1, 'Tempo estimado é obrigatório'),
  estimatedStaff: z.coerce.number().min(1, 'Pelo menos 1 pessoa é necessária'),
  budget: z.coerce.number().optional(),
  assignedWorkers: z.array(z.object({ id: z.string(), name: z.string() })).optional(),
});

export type RequisitionFormValues = z.infer<typeof requisitionSchema>;

const clients = [
    { id: 'client-1', name: 'CUCA' },
    { id: 'client-2', name: 'NOCAL' },
    { id: 'client-3', name: 'BFA' },
]

export default function NewServicePage() {
  const { candidates, loading: candidatesLoading } = useCandidates();
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const firestore = useFirestore();
  const [isPrinting, setIsPrinting] = useState(false);
  
  const form = useForm<RequisitionFormValues>({
    resolver: zodResolver(requisitionSchema),
    defaultValues: {
      requestingArea: '',
      responsible: '',
      requestDate: new Date(),
      reason: '',
      mainActivities: '',
      estimatedTime: '',
      assignedWorkers: [],
      estimatedStaff: 1,
      budget: 0,
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'assignedWorkers',
  });

  useEffect(() => {
    if (isPrinting) {
      const timer = setTimeout(() => {
        const guideNumber = form.getValues('guideNumber') || 'GUIA-A-GERAR';
        const originalTitle = document.title;
        document.title = guideNumber;
        window.print();
        document.title = originalTitle;
        setIsPrinting(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isPrinting, form]);

  const onSubmit = (data: RequisitionFormValues) => {
    if (!firestore) {
        toast({
            title: "Erro de Conexão",
            description: "Não foi possível conectar à base de dados. Tente novamente.",
            variant: "destructive"
        });
        return;
    }
    
    addRequisition(firestore, data);
    toast({
        title: "Sucesso!",
        description: "A requisição foi submetida com sucesso.",
    });
    resetForm();
  };

  const handlePrint = () => {
    setIsPrinting(true);
  }
  
  const addWorker = (candidate: Candidate) => {
    if(!fields.some(worker => worker.id === candidate.id)) {
        append({ id: candidate.id, name: candidate.name });
    }
  }

  const resetForm = () => {
    form.reset({
        requestDate: new Date(),
        assignedWorkers: [],
        estimatedStaff: 1,
        requestingArea: '',
        responsible: '',
        reason: '',
        mainActivities: '',
        estimatedTime: '',
        budget: 0,
    });
  }
  
  const filteredCandidates = useMemo(() => {
    if (!candidates) return [];
    return candidates.filter(candidate =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [candidates, searchTerm]);

  if (isPrinting) {
     return (
        <div className="print-only">
             <div className="w-[210mm] h-[297mm] mx-auto bg-white text-black p-8 flex flex-col">
                 <div className="flex justify-between items-start mb-8">
                     <div className="w-1/2">
                         <Logo />
                          <div className="text-xs mt-4 space-y-px">
                             <p className="font-bold">DS KARGA Engenhosos</p>
                             <p>Luanda, Urbanização Nova Vida, Rua 181, Casa 6024</p>
                             <p>Contribuinte: 5000870595</p>
                         </div>
                     </div>
                      <div className="w-1/2 text-right">
                         <div className='flex justify-end items-center gap-4'>
                           <div>
                             <h1 className='text-2xl font-bold font-headline'>GUIA DE REQUISIÇÃO DE MÃO DE OBRA</h1>
                             <p className='font-mono font-bold mt-2'>{form.watch('guideNumber') || 'GUIA-A-GERAR'}</p>
                           </div>
                            <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${form.watch('guideNumber') || 'GUIA-A-GERAR'}`} alt="QR Code" width={80} height={80} />
                         </div>
                     </div>
                 </div>
 
                 <Card className='shadow-none border-gray-400'>
                     <CardContent className="p-4 grid grid-cols-3 gap-4 text-sm">
                         <div><p className="font-bold">Área Solicitante:</p><p>{form.watch('requestingArea')}</p></div>
                         <div><p className="font-bold">Responsável:</p><p>{form.watch('responsible')}</p></div>
                         <div><p className="font-bold">Data:</p><p>{format(form.watch('requestDate'), 'dd/MM/yyyy')}</p></div>
                     </CardContent>
                 </Card>
                 
                 <div className='my-6 space-y-4 text-sm'>
                     <div><h4 className='font-bold text-base border-b-2 border-black pb-1 mb-2'>Motivo da Solicitação</h4><p>{form.watch('reason')}</p></div>
                     <div><h4 className='font-bold text-base border-b-2 border-black pb-1 mb-2'>Principais Atividades</h4><p>{form.watch('mainActivities')}</p></div>
                 </div>
 
                 <div className='my-6 grid grid-cols-3 gap-4 text-sm'>
                      <div className='p-2 border rounded-md border-gray-400'><p className="font-bold">Tempo Estimado:</p><p>{form.watch('estimatedTime')}</p></div>
                      <div className='p-2 border rounded-md border-gray-400'><p className="font-bold">Pessoal Estimado:</p><p>{form.watch('estimatedStaff')}</p></div>
                      <div className='p-2 border rounded-md border-gray-400'><p className="font-bold">Orçamento:</p><p>{form.watch('budget')?.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' }) || 'N/A'}</p></div>
                 </div>
                 
                 <div className="flex-grow"></div>
 
                 <div className="space-y-12">
                     <div className="grid grid-cols-3 gap-8 text-center">
                         <div>
                             <div className="border-t border-black w-full mx-auto pt-1">Chefe da Área Solicitante</div>
                         </div>
                          <div>
                             <div className="border-t border-black w-full mx-auto pt-1">Recursos Humanos (Cliente)</div>
                         </div>
                          <div>
                             <div className="border-t border-black w-full mx-auto pt-1">Diretor Fabril</div>
                         </div>
                     </div>
 
                      <div className="text-center text-xs pt-4 border-t border-black">
                         <p>Processado por computador - DS KARGA SISTEM</p>
                     </div>
                 </div>
             </div>
         </div>
    );
  }

  return (
    <>
      <DashboardHeader title="Guia de Requisição de Mão de Obra">
          <div className="print:hidden flex items-center gap-2">
            <Button variant="outline" onClick={resetForm}><Eraser className="mr-2 h-4 w-4" /> Limpar</Button>
            <Button variant="outline" onClick={handlePrint}><Printer className="mr-2 h-4 w-4" /> Imprimir Guia</Button>
            <Button onClick={form.handleSubmit(onSubmit)} disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                Guardar e Submeter
            </Button>
          </div>
      </DashboardHeader>
      <Form {...form}>
        <form className="space-y-8">
          <div className="grid gap-8 lg:grid-cols-3 print:hidden">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                    <CardTitle className="font-headline">Detalhes da Requisição</CardTitle>
                    <CardDescription>
                        Preencha as informações para gerar a guia de requisição de serviço eventual.
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className='grid md:grid-cols-3 gap-4'>
                            <FormItem>
                                <FormLabel>Nº da Guia</FormLabel>
                                <FormControl>
                                    <Input value="A ser gerado" disabled />
                                </FormControl>
                            </FormItem>
                            <FormField name="requestingArea" control={form.control} render={({ field }) => (<FormItem><FormLabel>Área Solicitante</FormLabel><FormControl><Input placeholder="Ex: Produção" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField name="responsible" control={form.control} render={({ field }) => (<FormItem><FormLabel>Responsável</FormLabel><FormControl><Input placeholder="Nome do responsável" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        </div>
                        <div className="grid md:grid-cols-3 gap-4">
                             <FormField
                                control={form.control}
                                name="requestDate"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
                                    <FormLabel>Data da Solicitação</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !field.value && "text-muted-foreground")}>
                                            <CalendarIcon className="mr-2 h-4 w-4 opacity-50" />
                                            {field.value ? format(field.value, "PPP") : <span>Selecione uma data</span>}
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start"><Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus /></PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField name="estimatedStaff" control={form.control} render={({ field }) => (<FormItem><FormLabel>Nº Pessoal Estimado</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField name="estimatedTime" control={form.control} render={({ field }) => (<FormItem><FormLabel>Tempo Estimado</FormLabel><FormControl><Input placeholder="Ex: 5 dias, 8 horas" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        </div>
                        <FormField name="reason" control={form.control} render={({ field }) => (<FormItem><FormLabel>Motivo da Solicitação</FormLabel><FormControl><Textarea placeholder="Descreva o motivo..." {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField name="mainActivities" control={form.control} render={({ field }) => (<FormItem><FormLabel>Principais Atividades a Desempenhar</FormLabel><FormControl><Textarea placeholder="Liste as atividades..." {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField name="budget" control={form.control} render={({ field }) => (<FormItem><FormLabel>Orçamento do Serviço (Opcional)</FormLabel><FormControl><Input type="number" placeholder="Kz" value={field.value ?? 0} onChange={field.onChange} /></FormControl><FormMessage /></FormItem>)} />
                    </CardContent>
                </Card>
            </div>

            <div className="lg:col-span-1 print:hidden">
                 <Card className="sticky top-8">
                     <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Users className="h-5 w-5"/>
                            Alocar Pessoal (Opcional)
                        </CardTitle>
                        <CardDescription>Selecione trabalhadores do banco de talentos para este serviço.</CardDescription>
                    </CardHeader>
                    <CardContent className='space-y-4'>
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Pesquisar trabalhador..." 
                                className="pl-8"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="max-h-60 overflow-y-auto pr-2 space-y-2">
                           {candidatesLoading ? (
                                <p className='text-sm text-muted-foreground'>A carregar trabalhadores...</p>
                           ) : (
                            <>
                                {filteredCandidates.map(candidate => (
                                    <div key={candidate.id} className="flex items-center justify-between p-2 border rounded-md text-sm">
                                        <div>
                                            <p className="font-medium">{candidate.name}</p>
                                            <p className="text-xs text-muted-foreground">{candidate.role || 'N/A'}</p>
                                        </div>
                                        <Button type="button" size="sm" variant="outline" onClick={() => addWorker(candidate)} disabled={fields.some(w => w.id === candidate.id)}>
                                            <PlusCircle className="mr-2 h-4 w-4" />
                                            Alocar
                                        </Button>
                                    </div>
                                ))}
                                {filteredCandidates.length === 0 && !candidatesLoading && (
                                     <p className="text-sm text-muted-foreground text-center py-4">Nenhum trabalhador encontrado.</p>
                                )}
                            </>
                           )}
                        </div>
                        <Separator />
                         <h4 className='font-medium'>Pessoal Alocado</h4>
                         {fields.length > 0 ? (
                             <ul className="space-y-2">
                                {fields.map((worker, index) => (
                                    <li key={worker.id} className="flex items-center justify-between text-sm p-2 bg-muted/50 rounded-md">
                                        <span>{worker.name}</span>
                                        <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => remove(index)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground text-center py-2">Nenhum trabalhador alocado.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
}
