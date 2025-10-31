
'use client';

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";

// Mock data, will be replaced with Firestore data
const suppliers = [
    { id: '1', name: 'AngoEPI Lda.', category: 'Proteção Individual', contactPerson: 'Sr. Manuel', phone: '923 123 456' },
    { id: '2', name: 'Segurança Máxima', category: 'Sinalização', contactPerson: 'Dona Ana', phone: '912 987 654' },
    { id: '3', name: 'ConstruSeguro', category: 'Equip. Construção', contactPerson: 'Sr. Carlos', phone: '933 555 888' },
];

export default function EpiSuppliersPage() {
  return (
    <>
      <DashboardHeader title="Fornecedores">
         <p className="text-sm text-muted-foreground hidden lg:block">Base de dados de fornecedores de EPIs e outros materiais.</p>
         <div className="flex-1"/>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Fornecedor
        </Button>
      </DashboardHeader>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Lista de Fornecedores</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Pessoa de Contato</TableHead>
                    <TableHead>Telefone</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {suppliers.map(supplier => (
                    <TableRow key={supplier.id}>
                        <TableCell className="font-medium">{supplier.name}</TableCell>
                        <TableCell>{supplier.category}</TableCell>
                        <TableCell>{supplier.contactPerson}</TableCell>
                        <TableCell>{supplier.phone}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
