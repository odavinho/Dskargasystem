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
      <DashboardHeader title="Settings" />
      <div className="max-w-2xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Application Settings</CardTitle>
                <CardDescription>Manage global settings for the platform. Only administrators can make changes here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Billing</h3>
                    <div className="space-y-2">
                        <Label htmlFor="daily-rate">Default Daily Rate (Kz)</Label>
                        <Input id="daily-rate" type="number" defaultValue="8168.18" />
                        <p className="text-sm text-muted-foreground">This is the default rate used for generating invoices.</p>
                    </div>
                </div>

                <div className="space-y-4">
                     <h3 className="font-semibold text-lg">Tax Configuration</h3>
                     <div className="space-y-2">
                        <Label htmlFor="inss-rate">INSS Rate (%)</Label>
                        <Input id="inss-rate" type="number" defaultValue="3" />
                     </div>
                      <div className="space-y-2">
                        <Label htmlFor="irt-rate">IRT Rate (%)</Label>
                        <Input id="irt-rate" type="number" defaultValue="10" />
                     </div>
                </div>
                
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Warning</AlertTitle>
                    <AlertDescription>
                        Changes made here will affect all future calculations. Please proceed with caution.
                    </AlertDescription>
                </Alert>

                <div className="flex justify-end">
                    <Button>Save Settings</Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
