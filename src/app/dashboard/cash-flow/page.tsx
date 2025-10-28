
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ArrowUpCircle, ArrowDownCircle, DollarSign } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function CashFlowPage() {
  return (
    <>
      <DashboardHeader title="Fluxo de Caixa">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Nova Transação
        </Button>
      </DashboardHeader>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receitas (Últimos 30 dias)</CardTitle>
                <ArrowUpCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Kz 2,500,000.00</div>
                <p className="text-xs text-muted-foreground">Total de entradas</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Despesas (Últimos 30 dias)</CardTitle>
                <ArrowDownCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Kz 1,850,000.00</div>
                <p className="text-xs text-muted-foreground">Total de saídas</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Saldo Atual</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">Kz 650,000.00</div>
                <p className="text-xs text-muted-foreground">Receitas - Despesas</p>
            </CardContent>
        </Card>
      </div>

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
