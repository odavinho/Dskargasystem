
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
import { Download, ArrowLeft } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
  } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import * as XLSX from 'xlsx';
import { format } from "date-fns";
import { useRouter } from "next/navigation";


const numberFormat = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
    }).format(value);
};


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


export default function IncomeStatementPage() {
    const router = useRouter();

    const downloadXLSX = () => {
        const worksheet = XLSX.utils.json_to_sheet([
            { Grupo: 'Proveitos', 'Sub-Grupo': '', Valor: '' },
            ...incomeStatementData.revenue.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total de Proveitos', 'Sub-Grupo': '', Valor: totalRevenue },
            {},
            { Grupo: 'Custos', 'Sub-Grupo': '', Valor: '' },
            ...incomeStatementData.expenses.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total de Custos', 'Sub-Grupo': '', Valor: totalExpenses },
            {},
            { Grupo: 'Resultado Líquido do Período', 'Sub-Grupo': '', Valor: netIncome },
        ]);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Demonstração de Resultados');
        XLSX.writeFile(workbook, `Demonstracao_Resultados_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
    }

    const handlePrint = () => {
        window.print();
    }

  return (
    <>
        <DashboardHeader title="Demonstração de Resultados">
            <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Retroceder
            </Button>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button><Download className="mr-2 h-4 w-4" /> Baixar Relatório</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onSelect={downloadXLSX}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                    <DropdownMenuItem onSelect={handlePrint}>Exportar para PDF</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </DashboardHeader>

        <div className="print-only">
             {/* Print layout would go here, for now it just prints the card */}
        </div>

        <Card className="mt-4 print-this">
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
