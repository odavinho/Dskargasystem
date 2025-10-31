
'use client';

import { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { DashboardHeader } from '@/components/dashboard/header';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, Trash2, Printer } from 'lucide-react';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';

const paymentSchema = z.object({
  workers: z.array(
    z.object({
      name: z.string().optional(),
      department: z.string().optional(),
      category: z.string().optional(),
      daysWorked: z.coerce.number().default(0),
      baseSalary: z.coerce.number().default(0),
    })
  ),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

const numberFormat = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
      minimumFractionDigits: 2,
    }).format(value);
};


export default function PaymentGuidePage() {
  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      workers: [{ name: '', department: '', category: '', daysWorked: 22, baseSalary: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'workers',
  });

  const watchWorkers = form.watch('workers');

  const calculatedValues = watchWorkers.map(worker => {
      const { daysWorked, baseSalary } = worker;
      const dailyValue = daysWorked > 0 ? baseSalary / daysWorked : 0;
      const grossTotal = dailyValue * daysWorked;
      const retention = grossTotal * 0.065;
      const netTotal = grossTotal - retention;
      
      return {
          dailyValue,
          grossTotal,
          retention,
          netTotal
      };
  });

  return (
    <>
      <DashboardHeader title="Guia de Pagamento de Serviços Eventuais">
        <Button onClick={() => window.print()}><Printer className="mr-2"/> Imprimir Guia</Button>
      </DashboardHeader>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gerar Guia de Pagamento</CardTitle>
          <CardDescription>
            Preencha os dados para calcular o pagamento dos trabalhadores de serviços eventuais.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className='min-w-[200px]'>Nome</TableHead>
                      <TableHead className='min-w-[150px]'>Departamento</TableHead>
                      <TableHead className='min-w-[150px]'>Categoria</TableHead>
                      <TableHead className='min-w-[120px]'>Nº Dias Trab.</TableHead>
                      <TableHead className='min-w-[180px]'>Vencimento Base</TableHead>
                      <TableHead className='min-w-[150px]'>Valor Dia</TableHead>
                      <TableHead className='min-w-[180px]'>Total Bruto</TableHead>
                      <TableHead className='min-w-[180px]'>Retenção (6,5%)</TableHead>
                      <TableHead className='min-w-[180px]'>Total Líquido</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fields.map((field, index) => (
                      <TableRow key={field.id}>
                        <TableCell>
                          <FormField control={form.control} name={`workers.${index}.name`} render={({ field }) => ( <FormItem><FormControl><Input {...field} /></FormControl></FormItem>)} />
                        </TableCell>
                        <TableCell>
                          <FormField control={form.control} name={`workers.${index}.department`} render={({ field }) => ( <FormItem><FormControl><Input {...field} /></FormControl></FormItem>)} />
                        </TableCell>
                        <TableCell>
                            <FormField control={form.control} name={`workers.${index}.category`} render={({ field }) => ( <FormItem><FormControl><Input {...field} /></FormControl></FormItem>)} />
                        </TableCell>
                         <TableCell>
                             <FormField control={form.control} name={`workers.${index}.daysWorked`} render={({ field }) => ( <FormItem><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                        </TableCell>
                        <TableCell>
                             <FormField control={form.control} name={`workers.${index}.baseSalary`} render={({ field }) => ( <FormItem><FormControl><Input type="number" {...field} /></FormControl></FormItem>)} />
                        </TableCell>
                         <TableCell className="font-medium">
                           {numberFormat(calculatedValues[index]?.dailyValue || 0)}
                        </TableCell>
                        <TableCell className="font-medium">
                           {numberFormat(calculatedValues[index]?.grossTotal || 0)}
                        </TableCell>
                        <TableCell className="font-medium text-destructive">
                           -{numberFormat(calculatedValues[index]?.retention || 0)}
                        </TableCell>
                         <TableCell className="font-bold text-primary">
                           {numberFormat(calculatedValues[index]?.netTotal || 0)}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" onClick={() => remove(index)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => append({ name: '', department: '', category: '', daysWorked: 22, baseSalary: 0 })}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Trabalhador
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
