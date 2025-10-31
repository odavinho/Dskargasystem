
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";

export default function AiAnalysisPage() {
  return (
    <>
      <DashboardHeader title="Análise com IA" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <BrainCircuit className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Análise Financeira com IA</CardTitle>
          <CardDescription>
            Receba insights e previsões com base nos seus dados financeiros.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
