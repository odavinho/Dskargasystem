import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function SettingsPage() {
  return (
    <>
      <DashboardHeader title="Configurações" />
      <div className="max-w-2xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Configurações da Aplicação</CardTitle>
                <CardDescription>Gira as configurações globais da plataforma. Apenas administradores podem fazer alterações aqui.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Faturação</h3>
                    <div className="space-y-2">
                        <Label htmlFor="daily-rate">Taxa Diária Padrão (Kz)</Label>
                        <Input id="daily-rate" type="number" defaultValue="8168.18" />
                        <p className="text-sm text-muted-foreground">Esta é a taxa padrão usada para gerar faturas.</p>
                    </div>
                </div>

                <div className="space-y-4">
                     <h3 className="font-semibold text-lg">Configuração de Impostos</h3>
                     <div className="space-y-2">
                        <Label htmlFor="inss-rate">Taxa INSS (%)</Label>
                        <Input id="inss-rate" type="number" defaultValue="3" />
                     </div>
                      <div className="space-y-2">
                        <Label htmlFor="irt-rate">Taxa IRT (%)</Label>
                        <Input id="irt-rate" type="number" defaultValue="10" />
                     </div>
                </div>
                
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Aviso</AlertTitle>
                    <AlertDescription>
                        As alterações feitas aqui afetarão todos os cálculos futuros. Por favor, proceda com cautela.
                    </AlertDescription>
                </Alert>

                <div className="flex justify-end">
                    <Button>Guardar Configurações</Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
