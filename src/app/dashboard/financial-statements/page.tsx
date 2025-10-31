
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Receipt } from "lucide-react";

export default function FinancialStatementsPage() {
  return (
    <>
      <DashboardHeader title="Demonstrações Financeiras" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <Receipt className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Demonstrações Financeiras</CardTitle>
          <CardDescription>
            Gere o Balanço, a Demonstração de Resultados e outras demonstrações essenciais.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
