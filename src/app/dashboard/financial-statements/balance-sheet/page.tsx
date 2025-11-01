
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


const balanceSheetData = {
    assets: {
        current: [
            { account: 'Caixa e Depósitos', value: 12500000 },
            { account: 'Clientes', value: 8750000 },
            { account: 'Outras contas a receber', value: 2500000 },
        ],
        nonCurrent: [
            { account: 'Imobilizado Corpóreo', value: 20000000 },
            { account: 'Imobilizado Incorpóreo', value: 6250000 },
        ]
    },
    liabilities: {
        current: [
            { account: 'Fornecedores', value: 10000000 },
            { account: 'Estado', value: 3750000 },
            { account: 'Outras contas a pagar', value: 1250000 },
        ],
        nonCurrent: [
            { account: 'Financiamentos Obtidos', value: 5000000 },
        ]
    },
    equity: [
        { account: 'Capital Realizado', value: 20000000 },
        { account: 'Resultados Transitados', value: 7500000 },
        { account: 'Resultado Líquido do Período', value: 2500000 },
    ]
};

const totalCurrentAssets = balanceSheetData.assets.current.reduce((sum, item) => sum + item.value, 0);
const totalNonCurrentAssets = balanceSheetData.assets.nonCurrent.reduce((sum, item) => sum + item.value, 0);
const totalAssets = totalCurrentAssets + totalNonCurrentAssets;

const totalCurrentLiabilities = balanceSheetData.liabilities.current.reduce((sum, item) => sum + item.value, 0);
const totalNonCurrentLiabilities = balanceSheetData.liabilities.nonCurrent.reduce((sum, item) => sum + item.value, 0);
const totalLiabilities = totalCurrentLiabilities + totalNonCurrentLiabilities;

const totalEquity = balanceSheetData.equity.reduce((sum, item) => sum + item.value, 0);
const totalLiabilitiesAndEquity = totalLiabilities + totalEquity;


export default function BalanceSheetPage() {
    const router = useRouter();
    
    const downloadXLSX = () => {
        const worksheet = XLSX.utils.json_to_sheet([
            { Grupo: 'Ativo Corrente', 'Sub-Grupo': '', Valor: ''},
            ...balanceSheetData.assets.current.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total Ativo Corrente', 'Sub-Grupo': '', Valor: totalCurrentAssets },
            {},
            { Grupo: 'Ativo Não Corrente', 'Sub-Grupo': '', Valor: '' },
            ...balanceSheetData.assets.nonCurrent.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total Ativo Não Corrente', 'Sub-Grupo': '', Valor: totalNonCurrentAssets },
            {},
            { Grupo: 'Total do Ativo', 'Sub-Grupo': '', Valor: totalAssets },
            {},
            { Grupo: 'Passivo Corrente', 'Sub-Grupo': '', Valor: '' },
            ...balanceSheetData.liabilities.current.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total Passivo Corrente', 'Sub-Grupo': '', Valor: totalCurrentLiabilities },
            {},
            { Grupo: 'Passivo Não Corrente', 'Sub-Grupo': '', Valor: '' },
            ...balanceSheetData.liabilities.nonCurrent.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total Passivo Não Corrente', 'Sub-Grupo': '', Valor: totalNonCurrentLiabilities },
            {},
            { Grupo: 'Capital Próprio', 'Sub-Grupo': '', Valor: '' },
            ...balanceSheetData.equity.map(i => ({ Grupo: '', 'Sub-Grupo': i.account, Valor: i.value })),
            { Grupo: 'Total Capital Próprio', 'Sub-Grupo': '', Valor: totalEquity },
            {},
            { Grupo: 'Total Passivo + Capital Próprio', 'Sub-Grupo': '', Valor: totalLiabilitiesAndEquity },
        ]);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Balanço Patrimonial');
        XLSX.writeFile(workbook, `Balanco_Patrimonial_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
    }

    const handlePrint = () => {
        window.print();
    }

  return (
    <>
        <DashboardHeader title="Balanço Patrimonial">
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
                <CardTitle className="font-headline">Balanço Patrimonial</CardTitle>
                <CardDescription>Posição financeira da empresa em 31 de Julho de 2024</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="font-headline text-lg mb-2 text-center">Ativo</h3>
                    <Table>
                        <TableHeader><TableRow><TableHead>Ativo Corrente</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {balanceSheetData.assets.current.map(item => (
                                <TableRow key={item.account}><TableCell>{item.account}</TableCell><TableCell className="text-right">{numberFormat(item.value)}</TableCell></TableRow>
                            ))}
                        </TableBody>
                        <TableFooter><TableRow><TableCell className="font-bold">Total Ativo Corrente</TableCell><TableCell className="text-right font-bold">{numberFormat(totalCurrentAssets)}</TableCell></TableRow></TableFooter>
                    </Table>
                     <Table className="mt-4">
                        <TableHeader><TableRow><TableHead>Ativo Não Corrente</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {balanceSheetData.assets.nonCurrent.map(item => (
                                <TableRow key={item.account}><TableCell>{item.account}</TableCell><TableCell className="text-right">{numberFormat(item.value)}</TableCell></TableRow>
                            ))}
                        </TableBody>
                        <TableFooter><TableRow><TableCell className="font-bold">Total Ativo Não Corrente</TableCell><TableCell className="text-right font-bold">{numberFormat(totalNonCurrentAssets)}</TableCell></TableRow></TableFooter>
                    </Table>
                     <Table className="mt-4"><TableFooter><TableRow className="bg-muted/50 hover:bg-muted/50"><TableCell className="font-headline text-lg">Total do Ativo</TableCell><TableCell className="text-right font-headline text-lg">{numberFormat(totalAssets)}</TableCell></TableRow></TableFooter></Table>
                </div>
                <div>
                    <h3 className="font-headline text-lg mb-2 text-center">Passivo e Capital Próprio</h3>
                    <Table>
                        <TableHeader><TableRow><TableHead>Passivo Corrente</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {balanceSheetData.liabilities.current.map(item => (
                                <TableRow key={item.account}><TableCell>{item.account}</TableCell><TableCell className="text-right">{numberFormat(item.value)}</TableCell></TableRow>
                            ))}
                        </TableBody>
                        <TableFooter><TableRow><TableCell className="font-bold">Total Passivo Corrente</TableCell><TableCell className="text-right font-bold">{numberFormat(totalCurrentLiabilities)}</TableCell></TableRow></TableFooter>
                    </Table>
                     <Table className="mt-4">
                        <TableHeader><TableRow><TableHead>Passivo Não Corrente</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {balanceSheetData.liabilities.nonCurrent.map(item => (
                                 <TableRow key={item.account}><TableCell>{item.account}</TableCell><TableCell className="text-right">{numberFormat(item.value)}</TableCell></TableRow>
                            ))}
                        </TableBody>
                         <TableFooter><TableRow><TableCell className="font-bold">Total Passivo Não Corrente</TableCell><TableCell className="text-right font-bold">{numberFormat(totalNonCurrentLiabilities)}</TableCell></TableRow></TableFooter>
                    </Table>
                     <Table className="mt-4">
                        <TableHeader><TableRow><TableHead>Capital Próprio</TableHead><TableHead className="text-right">Valor</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {balanceSheetData.equity.map(item => (
                                 <TableRow key={item.account}><TableCell>{item.account}</TableCell><TableCell className="text-right">{numberFormat(item.value)}</TableCell></TableRow>
                            ))}
                        </TableBody>
                        <TableFooter><TableRow><TableCell className="font-bold">Total Capital Próprio</TableCell><TableCell className="text-right font-bold">{numberFormat(totalEquity)}</TableCell></TableRow></TableFooter>
                    </Table>
                     <Table className="mt-4"><TableFooter><TableRow className="bg-muted/50 hover:bg-muted/50"><TableCell className="font-headline text-lg">Total Passivo + Capital Próprio</TableCell><TableCell className="text-right font-headline text-lg">{numberFormat(totalLiabilitiesAndEquity)}</TableCell></TableRow></TableFooter></Table>
                </div>
            </CardContent>
        </Card>
    </>
  );
}
