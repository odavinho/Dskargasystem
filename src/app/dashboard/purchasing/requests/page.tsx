
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function PurchaseRequestsPage() {
  return (
    <>
      <DashboardHeader title="Solicitações de Compra" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <FileText className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Solicitações de Compra</CardTitle>
          <CardDescription>
            Visualize e aprove ou rejeite as solicitações de compra pendentes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
