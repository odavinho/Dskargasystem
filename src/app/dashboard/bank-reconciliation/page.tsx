
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GitBranch } from "lucide-react";

export default function BankReconciliationPage() {
  return (
    <>
      <DashboardHeader title="Conciliação Bancária" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <GitBranch className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Conciliação Bancária</CardTitle>
          <CardDescription>
            Compare os seus registos internos com os extratos bancários.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
