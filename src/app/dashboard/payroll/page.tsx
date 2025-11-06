
'use client';

import { useState } from 'react';
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, PlayCircle, Download } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';

interface PayrollRun {
    id: string;
    period: string;
    status: 'Pendente de Aprovação' | 'Aprovado' | 'Pago';
    totalAmount: number;
    processedAt: Date;
}

const initialPayrollRuns: PayrollRun[] = [
    { id: 'pay-2024-07', period: 'Julho 2024', status: 'Pago', totalAmount: 15480000, processedAt: new Date(2024, 6, 25) },
    { id: 'pay-2024-06', period: 'Junho 2024', status: 'Pago', totalAmount: 15320000, processedAt: new Date(2024, 5, 25) },
];


export default function PayrollPage() {
    const [payrollRuns, setPayrollRuns] = useState<PayrollRun[]>(initialPayrollRuns);

    const handleProcessPayroll = () => {
        const nextMonth = new Date(payrollRuns[0]?.processedAt || new Date());
        nextMonth.setMonth(nextMonth.getMonth() + 1);

        const newRun: PayrollRun = {
            id: `pay-${format(nextMonth, 'yyyy-MM')}`,
            period: format(nextMonth, 'MMMM yyyy', { locale: pt }),
            status: 'Pendente de Aprovação',
            totalAmount: 15650000, // Dummy amount
            processedAt: new Date(),
        };

        setPayrollRuns(prev => [newRun, ...prev]);
    };

  return (
    <>
      <DashboardHeader title="Processamento de Salários">
        <Button onClick={handleProcessPayroll}>
          <PlayCircle className="mr-2 h-4 w-4" /> Processar Salários do Mês
        </Button>
      </DashboardHeader>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <CardTitle className="font-headline">Histórico de Processamento</CardTitle>
                <CardDescription>
                    Acompanhe e aprove as folhas de pagamento de cada período.
                </CardDescription>
            </div>
             <div className="flex items-center gap-4">
                <Select defaultValue="all-time">
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Selecionar Período" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all-time">Todo o Histórico</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Período</TableHead>
                        <TableHead>Data de Processamento</TableHead>
                        <TableHead>Valor Total</TableHead>
                        <TableHead className="text-center">Estado</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                     {payrollRuns.map(run => (
                        <TableRow key={run.id}>
                            <TableCell className="font-medium">{run.period}</TableCell>
                            <TableCell>{format(run.processedAt, 'dd/MM/yyyy')}</TableCell>
                            <TableCell>{run.totalAmount.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA'})}</TableCell>
                            <TableCell className="text-center">
                                <Badge variant={run.status === 'Pago' ? 'default' : run.status === 'Aprovado' ? 'secondary' : 'outline'}>
                                    {run.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {run.status === 'Pendente de Aprovação' ? (
                                    <Button size="sm">Aprovar Folha</Button>
                                ) : (
                                    <Button variant="outline" size="sm"><Download className="mr-2 h-3 w-3" /> Baixar Mapa</Button>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
