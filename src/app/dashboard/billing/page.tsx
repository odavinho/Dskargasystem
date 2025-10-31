
'use client';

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Calendar as CalendarIcon, FileDown, Printer } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/icons";
import Image from "next/image";

const invoiceItems = [
    {
      code: 'ESVRV',
      description: 'EQUIPAMENTO SISTEMA VRV dos 72 Quartos, Corredores 12 Unidades',
      price: 146736261.00,
      quantity: 1,
      tax: 14.00,
      discount: 0.00,
    },
    {
      code: 'SAD',
      description: 'SERVICOS DE ALVENARIA 6 PISOS',
      price: 1053333.33,
      quantity: 6,
      tax: 14.00,
      discount: 0.00,
    },
    {
      code: 'SVIVRV',
      description: 'SERVICO DE REMOCAO E INSTALACAO DE SISTEMA VRV',
      price: 45000000.00,
      quantity: 1,
      tax: 14.00,
      discount: 0.00,
    },
];

const calculateTotals = () => {
    const totalIliquido = invoiceItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const imposto = totalIliquido * 0.14; // Assuming a flat 14% tax for simplicity from the image
    const total = totalIliquido + imposto;
    
    return {
        totalIliquido,
        imposto,
        total,
        desconto: 0,
        retencao: 0,
    };
};

export default function BillingPage() {
    const { totalIliquido, imposto, total, desconto, retencao } = calculateTotals();

  return (
    <>
      <DashboardHeader title="Faturação" />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Gerar Fatura</CardTitle>
              <CardDescription>Preencha os detalhes para criar uma nova fatura.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Cliente</Label>
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Selecione um cliente" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="client-a">Hotel Ekuikui I</SelectItem>
                            <SelectItem value="client-b">Cliente B</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Data de Emissão</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                <span>26 de Junho, 2025</span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0"><Calendar /></PopoverContent>
                    </Popover>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="reference">Referência (PP)</Label>
                    <Input id="reference" defaultValue="PP 2025/30" />
                </div>
                <Button className="w-full">Gerar Fatura</Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
            <Card className="print:shadow-none print:border-none">
                <CardHeader className="flex flex-row items-center justify-between print:hidden">
                    <div>
                        <CardTitle className="font-headline">Pré-visualização da Fatura</CardTitle>
                        <CardDescription>Factura n.º FT 2025/152</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={() => window.print()}><Printer className="h-4 w-4"/></Button>
                        <Button variant="outline" size="icon"><FileDown className="h-4 w-4"/></Button>
                    </div>
                </CardHeader>
                <CardContent className="p-8 border-t bg-white text-black dark:bg-gray-950 dark:text-white print:p-0 print:border-none">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-2/3">
                            <Logo />
                            <div className="text-xs mt-4 space-y-px">
                                <p className="font-bold">DS Karga Sistem Formação e Consultoria Empresarial</p>
                                <p>Morro Bento, Rua da Imetro, Casa S/N Luanda-Angola</p>
                                <p>Tel: (244) 935463191</p>
                                <p>Web: www.dskargasistem.com</p>
                                <p>E-mail: info@dskargasistem.com</p>
                                <p>Contribuinte: 5000205133</p>
                            </div>
                        </div>
                        <div className="w-1/3 text-right">
                           <div className="w-24 h-24 ml-auto mb-4">
                             <Image src="https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=DSKargaSistem" alt="QR Code" width={96} height={96} />
                           </div>
                           <div className="text-xs">
                                <p className="font-bold">Exmo.(s) Sr(s)</p>
                                <p>Hotel Ekuikui I</p>
                                <p>Rua Torres Garcia, Cidade Alta – Huambo</p>
                                <p>Huambo - Angola</p>
                           </div>
                        </div>
                    </div>
                    
                    <div className="mb-4 text-sm font-bold border-b-2 border-black pb-1">
                        Factura n.º FT 2025/152 (Referente a PP 2025/30)
                    </div>

                    <div className="grid grid-cols-4 gap-4 text-xs border-b-2 border-black pb-2">
                        <div>
                            <p className="font-bold">Data de emissão</p>
                            <p>2025-06-26</p>
                        </div>
                        <div>
                            <p className="font-bold">Contribuinte</p>
                            <p>54170778298</p>
                        </div>
                        <div>
                            <p className="font-bold">Vencimento</p>
                            <p>2025-06-26</p>
                        </div>
                        <div>
                            <p className="font-bold">V/ Ref.</p>
                        </div>
                    </div>
                    <div className="mt-2 text-xs border-b-2 border-black pb-2">
                        <p className="font-bold">Observações</p>
                    </div>

                    <div className="my-4">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-gray-100 dark:bg-gray-800 text-xs">
                                    <TableHead className="text-black dark:text-white">Código</TableHead>
                                    <TableHead className="text-black dark:text-white">Descrição</TableHead>
                                    <TableHead className="text-right text-black dark:text-white">Preço Uni.</TableHead>
                                    <TableHead className="text-center text-black dark:text-white">Qtd.</TableHead>
                                    <TableHead className="text-center text-black dark:text-white">Taxa/IVA %</TableHead>
                                    <TableHead className="text-center text-black dark:text-white">Desc. %</TableHead>
                                    <TableHead className="text-right text-black dark:text-white">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="text-xs">
                                {invoiceItems.map((item) => {
                                    const itemTotal = item.price * item.quantity;
                                    return (
                                    <TableRow key={item.code} className="border-b border-gray-300">
                                        <TableCell className="font-medium">{item.code}</TableCell>
                                        <TableCell>{item.description}</TableCell>
                                        <TableCell className="text-right">{item.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                        <TableCell className="text-center">{item.quantity.toFixed(2)}</TableCell>
                                        <TableCell className="text-center">{item.tax.toFixed(2)}%</TableCell>
                                        <TableCell className="text-center">{item.discount.toFixed(2)}%</TableCell>
                                        <TableCell className="text-right font-bold">{itemTotal.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                    </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="flex justify-between gap-8 mt-8 text-xs">
                        <div className="w-2/3">
                            <h4 className="font-bold border-b border-black">Imposto/IVA</h4>
                            <div className="flex justify-between mt-1">
                                <span>IVA (14.00%)</span>
                                <span>{totalIliquido.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
                                <span className="font-bold">{imposto.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
                            </div>
                            <div className="mt-4">
                                <h4 className="font-bold border-b border-black">Bens e Serviços</h4>
                                <p className="mt-1">Os bens/serviços foram colocados à disposição do adquirente na data e local do documento</p>
                            </div>
                            <div className="mt-4">
                                <h4 className="font-bold border-b border-black">Dados Bancários</h4>
                                <p className="mt-1">Banco BIC Beneficiário: DS KARGA SISTEM</p>
                                <p>Nº de Conta: 1234567891011</p>
                                <p>IBAN: AO06005100001234567891011</p>
                            </div>
                        </div>
                        <div className="w-1/3 p-4 bg-gray-100 dark:bg-gray-800">
                            <h4 className="font-bold text-center border-b border-gray-400 pb-1 mb-2">Sumário</h4>
                            <div className="space-y-1">
                                <div className="flex justify-between"><p>Total ilíquido:</p><p>{totalIliquido.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</p></div>
                                <div className="flex justify-between"><p>Desconto:</p><p>{desconto.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</p></div>
                                <div className="flex justify-between"><p>Sem Imposto/IVA/c Desc.:</p><p>{totalIliquido.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</p></div>
                                <div className="flex justify-between"><p>Imposto/IVA:</p><p>{imposto.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</p></div>
                                <div className="flex justify-between"><p>Retenção: (0,00%)</p><p>{retencao.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</p></div>
                                <Separator className="my-2 bg-gray-400" />
                                <div className="flex justify-between font-bold text-sm"><p>Total:</p><p>{total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</p></div>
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

    