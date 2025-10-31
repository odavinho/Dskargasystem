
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
import { PlusCircle, ArrowUpCircle, ArrowDownCircle, DollarSign, TrendingUp } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";

const chartData = [
  { month: "Jan", revenue: 4000, expenses: 2400 },
  { month: "Feb", revenue: 3000, expenses: 1398 },
  { month: "Mar", revenue: 5000, expenses: 3800 },
  { month: "Apr", revenue: 2780, expenses: 3908 },
  { month: "May", revenue: 1890, expenses: 4800 },
  { month: "Jun", revenue: 2390, expenses: 3800 },
  { month: "Jul", revenue: 3490, expenses: 4300 },
]

const chartConfig = {
  revenue: {
    label: "Receitas",
    color: "hsl(var(--chart-2))",
  },
  expenses: {
    label: "Despesas",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig;


export default function CashFlowPage() {
  return (
    <>
      <DashboardHeader title="Fluxo de Caixa">
        <Button variant="outline">
          <ArrowDownCircle className="mr-2 h-4 w-4" /> Nova Despesa
        </Button>
        <Button>
          <ArrowUpCircle className="mr-2 h-4 w-4" /> Nova Receita
        </Button>
      </DashboardHeader>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receitas (Últimos 30 dias)</CardTitle>
                <ArrowUpCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Kz 2,500,000.00</div>
                <p className="text-xs text-muted-foreground">+15.2% vs mês anterior</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Despesas (Últimos 30 dias)</CardTitle>
                <ArrowDownCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Kz 1,850,000.00</div>
                <p className="text-xs text-muted-foreground">+8.1% vs mês anterior</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resultado Líquido</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-green-600">Kz 650,000.00</div>
                <p className="text-xs text-muted-foreground">Receitas - Despesas</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Saldo em Caixa</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Kz 1,235,450.10</div>
                <p className="text-xs text-muted-foreground">Saldo atual total</p>
            </CardContent>
        </Card>
      </div>

       <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline">Evolução do Fluxo de Caixa</CardTitle>
          <CardDescription>Análise de receitas e despesas ao longo do tempo.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <AreaChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `Kz ${Number(value) / 1000}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area dataKey="expenses" type="natural" fill="var(--color-expenses)" fillOpacity={0.4} stroke="var(--color-expenses)" stackId="a" />
              <Area dataKey="revenue" type="natural" fill="var(--color-revenue)" fillOpacity={0.4} stroke="var(--color-revenue)" stackId="a" />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Últimas Transações</CardTitle>
          <CardDescription>
            Registo de todas as entradas e saídas de caixa.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell className="font-medium">Pagamento Fatura #0012 - Cliente A</TableCell>
                    <TableCell>2024-07-28</TableCell>
                    <TableCell><Badge>Receita</Badge></TableCell>
                    <TableCell className="text-right font-medium text-green-600">+ Kz 850,000.00</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell className="font-medium">Pagamento de Salários - Julho</TableCell>
                    <TableCell>2024-07-25</TableCell>
                    <TableCell><Badge variant="destructive">Despesa</Badge></TableCell>
                    <TableCell className="text-right font-medium text-destructive">- Kz 1,200,000.00</TableCell>
                </TableRow>
                 <TableRow>
                    <TableCell className="font-medium">Compra de EPIs</TableCell>
                    <TableCell>2024-07-22</TableCell>
                    <TableCell><Badge variant="destructive">Despesa</Badge></TableCell>
                    <TableCell className="text-right font-medium text-destructive">- Kz 350,000.00</TableCell>
                </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
