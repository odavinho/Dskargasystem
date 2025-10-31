
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Scale } from "lucide-react";

export default function JournalPage() {
  return (
    <>
      <DashboardHeader title="Lançamentos (Livro Diário)" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <Scale className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Lançamentos Contabilísticos</CardTitle>
          <CardDescription>
            Registo de todos os movimentos financeiros (partidas dobradas) da empresa.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
