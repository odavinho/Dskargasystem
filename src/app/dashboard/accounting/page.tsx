
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Book } from "lucide-react";

export default function AccountingDashboardPage() {
  return (
    <>
      <DashboardHeader title="Dashboard Contabilístico" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <Book className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Dashboard Contabilístico</CardTitle>
          <CardDescription>
            O seu centro de controlo para todas as operações contabilísticas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
