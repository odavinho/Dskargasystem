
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
import { Receipt, AreaChart, BarChart } from "lucide-react";

export default function FinancialStatementsPage() {
  return (
    <>
      <DashboardHeader title="Demonstrações Financeiras e Fiscais" />
       <Card className="mb-8 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Receipt className="text-primary"/> Relatórios Financeiros e Fiscais</CardTitle>
          <CardDescription>
            Gere as demonstrações financeiras e outros mapas contabilísticos essenciais para a sua empresa.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center gap-2"><BarChart />Balanço Patrimonial</CardTitle>
            <CardDescription>Posição financeira da empresa num dado momento (ativos, passivos e capital próprio).</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">Analise a estrutura de capital e a liquidez da sua empresa.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Gerar Relatório</Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center gap-2"><AreaChart />Demonstração de Resultados</CardTitle>
            <CardDescription>Desempenho financeiro ao longo de um período (proveitos, custos e resultado líquido).</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">Avalie a rentabilidade e a eficiência operacional do seu negócio.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Gerar Relatório</Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col opacity-60">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Demonstração de Fluxos de Caixa</CardTitle>
            <CardDescription>Análise das entradas e saídas de caixa operacionais, de investimento e de financiamento.</CardDescription>
          </CardHeader>
           <CardContent className="flex-grow">
             <p className="text-sm text-muted-foreground">Acompanhe a capacidade da empresa para gerar caixa.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" disabled>Gerar Relatório (em breve)</Button>
          </CardFooter>
        </Card>
        
         <Card className="flex flex-col opacity-60">
          <CardHeader>
            <CardTitle className="font-headline text-lg">Extrato de Conta (Razão)</CardTitle>
            <CardDescription>Visualize todos os movimentos de uma conta específica do PGC ao longo de um período.</CardDescription>
          </CardHeader>
           <CardContent className="flex-grow">
             <p className="text-sm text-muted-foreground">Analise em detalhe o saldo e as transações de cada conta.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" disabled>Gerar Relatório (em breve)</Button>
          </CardFooter>
        </Card>

      </div>
    </>
  );
}
