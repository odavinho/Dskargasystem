

'use client';

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Search, PlusCircle, List, LayoutGrid, Users, Calendar, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

import { services } from "@/lib/data";
import { format } from "date-fns";
import { pt } from "date-fns/locale";

export default function ServicesPage() {
  const [view, setView] = useState<'list' | 'grid'>('grid');

  return (
    <>
      <DashboardHeader title="Serviços">
        <div className="relative ml-auto flex-1 md:grow-0">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Procurar serviços..."
            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
          />
        </div>
        <div className="flex items-center gap-2">
            <Button variant={view === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('list')}>
                <List className="h-4 w-4" />
                <span className="sr-only">Lista</span>
            </Button>
            <Button variant={view === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('grid')}>
                <LayoutGrid className="h-4 w-4" />
                <span className="sr-only">Grelha</span>
            </Button>
        </div>
      </DashboardHeader>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gestão de Serviços</CardTitle>
          <CardDescription>
            Acompanhe os serviços fixos e baseados em eventos para todos os clientes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {view === 'list' ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Tipo de Serviço</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Data de Início</TableHead>
                  <TableHead>Progresso</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell className="font-medium">{service.client}</TableCell>
                    <TableCell>{service.type}</TableCell>
                    <TableCell>
                      <Badge variant={
                        service.status === 'Ativo' ? 'default' :
                        service.status === 'Suspenso' ? 'destructive' : 'secondary'
                      }>
                        {service.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(service.startDate), "dd/MM/yyyy", { locale: pt })}
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                           <Progress value={service.progress} className="w-[60%]" />
                           <span className="text-xs text-muted-foreground">{service.progress}%</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Apagar</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {services.map((service) => (
                  <Card key={service.id} className="flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                           <div>
                            <CardTitle className="text-lg font-headline">{service.client}</CardTitle>
                            <CardDescription>{service.type}</CardDescription>
                           </div>
                            <Badge variant={
                                service.status === 'Ativo' ? 'default' :
                                service.status === 'Suspenso' ? 'destructive' : 'secondary'
                            }>
                                {service.status}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <div className="text-sm text-muted-foreground space-y-2">
                            <div className="flex items-center gap-2">
                               <Calendar className="h-4 w-4"/>
                               <span>{format(new Date(service.startDate), "dd/MM/yy", { locale: pt })} - {service.endDate ? format(new Date(service.endDate), "dd/MM/yy", { locale: pt }) : 'N/A'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                               <Users className="h-4 w-4"/>
                               <span>{service.workerCount} Trabalhadores</span>
                            </div>
                            <div className="flex items-center gap-2">
                               <DollarSign className="h-4 w-4"/>
                               <span>{service.budget ? service.budget.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' }) : 'N/A'}</span>
                            </div>
                        </div>
                        <div>
                            <span className="text-xs font-medium text-muted-foreground">Progresso</span>
                            <div className="flex items-center gap-2">
                               <Progress value={service.progress} className="w-full" />
                               <span className="text-xs font-bold">{service.progress}%</span>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">Ver Detalhes</Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
