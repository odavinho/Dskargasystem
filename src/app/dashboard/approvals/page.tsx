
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
import { Check, X } from "lucide-react";
import { terminationRequests } from "@/lib/data";

export default function ApprovalsPage() {
  return (
    <>
      <DashboardHeader title="Aprovações Pendentes" />
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Aprovação de Desligamentos</CardTitle>
          <CardDescription>
            Reveja e aprove ou rejeite os pedidos de desligamento de trabalhadores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trabalhador</TableHead>
                <TableHead>Data do Pedido</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {terminationRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">{request.workerName}</TableCell>
                  <TableCell>{request.requestDate}</TableCell>
                  <TableCell>{request.reason}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary">{request.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm">
                      <X className="mr-2 h-4 w-4" /> Rejeitar
                    </Button>
                    <Button size="sm">
                      <Check className="mr-2 h-4 w-4" /> Aprovar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
               {terminationRequests.length === 0 && (
                 <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                        Não existem aprovações pendentes.
                    </TableCell>
                </TableRow>
               )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
