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
import { MoreHorizontal } from "lucide-react";

const purchaseOrders = [
  { id: 'PO-001', request: 'PR-002', supplier: 'Papelaria XYZ', date: '2024-07-29', amount: 45000, status: 'Entregue' },
  { id: 'PO-002', request: 'PR-001', supplier: 'Fornecedor de EPIs', date: '2024-07-30', amount: 150000, status: 'Pendente' },
];

const getStatusVariant = (status: string) => {
    switch (status) {
        case 'Entregue': return 'default';
        case 'Pendente': return 'secondary';
        case 'Atrasado': return 'destructive';
        default: return 'outline';
    }
};

export default function PurchaseOrdersPage() {
  return (
    <>
      <DashboardHeader title="Ordens de Compra" />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Acompanhar Ordens de Compra</CardTitle>
          <CardDescription>
            Acompanhe o estado de todas as ordens de compra emitidas para os fornecedores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nº Ordem</TableHead>
                <TableHead>Nº Solicitação</TableHead>
                <TableHead>Fornecedor</TableHead>
                <TableHead>Data de Emissão</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchaseOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono">{order.id}</TableCell>
                  <TableCell className="font-mono">{order.request}</TableCell>
                  <TableCell className="font-medium">{order.supplier}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.amount.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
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
                        <DropdownMenuItem>Ver Detalhes da Ordem</DropdownMenuItem>
                        {order.status === 'Pendente' && (
                          <DropdownMenuItem>Marcar como Entregue</DropdownMenuItem>
                        )}
                        <DropdownMenuItem>Lançar Fatura</DropdownMenuItem>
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
