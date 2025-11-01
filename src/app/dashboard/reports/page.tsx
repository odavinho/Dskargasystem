
'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart, Calendar as CalendarIcon, Download, FileText, PieChart, TrendingUp, Users, Shield, MoreVertical } from "lucide-react";
import { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";
import { pt } from "date-fns/locale";
import * as XLSX from 'xlsx';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
import { ReportsPrintLayout } from '@/components/dashboard/reports-print-layout';

// Mock data for reports - in a real app, this would come from state or API calls
const reportData = {
    finance: [
        { Categoria: 'Total Faturado', Valor: 5250130 },
        { Categoria: 'Total Despesas', Valor: 3120450 },
        { Categoria: 'Lucro Bruto', Valor: 2129680 },
    ],
    rh: [
        { Categoria: 'Trabalhadores Ativos', Valor: 852 },
        { Categoria: 'Taxa de Assiduidade Média (%)', Valor: 98.5 },
        { Categoria: 'Total Salários Processados', Valor: 15480000 },
    ],
    services: [
        { Categoria: 'Requisições Totais', Valor: 48 },
        { Categoria: 'Aprovadas', Valor: 35 },
        { Categoria: 'Pendentes', Valor: 10 },
        { Categoria: 'Rejeitadas', Valor: 3 },
    ],
    purchasing: [
        { Categoria: 'Ordens de Compra Emitidas', Valor: 124 },
        { Categoria: 'Valor Total Gasto', Valor: 8975200 },
        { Categoria: 'Principal Fornecedor', Valor: 'Fornecedor de EPIs Lda' },
    ],
    inventory: [
        { Categoria: 'Itens em Stock Baixo', Valor: 5 },
        { Categoria: 'Itens Fora de Stock', Valor: 2 },
        { Categoria: 'Valor Total do Inventário', Valor: 1230800 },
    ],
};

type ReportData = { Categoria: string, Valor: string | number }[];
type ReportKey = keyof typeof reportData;
type MultiReportData = { title: string, data: ReportData };

function downloadXLSX(data: ReportData, filename: string) {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Relatório');
    XLSX.writeFile(workbook, `${filename}.xlsx`);
}

function downloadGeneralXLSX(allData: typeof reportData) {
    const workbook = XLSX.utils.book_new();
    
    Object.entries(allData).forEach(([key, data]) => {
        const title = key.charAt(0).toUpperCase() + key.slice(1);
        const worksheet = XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(workbook, worksheet, title);
    });

    const filename = `Relatorio_Geral_${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
    XLSX.writeFile(workbook, filename);
}

export default function ReportsPage() {
    const [date, setDate] = useState<DateRange | undefined>({
        from: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        to: addDays(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0), 0),
    });

    const [printData, setPrintData] = useState<{title: string; data: ReportData | MultiReportData[]} | null>(null);

    const handlePrint = (title: string, data: ReportData) => {
        setPrintData({ title, data });
        setTimeout(() => {
            window.print();
        }, 100); 
    };
    
    const handlePrintGeneral = () => {
        const allReportsData: MultiReportData[] = Object.entries(reportData).map(([key, data]) => ({
            title: `Relatório de ${key.charAt(0).toUpperCase() + key.slice(1)}`,
            data: data
        }));
        setPrintData({ title: 'Relatório Geral', data: allReportsData });
        setTimeout(() => {
            window.print();
        }, 100);
    }
    
    // Effect to clear print data after printing
    useEffect(() => {
        if (printData) {
            const afterPrint = () => {
                setPrintData(null);
            };
            window.addEventListener('afterprint', afterPrint);
            return () => window.removeEventListener('afterprint', afterPrint);
        }
    }, [printData]);

    if (printData) {
        if (Array.isArray(printData.data)) {
            return (
                <div className="print-only">
                    {printData.data.map((report, index) => (
                        <ReportsPrintLayout 
                            key={index} 
                            title={report.title} 
                            dateRange={date} 
                            data={report.data}
                            isGeneral={true}
                            isLast={index === (printData.data as MultiReportData[]).length - 1}
                        />
                    ))}
                </div>
            );
        }
        return <ReportsPrintLayout title={printData.title} dateRange={date} data={printData.data as ReportData} />;
    }

  return (
    <>
      <DashboardHeader title="Relatórios Avançados">
        <div className='flex items-center gap-2'>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                    id="date"
                    variant={"outline"}
                    className="w-[300px] justify-start text-left font-normal"
                    >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                        date.to ? (
                        <>
                            {format(date.from, "LLL dd, y", { locale: pt })} -{" "}
                            {format(date.to, "LLL dd, y", { locale: pt })}
                        </>
                        ) : (
                        format(date.from, "LLL dd, y")
                        )
                    ) : (
                        <span>Selecione uma data</span>
                    )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                    <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                    locale={pt}
                    />
                </PopoverContent>
            </Popover>
            <Select defaultValue='all'>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filtrar por Área" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Todas as Áreas</SelectItem>
                    <SelectItem value="financeiro">Financeiro</SelectItem>
                    <SelectItem value="rh">Recursos Humanos</SelectItem>
                    <SelectItem value="servicos">Serviços</SelectItem>
                    <SelectItem value="compras">Compras</SelectItem>
                </SelectContent>
            </Select>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button><Download className="mr-2 h-4 w-4" /> Baixar Relatório Geral</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => downloadGeneralXLSX(reportData)}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                    <DropdownMenuItem onClick={handlePrintGeneral}>Exportar para PDF</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </DashboardHeader>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Card>
            <CardHeader>
                <div className='flex items-start justify-between'>
                    <div>
                        <CardTitle className="font-headline text-lg flex items-center gap-2"><TrendingUp/> Relatório Financeiro</CardTitle>
                        <CardDescription>Faturação, despesas e lucros.</CardDescription>
                    </div>
                    <FileText className='h-6 w-6 text-muted-foreground'/>
                </div>
            </CardHeader>
            <CardContent className='text-sm space-y-2'>
                <div className='flex justify-between'><span className='text-muted-foreground'>Total Faturado:</span> <span className='font-bold'>Kz 5,250,130.00</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Total Despesas:</span> <span className='font-bold'>Kz 3,120,450.00</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Lucro Bruto:</span> <span className='font-bold text-green-600'>Kz 2,129,680.00</span></div>
            </CardContent>
            <CardFooter>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" /> Exportar</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => downloadXLSX(reportData.finance, 'relatorio_financeiro')}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint('Relatório Financeiro', reportData.finance)}>Exportar para PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
        </Card>
         <Card>
            <CardHeader>
                 <div className='flex items-start justify-between'>
                    <div>
                        <CardTitle className="font-headline text-lg flex items-center gap-2"><Users/> Relatório de RH</CardTitle>
                        <CardDescription>Assiduidade, salários e pessoal.</CardDescription>
                    </div>
                    <FileText className='h-6 w-6 text-muted-foreground'/>
                </div>
            </CardHeader>
            <CardContent className='text-sm space-y-2'>
                <div className='flex justify-between'><span className='text-muted-foreground'>Trabalhadores Ativos:</span> <span className='font-bold'>852</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Taxa de Assiduidade Média:</span> <span className='font-bold'>98.5%</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Total Salários Processados:</span> <span className='font-bold'>Kz 15,480,000.00</span></div>
            </CardContent>
            <CardFooter>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" /> Exportar</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => downloadXLSX(reportData.rh, 'relatorio_rh')}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint('Relatório de RH', reportData.rh)}>Exportar para PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
        </Card>
        <Card>
            <CardHeader>
                 <div className='flex items-start justify-between'>
                    <div>
                        <CardTitle className="font-headline text-lg flex items-center gap-2"><BarChart/> Relatório de Serviços</CardTitle>
                        <CardDescription>Análise de requisições de serviço.</CardDescription>
                    </div>
                    <FileText className='h-6 w-6 text-muted-foreground'/>
                </div>
            </CardHeader>
            <CardContent className='text-sm space-y-2'>
                <div className='flex justify-between'><span className='text-muted-foreground'>Requisições Totais:</span> <span className='font-bold'>48</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Aprovadas:</span> <span className='font-bold text-green-600'>35</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Pendentes:</span> <span className='font-bold text-yellow-600'>10</span></div>
                 <div className='flex justify-between'><span className='text-muted-foreground'>Rejeitadas:</span> <span className='font-bold text-red-600'>3</span></div>
            </CardContent>
            <CardFooter>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" /> Exportar</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => downloadXLSX(reportData.services, 'relatorio_servicos')}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint('Relatório de Serviços', reportData.services)}>Exportar para PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
        </Card>
         <Card>
            <CardHeader>
                 <div className='flex items-start justify-between'>
                    <div>
                        <CardTitle className="font-headline text-lg flex items-center gap-2"><PieChart/> Relatório de Compras</CardTitle>
                        <CardDescription>Análise de ordens de compra.</CardDescription>
                    </div>
                    <FileText className='h-6 w-6 text-muted-foreground'/>
                </div>
            </CardHeader>
            <CardContent className='text-sm space-y-2'>
                <div className='flex justify-between'><span className='text-muted-foreground'>Ordens de Compra Emitidas:</span> <span className='font-bold'>124</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Valor Total Gasto:</span> <span className='font-bold'>Kz 8,975,200.00</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Principal Fornecedor:</span> <span className='font-bold'>Fornecedor de EPIs Lda</span></div>
            </CardContent>
            <CardFooter>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" /> Exportar</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => downloadXLSX(reportData.purchasing, 'relatorio_compras')}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint('Relatório de Compras', reportData.purchasing)}>Exportar para PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
        </Card>
         <Card>
            <CardHeader>
                 <div className='flex items-start justify-between'>
                    <div>
                        <CardTitle className="font-headline text-lg flex items-center gap-2"><Shield/> Relatório de Inventário</CardTitle>
                        <CardDescription>Análise de stock de EPIs.</CardDescription>
                    </div>
                    <FileText className='h-6 w-6 text-muted-foreground'/>
                </div>
            </CardHeader>
            <CardContent className='text-sm space-y-2'>
                <div className='flex justify-between'><span className='text-muted-foreground'>Itens em Stock Baixo:</span> <span className='font-bold text-yellow-600'>5</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Itens Fora de Stock:</span> <span className='font-bold text-red-600'>2</span></div>
                <div className='flex justify-between'><span className='text-muted-foreground'>Valor Total do Inventário:</span> <span className='font-bold'>Kz 1,230,800.00</span></div>
            </CardContent>
            <CardFooter>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" /> Exportar</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => downloadXLSX(reportData.inventory, 'relatorio_inventario')}>Exportar para Excel (.xlsx)</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrint('Relatório de Inventário', reportData.inventory)}>Exportar para PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
        </Card>
      </div>
    </>
  );
}

    
