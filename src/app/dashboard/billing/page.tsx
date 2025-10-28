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
      <DashboardHeader title="Billing & Invoicing" />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Create Invoice</CardTitle>
              <CardDescription>Fill in the details to generate a new invoice.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Client</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Select a client" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="client-a">Client A</SelectItem>
                            <SelectItem value="client-b">Client B</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Date Range</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                <span>Select dates</span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar mode="range" /></PopoverContent>
                    </Popover>
                </div>
                 <div className="space-y-2">
                    <Label>Shift Differential</Label>
                    <RadioGroup defaultValue="none" className="flex items-center gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="none" /><Label htmlFor="none">None</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="10" id="10" /><Label htmlFor="10">10%</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="20" id="20" /><Label htmlFor="20">20%</Label></div>
                    </RadioGroup>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="daysWorked">Days Worked</Label>
                    <Input id="daysWorked" type="number" defaultValue={daysWorked} />
                </div>
                <Button className="w-full">Generate Invoice</Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline">Invoice Preview (Guia)</CardTitle>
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
                            <h2 className="text-lg font-bold font-headline text-primary">Workforce Pro</h2>
                            <p className="text-muted-foreground text-sm">Your Company Address</p>
                        </div>
                        <div className="text-right">
                            <h3 className="font-bold">Client A</h3>
                            <p className="text-muted-foreground text-sm">Client Address</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">Invoice for period: Jul 1, 2024 - Jul 31, 2024</p>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                            <p>Manpower Services ({daysWorked} days at Kz {dailyRate.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}/day)</p>
                            <p className="font-medium">Kz {baseTotal.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <p>Shift Bonus (20%)</p>
                            <p className="font-medium">Kz {shiftBonus.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <Separator />
                         <div className="flex justify-between items-center text-lg">
                            <p className="font-bold">Total Amount Due</p>
                            <p className="font-bold text-primary">Kz {finalTotal.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                    </div>

                    <div className="mt-16 pt-8 border-t border-dashed">
                        <div className="grid grid-cols-2 gap-16">
                            <div>
                                <div className="w-full h-12 border-b"></div>
                                <p className="text-center text-sm mt-2">Client Signature</p>
                            </div>
                             <div>
                                <div className="w-full h-12 border-b"></div>
                                <p className="text-center text-sm mt-2">Workforce Pro</p>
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
