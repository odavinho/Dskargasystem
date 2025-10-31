
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export default function PurchaseOrdersPage() {
  return (
    <>
      <DashboardHeader title="Ordens de Compra" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <Briefcase className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Ordens de Compra</CardTitle>
          <CardDescription>
            Acompanhe o estado de todas as ordens de compra emitidas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
