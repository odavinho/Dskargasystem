
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Contact } from "lucide-react";

export default function PurchaseSuppliersPage() {
  return (
    <>
      <DashboardHeader title="Fornecedores" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <Contact className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Gestão de Fornecedores</CardTitle>
          <CardDescription>
            Base de dados centralizada de todos os fornecedores da empresa.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve...</p>
        </CardContent>
      </Card>
    </>
  );
}
