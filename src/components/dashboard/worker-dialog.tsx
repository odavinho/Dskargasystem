
'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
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
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { addWorker, updateWorker } from '@/firebase/firestore/workers';
import { Loader2 } from 'lucide-react';
import { Worker } from '@/app/dashboard/workers/page';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const workerSchema = z.object({
    name: z.string().min(1, 'O nome é obrigatório.'),
    role: z.string().min(1, 'A função é obrigatória.'),
    department: z.string().min(1, 'O departamento é obrigatório.'),
    category: z.string().optional(),
    baseSalary: z.coerce.number().min(0, 'O salário deve ser um valor positivo.'),
    contractStatus: z.enum(['Ativo', 'Suspenso', 'Concluído'], {
        required_error: "O estado do contrato é obrigatório."
    }),
});

type WorkerFormValues = z.infer<typeof workerSchema>;

interface WorkerDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    worker: Worker | null;
}

export function WorkerDialog({ open, onOpenChange, worker }: WorkerDialogProps) {
    const { toast } = useToast();
    const firestore = useFirestore();

    const form = useForm<WorkerFormValues>({
        resolver: zodResolver(workerSchema),
    });

    useEffect(() => {
        if (worker) {
            form.reset(worker);
        } else {
            form.reset({
                name: '',
                role: '',
                department: '',
                category: '',
                baseSalary: 0,
                contractStatus: 'Ativo',
            });
        }
    }, [worker, open, form]);

    const onSubmit = async (data: WorkerFormValues) => {
        if (!firestore) return;
        try {
            if (worker) {
                await updateWorker(firestore, worker.id, data);
                 toast({ title: 'Sucesso!', description: 'Os dados do trabalhador foram atualizados.' });
            } else {
                const newWorkerId = await addWorker(firestore, data);
                toast({ title: 'Sucesso!', description: 'O novo trabalhador foi adicionado.' });
            }
            onOpenChange(false);
        } catch (error) {
            toast({
                title: 'Erro!',
                description: 'Não foi possível guardar os dados do trabalhador.',
                variant: 'destructive',
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-headline">{worker ? 'Editar Trabalhador' : 'Adicionar Novo Trabalhador'}</DialogTitle>
                    <DialogDescription>
                        Preencha os detalhes do trabalhador.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField name="name" control={form.control} render={({ field }) => ( <FormItem> <FormLabel>Nome Completo</FormLabel> <FormControl><Input placeholder="Nome do trabalhador" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField name="role" control={form.control} render={({ field }) => ( <FormItem> <FormLabel>Função</FormLabel> <FormControl><Input placeholder="Ex: Estivador" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField name="department" control={form.control} render={({ field }) => ( <FormItem> <FormLabel>Departamento</FormLabel> <FormControl><Input placeholder="Ex: Logística" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField name="category" control={form.control} render={({ field }) => ( <FormItem> <FormLabel>Categoria Profissional</FormLabel> <FormControl><Input placeholder="Ex: Mão de Obra I" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField name="baseSalary" control={form.control} render={({ field }) => ( <FormItem> <FormLabel>Salário Base (AKZ)</FormLabel> <FormControl><Input type="number" placeholder="0" {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField name="contractStatus" control={form.control} render={({ field }) => ( 
                            <FormItem> 
                                <FormLabel>Estado do Contrato</FormLabel> 
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecione o estado..." />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Ativo">Ativo</SelectItem>
                                        <SelectItem value="Suspenso">Suspenso</SelectItem>
                                        <SelectItem value="Concluído">Concluído</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage /> 
                            </FormItem> 
                        )}/>

                        <DialogFooter>
                            <DialogClose asChild><Button type="button" variant="outline">Cancelar</Button></DialogClose>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Guardar
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
