
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FolderKanban } from "lucide-react";

export default function ChartOfAccountsPage() {
  return (
    <>
      <DashboardHeader title="Plano de Contas" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <FolderKanban className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Plano de Contas (PGC)</CardTitle>
          <CardDescription>
            Gestão das classes e contas em conformidade com o PGC de Angola.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
