import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart } from "lucide-react";

export default function ReportsPage() {
  return (
    <>
      <DashboardHeader title="Relatórios" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <BarChart className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Relatórios Avançados</CardTitle>
          <CardDescription>
            Esta seção conterá relatórios mais detalhados e personalizáveis.
            <br />
            Os principais relatórios estão disponíveis no painel principal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
