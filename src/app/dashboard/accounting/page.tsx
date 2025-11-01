
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Book, Landmark, Banknote, FilePlus, FolderKanban, Receipt, TrendingUp, TrendingDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";


export default function AccountingDashboardPage() {
  return (
    <>
      <DashboardHeader title="Dashboard de Contabilidade" />
       <Card className="mb-8 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Book className="text-primary"/> Visão Geral Contabilística</CardTitle>
          <CardDescription>
            A saúde financeira da sua empresa em conformidade com o PGC de Angola.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Ativos</CardTitle>
            <Landmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Kz 50.0M</div>
            <p className="text-xs text-muted-foreground">Balanço atualizado hoje</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Passivos</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Kz 20.0M</div>
            <p className="text-xs text-muted-foreground">Capital Próprio: Kz 30.0M</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proveitos (Este Mês)</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Kz 8.5M</div>
            <p className="text-xs text-muted-foreground">+10% vs. mês passado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Custos (Este Mês)</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Kz 4.2M</div>
            <p className="text-xs text-muted-foreground">Margem Bruta de 50.6%</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Acesso Rápido</CardTitle>
            <CardDescription>Navegue para os principais módulos de contabilidade.</CardDescription>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Link href="/dashboard/accounting/journal" passHref>
                <Button variant="outline" className="w-full h-20 flex-col gap-2">
                    <FilePlus />
                    <span>Novo Lançamento no Diário</span>
                </Button>
            </Link>
            <Link href="/dashboard/accounting/chart-of-accounts" passHref>
                <Button variant="outline" className="w-full h-20 flex-col gap-2">
                    <FolderKanban />
                    <span>Consultar Plano de Contas</span>
                </Button>
            </Link>
            <Link href="/dashboard/financial-statements" passHref>
                <Button variant="outline" className="w-full h-20 flex-col gap-2">
                    <Receipt />
                    <span>Gerar Relatórios Financeiros</span>
                </Button>
            </Link>
        </CardContent>
      </Card>
    </>
  );
}
