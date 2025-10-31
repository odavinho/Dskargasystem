
'use client';

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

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
import { CalendarIcon, PlusCircle, Trash2, Users } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useCandidates, type Candidate } from '@/hooks/use-candidates';

const serviceSchema = z.object({
  type: z.enum(['contrato-fixo', 'servico-eventual']),
  clientId: z.string().min(1, 'Cliente é obrigatório'),
  startDate: z.date({ required_error: 'Data de início é obrigatória' }),
  endDate: z.date().optional(),
  description: z.string().optional(),
  workersNeeded: z.coerce.number().optional(),
  assignedWorkers: z.array(z.object({ id: z.string(), name: z.string() })).optional(),
});

type ServiceFormValues = z.infer<typeof serviceSchema>;

// Mock data, replace with real data
const clients = [
    { id: 'client-1', name: 'Cliente A' },
    { id: 'client-2', name: 'Cliente B' },
]

export default function NewServicePage() {
  const { candidates, loading: candidatesLoading } = useCandidates();
  
  const form = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      type: 'contrato-fixo',
      assignedWorkers: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'assignedWorkers',
  });

  const serviceType = form.watch('type');

  const onSubmit = (data: ServiceFormValues) => {
    console.log(data);
    // Here you would add logic to save the service to Firestore
  };
  
  const addWorker = (candidate: Candidate) => {
    // Prevent adding the same worker twice
    if(!fields.some(worker => worker.id === candidate.id)) {
        append({ id: candidate.id, name: candidate.name });
    }
  }


  return (
    <>
      <DashboardHeader title="Criar Novo Serviço" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Detalhes do Serviço</CardTitle>
                  <CardDescription>
                    Preencha as informações principais do serviço a ser prestado.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Serviço</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="contrato-fixo">Contrato Fixo (Mão de Obra)</SelectItem>
                            <SelectItem value="servico-eventual">Serviço Eventual</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="clientId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cliente</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                           <FormControl>
                            <SelectTrigger><SelectValue placeholder="Selecione um cliente" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {clients.map(client => (
                                <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                            <FormLabel>Data de Início</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                <FormControl>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )}
                                    >
                                    {field.value ? format(field.value, "PPP") : <span>Selecione uma data</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                         <FormField
                        control={form.control}
                        name="endDate"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                            <FormLabel>Data de Fim (Opcional)</FormLabel>
                             <Popover>
                                <PopoverTrigger asChild>
                                <FormControl>
                                    <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )}
                                    >
                                    {field.value ? format(field.value, "PPP") : <span>Selecione uma data</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                   </div>
                  
                  {serviceType === 'servico-eventual' && (
                     <>
                        <Separator />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Descrição do Serviço Eventual</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Descreva o trabalho a ser realizado..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="workersNeeded"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nº de Trabalhadores Necessários</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="Ex: 5" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                     </>
                  )}
                </CardContent>
              </Card>

              {serviceType === 'servico-eventual' && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Alocar Trabalhadores</CardTitle>
                        <CardDescription>Selecione trabalhadores do banco de talentos para este serviço.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="max-h-80 overflow-y-auto pr-2">
                           {candidatesLoading ? (
                                <p>A carregar candidatos...</p>
                           ) : (
                            <ul className="space-y-2">
                                {candidates.map(candidate => (
                                    <li key={candidate.id} className="flex items-center justify-between p-2 border rounded-md">
                                        <div>
                                            <p className="font-medium">{candidate.name}</p>
                                            <p className="text-sm text-muted-foreground">{candidate.role || 'N/A'}</p>
                                        </div>
                                        <Button type="button" size="sm" variant="outline" onClick={() => addWorker(candidate)} disabled={fields.some(w => w.id === candidate.id)}>
                                            <PlusCircle className="mr-2 h-4 w-4" />
                                            Adicionar
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                           )}
                        </div>
                    </CardContent>
                </Card>
              )}


            </div>

            <div className="lg:col-span-1">
                <Card className="sticky top-8">
                     <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Users className="h-5 w-5"/>
                            Trabalhadores Alocados
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {fields.length > 0 ? (
                             <ul className="space-y-2">
                                {fields.map((worker, index) => (
                                    <li key={worker.id} className="flex items-center justify-between text-sm">
                                        <span>{worker.name}</span>
                                        <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => remove(index)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground text-center py-4">Nenhum trabalhador alocado.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit">Guardar Serviço</Button>
          </div>
        </form>
      </Form>
    </>
  );
}
