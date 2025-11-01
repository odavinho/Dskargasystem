
'use client';

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
  } from "@/components/ui/table";


const numberFormat = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
    }).format(value);
};


export default function IncomeStatementPage() {

    const incomeStatementData = {
        revenue: [
            { account: 'Vendas', value: 8500000 },
            { account: 'Prestações de Serviços', value: 1500000 },
        ],
        expenses: [
            { account: 'Custo das Mercadorias Vendidas', value: -4200000 },
            { account: 'Custos com Pessoal', value: -1800000 },
            { account: 'Fornecimentos e Serviços Externos', value: -1000000 },
            { account: 'Outros Custos Operacionais', value: -500000 },
        ]
    };

    const totalRevenue = incomeStatementData.revenue.reduce((sum, item) => sum + item.value, 0);
    const totalExpenses = incomeStatementData.expenses.reduce((sum, item) => sum + item.value, 0);
    const netIncome = totalRevenue + totalExpenses;


  return (
    <>
        <DashboardHeader title="Demonstração de Resultados">
            <Button><Download className="mr-2 h-4 w-4" /> Baixar Relatório</Button>
        </DashboardHeader>
        <Card className="mt-4">
            <CardHeader>
                <CardTitle className="font-headline">Demonstração de Resultados</CardTitle>
                <CardDescription>Desempenho financeiro para o período de Julho de 2024</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Descrição</TableHead>
                            <TableHead className="text-right">Valor</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow className="font-semibold bg-muted/30"><TableCell>Proveitos</TableCell><TableCell></TableCell></TableRow>
                         {incomeStatementData.revenue.map(item => (
                            <TableRow key={item.account}><TableCell className="pl-8">{item.account}</TableCell><TableCell className="text-right">{numberFormat(item.value)}</TableCell></TableRow>
                        ))}
                        <TableRow className="font-semibold"><TableCell>Total de Proveitos</TableCell><TableCell className="text-right">{numberFormat(totalRevenue)}</TableCell></TableRow>
                        
                        <TableRow className="font-semibold bg-muted/30"><TableCell>Custos</TableCell><TableCell></TableCell></TableRow>
                         {incomeStatementData.expenses.map(item => (
                            <TableRow key={item.account}><TableCell className="pl-8">{item.account}</TableCell><TableCell className="text-right text-destructive">{numberFormat(item.value)}</TableCell></TableRow>
                        ))}
                        <TableRow className="font-semibold"><TableCell>Total de Custos</TableCell><TableCell className="text-right text-destructive">{numberFormat(totalExpenses)}</TableCell></TableRow>
                    </TableBody>
                    <TableFooter>
                        <TableRow className="bg-muted/50 hover:bg-muted/50">
                            <TableCell className="font-headline text-lg">Resultado Líquido do Período</TableCell>
                            <TableCell className={`text-right font-headline text-lg ${netIncome >= 0 ? 'text-green-600' : 'text-destructive'}`}>{numberFormat(netIncome)}</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </CardContent>
         </Card>
    </>
  );
}

