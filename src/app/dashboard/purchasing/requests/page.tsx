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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal, FileText } from "lucide-react";

const purchaseRequests = [
  { id: 'PR-001', department: 'Logística', requestedBy: 'Admin', date: '2024-07-29', amount: 150000, status: 'Pendente' },
  { id: 'PR-002', department: 'Administração', requestedBy: 'Helena Pinto', date: '2024-07-28', amount: 45000, status: 'Aprovado' },
  { id: 'PR-003', department: 'Recursos Humanos', requestedBy: 'Admin', date: '2024-07-27', amount: 80000, status: 'Rejeitado' },
];

const getStatusVariant = (status: string) => {
    switch (status) {
        case 'Aprovado': return 'default';
        case 'Pendente': return 'secondary';
        case 'Rejeitado': return 'destructive';
        default: return 'outline';
    }
};

export default function PurchaseRequestsPage() {
  return (
    <>
      <DashboardHeader title="Solicitações de Compra" />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gerir Solicitações</CardTitle>
          <CardDescription>
            Visualize e aprove ou rejeite as solicitações de compra pendentes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nº Solicitação</TableHead>
                <TableHead>Departamento</TableHead>
                <TableHead>Requisitante</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Valor Estimado</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchaseRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-mono">{request.id}</TableCell>
                  <TableCell>{request.department}</TableCell>
                  <TableCell className="font-medium">{request.requestedBy}</TableCell>
                  <TableCell>{request.date}</TableCell>
                  <TableCell>{request.amount.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getStatusVariant(request.status)}>{request.status}</Badge>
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
                        {request.status === 'Pendente' && (
                          <>
                            <DropdownMenuItem>Aprovar</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Rejeitar</DropdownMenuItem>
                          </>
                        )}
                         {request.status === 'Aprovado' && (
                            <DropdownMenuItem>Gerar Ordem de Compra</DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
