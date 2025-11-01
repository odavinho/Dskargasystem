
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye, FilePlus, Hourglass, BarChart, ShieldAlert, Loader2, Users } from "lucide-react";
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';

interface SupervisionReport {
  id: string;
  reportDate: string; // Storing as string from datetime-local input
  client: string;
  activity: string;
  staffAllocated: number;
  staffAbsences: number;
  staffNormalHours?: number;
  staffExtraHours?: number;
  safetyIncidents?: string;
  prodGoal?: string;
  prodResult?: string;
  createdAt: Timestamp;
}

export default function SupervisionPage() {
    const firestore = useFirestore();

    const reportsQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'supervision-reports'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: reports, loading } = useCollection<SupervisionReport>(reportsQuery);
    
    const totalHours = reports?.reduce((acc, r) => acc + (r.staffNormalHours || 0) + (r.staffExtraHours || 0), 0) || 0;
    const totalIncidents = reports?.filter(r => r.safetyIncidents && r.safetyIncidents.length > 0).length || 0;
    const totalWorkers = reports?.reduce((acc, r) => acc + r.staffAllocated, 0) || 0;


  return (
    <>
      <DashboardHeader title="Dashboard de Supervisão">
        <Button asChild>
            <Link href="/dashboard/supervision/new">
                <FilePlus className="mr-2 h-4 w-4" /> Criar Novo Relatório
            </Link>
        </Button>
      </DashboardHeader>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Relatórios</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className='h-6 w-6 animate-spin'/> : reports?.length || 0}</div>
            <p className="text-xs text-muted-foreground">Desde o início</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Pessoal Gerido</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className='h-6 w-6 animate-spin'/> : totalWorkers}</div>
            <p className="text-xs text-muted-foreground">Soma de efetivo alocado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Horas (Normal+Extra)</CardTitle>
            <Hourglass className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className='h-6 w-6 animate-spin'/> : totalHours.toLocaleString('pt-AO')}</div>
            <p className="text-xs text-muted-foreground">Horas faturáveis registadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Incidentes de Segurança</CardTitle>
            <ShieldAlert className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className='h-6 w-6 animate-spin'/> : totalIncidents}</div>
            <p className="text-xs text-muted-foreground">Ocorrências registadas</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Histórico de Relatórios Diários</CardTitle>
          <CardDescription>
            Acompanhe todos os relatórios de supervisão submetidos.
          </CardDescription>
        </CardHeader>
        <CardContent>
           {loading ? (
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
             </div>
          ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Cliente/Local</TableHead>
                <TableHead>Atividade</TableHead>
                <TableHead>Efetivo</TableHead>
                <TableHead>Faltas</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports?.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.reportDate ? format(new Date(report.reportDate), 'dd/MM/yyyy HH:mm', { locale: pt }) : 'N/A'}</TableCell>
                  <TableCell>{report.client}</TableCell>
                  <TableCell>{report.activity}</TableCell>
                  <TableCell>{report.staffAllocated}</TableCell>
                  <TableCell>{report.staffAbsences > 0 ? <Badge variant="destructive">{report.staffAbsences}</Badge> : report.staffAbsences}</TableCell>
                   <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="#">
                            <Eye className="mr-2 h-4 w-4" /> Ver
                        </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
               {reports?.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                            Nenhum relatório encontrado.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
