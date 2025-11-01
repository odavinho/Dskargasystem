
'use client';

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Receipt, Download } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableFooter
  } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


const numberFormat = (value: number) => {
    return new Intl.NumberFormat('pt-AO', {
      style: 'currency',
      currency: 'AOA',
    }).format(value);
};


export default function FinancialStatementsPage() {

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
      <DashboardHeader title="Demonstrações Financeiras e Fiscais">
        <Button><Download className="mr-2 h-4 w-4" /> Baixar Pacote de Relatórios</Button>
      </DashboardHeader>
       <Card className="mb-8 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Receipt className="text-primary"/> Relatórios Financeiros e Fiscais</CardTitle>
          <CardDescription>
            Gere e visualize as demonstrações financeiras essenciais para a sua empresa.
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="balance-sheet">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="balance-sheet">Balanço Patrimonial</TabsTrigger>
            <TabsTrigger value="income-statement">Demonstração de Resultados</TabsTrigger>
        </TabsList>
        <TabsContent value="balance-sheet">
            <Card className="mt-4">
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
        </TabsContent>
        <TabsContent value="income-statement">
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
        </TabsContent>
      </Tabs>
    </>
  );
}
