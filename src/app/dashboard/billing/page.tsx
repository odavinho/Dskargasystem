import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar as CalendarIcon, FileDown, Printer } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";

export default function BillingPage() {
    const dailyRate = 8168.18;
    const daysWorked = 22;
    const baseTotal = dailyRate * daysWorked;
    const shiftBonus = baseTotal * 0.20; // Example 20% shift
    const finalTotal = baseTotal + shiftBonus;

  return (
    <>
      <DashboardHeader title="Faturação e Guias" />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Criar Fatura</CardTitle>
              <CardDescription>Preencha os detalhes para gerar uma nova fatura.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Cliente</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione um cliente" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="client-a">Cliente A</SelectItem>
                            <SelectItem value="client-b">Cliente B</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Intervalo de Datas</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                <span>Selecione as datas</span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="range" /></PopoverContent>
                    </Popover>
                </div>
                 <div className="space-y-2">
                    <Label>Diferencial de Turno</Label>
                    <RadioGroup defaultValue="none" className="flex items-center gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="none" /><Label htmlFor="none">Nenhum</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="10" id="10" /><Label htmlFor="10">10%</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="20" id="20" /><Label htmlFor="20">20%</Label></div>
                    </RadioGroup>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="daysWorked">Dias Trabalhados</Label>
                    <Input id="daysWorked" type="number" defaultValue={daysWorked} />
                </div>
                <Button className="w-full">Gerar Fatura</Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">Pré-visualização da Fatura (Guia)</CardTitle>
                        <CardDescription>Guia #G-2024-07-001</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon"><Printer className="h-4 w-4"/></Button>
                        <Button variant="outline" size="icon"><FileDown className="h-4 w-4"/></Button>
                    </div>
                </CardHeader>
                <CardContent className="p-8 border-t">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-lg font-bold font-headline text-primary">DS KARGA SISTEM</h2>
                            <p className="text-muted-foreground text-sm">Endereço da Sua Empresa</p>
                        </div>
                        <div className="text-right">
                            <h3 className="font-bold">Cliente A</h3>
                            <p className="text-muted-foreground text-sm">Endereço do Cliente</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Fatura para o período: 1 de Jul, 2024 - 31 de Jul, 2024</p>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <p>Serviços de Mão de Obra ({daysWorked} dias a Kz {dailyRate.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}/dia)</p>
                            <p className="font-medium">Kz {baseTotal.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <p>Bónus de Turno (20%)</p>
                            <p className="font-medium">Kz {shiftBonus.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <Separator />
                         <div className="flex justify-between items-center text-lg">
                            <p className="font-bold">Valor Total a Pagar</p>
                            <p className="font-bold text-primary">Kz {finalTotal.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-dashed">
                        <div className="grid grid-cols-2 gap-16">
                            <div>
                                <div className="w-full h-12 border-b"></div>
                                <p className="text-center text-sm mt-2">Assinatura do Cliente</p>
                            </div>
                             <div>
                                <div className="w-full h-12 border-b"></div>
                                <p className="text-center text-sm mt-2">DS KARGA SISTEM</p>
                            </div>
                        </div>
                    </div>

                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
