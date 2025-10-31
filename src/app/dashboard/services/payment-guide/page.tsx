

'use client';

import { useEffect, useState } from 'react';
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
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, Printer } from 'lucide-react';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { services, type Service } from '@/lib/data';


const paymentSchema = z.object({
  workers: z.array(
    z.object({
      id: z.string().optional(),
      name: z.string().optional(),
      department: z.string().optional(),
      category: z.string().optional(),
      daysWorked: z.coerce.number().default(0),
      baseSalary: z.coerce.number().default(0),
      dailyValue: z.coerce.number().default(0),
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
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      workers: [],
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: 'workers',
  });

  const watchWorkers = form.watch('workers');
  
  const handleServiceChange = (serviceId: string) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      const allocated = service.allocatedWorkers?.map(w => ({
        id: w.id,
        name: w.name,
        department: '',
        category: '',
        daysWorked: 22,
        baseSalary: 0,
        dailyValue: 0,
      })) || [];
      replace(allocated);
    } else {
        setSelectedService(null);
        replace([]);
    }
  };


  const handleValueChange = (index: number, field: 'baseSalary' | 'dailyValue' | 'daysWorked', value: number) => {
    const worker = watchWorkers[index];
    let { baseSalary, dailyValue, daysWorked } = worker;

    if (field === 'daysWorked') {
        daysWorked = value;
        if (dailyValue > 0) {
            baseSalary = dailyValue * 22; // Recalculate base salary based on daily value
        } else if (baseSalary > 0) {
            dailyValue = daysWorked > 0 ? baseSalary / 22 : 0;
        }
    } else if (field === 'dailyValue') {
      dailyValue = value;
      baseSalary = dailyValue * 22; // Assume 22 working days for base salary
    } else if (field === 'baseSalary') {
      baseSalary = value;
      dailyValue = baseSalary > 0 ? baseSalary / 22 : 0;
    }

    // Update form state for all potentially changed fields
    form.setValue(`workers.${index}.daysWorked`, daysWorked, { shouldValidate: true });
    form.setValue(`workers.${index}.dailyValue`, dailyValue, { shouldValidate: true });
    form.setValue(`workers.${index}.baseSalary`, baseSalary, { shouldValidate: true });
  };


  const calculatedValues = watchWorkers.map(worker => {
      const { daysWorked, dailyValue } = worker;
      const grossTotal = dailyValue * daysWorked;
      const retention = grossTotal * 0.065;
      const netTotal = grossTotal - retention;
      
      return {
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
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <CardTitle className="font-headline">Gerar Guia de Pagamento</CardTitle>
                <CardDescription>
                    Selecione um serviço para preencher automaticamente os trabalhadores.
                </CardDescription>
            </div>
             <div className="space-y-2 w-full md:w-auto md:min-w-[250px]">
                <Label>Selecionar Serviço</Label>
                 <Select onValueChange={handleServiceChange}>
                    <SelectTrigger>
                        <SelectValue placeholder="Selecione um serviço..." />
                    </SelectTrigger>
                    <SelectContent>
                        {services.filter(s => s.type === 'Baseado em evento').map(service => (
                            <SelectItem key={service.id} value={service.id}>
                                {service.client} - {service.id}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </div>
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
                    {fields.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={10} className='text-center py-10 text-muted-foreground'>
                                Selecione um serviço para ver os trabalhadores alocados.
                            </TableCell>
                        </TableRow>
                    ) : fields.map((field, index) => (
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
                             <FormField control={form.control} name={`workers.${index}.daysWorked`} render={({ field }) => ( <FormItem><FormControl><Input type="number" {...field} onChange={(e) => handleValueChange(index, 'daysWorked', parseFloat(e.target.value) || 0)} /></FormControl></FormItem>)} />
                        </TableCell>
                        <TableCell>
                             <FormField control={form.control} name={`workers.${index}.baseSalary`} render={({ field }) => ( <FormItem><FormControl><Input type="number" {...field} onChange={(e) => handleValueChange(index, 'baseSalary', parseFloat(e.target.value) || 0)} /></FormControl></FormItem>)} />
                        </TableCell>
                         <TableCell>
                           <FormField control={form.control} name={`workers.${index}.dailyValue`} render={({ field }) => ( <FormItem><FormControl><Input type="number" {...field} onChange={(e) => handleValueChange(index, 'dailyValue', parseFloat(e.target.value) || 0)} /></FormControl></FormItem>)} />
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
                onClick={() => append({ name: '', department: '', category: '', daysWorked: 22, baseSalary: 0, dailyValue: 0 })}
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
