
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function SupervisionPage() {
  return (
    <>
      <DashboardHeader title="Relatórios Diários de Supervisão">
        <Button asChild>
            <Link href="/dashboard/supervision/new">Criar Novo Relatório</Link>
        </Button>
      </DashboardHeader>
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <ClipboardCheck className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Relatórios de Supervisão</CardTitle>
          <CardDescription>
            Histórico de todos os relatórios diários submetidos pelos supervisores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
