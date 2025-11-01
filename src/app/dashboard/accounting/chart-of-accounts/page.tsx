
'use client';

import { useState } from 'react';
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, PlusCircle } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const pgcAccounts = [
  { code: '11', name: 'Imobilizações Corpóreas', class: 'Contas de Balanço - Activo' },
  { code: '113', name: 'Equipamento Básico', class: 'Contas de Balanço - Activo' },
  { code: '12', name: 'Imobilizações Incorpóreas', class: 'Contas de Balanço - Activo' },
  { code: '21', name: 'Compras', class: 'Contas de Balanço - Activo' },
  { code: '211', name: 'Mercadorias', class: 'Contas de Balanço - Activo' },
  { code: '26', name: 'Matérias Subsidiárias, Consumíveis', class: 'Contas de Balanço - Activo' },
  { code: '31', name: 'Clientes', class: 'Contas de Balanço - Terceiros' },
  { code: '311', name: 'Clientes c/c', class: 'Contas de Balanço - Terceiros' },
  { code: '32', name: 'Fornecedores', class: 'Contas de Balanço - Terceiros' },
  { code: '321', name: 'Fornecedores c/c', class: 'Contas de Balanço - Terceiros' },
  { code: '34', name: 'Estado', class: 'Contas de Balanço - Terceiros' },
  { code: '343', name: 'Imposto sobre o Rendimento do Trabalho', class: 'Contas de Balanço - Terceiros' },
  { code: '344', name: 'Imposto de Consumo', class: 'Contas de Balanço - Terceiros' },
  { code: '41', name: 'Depósitos à Ordem', class: 'Contas de Balanço - Tesouraria' },
  { code: '43', name: 'Caixa', class: 'Contas de Balanço - Tesouraria' },
  { code: '51', name: 'Capital', class: 'Contas de Balanço - Capital Próprio' },
  { code: '58', name: 'Resultados Transitados', class: 'Contas de Balanço - Capital Próprio' },
  { code: '61', name: 'Custo das Mercadorias Vendidas e Matérias Consumidas', class: 'Contas de Resultados - Custos' },
  { code: '62', name: 'Fornecimentos e Serviços Externos', class: 'Contas de Resultados - Custos' },
  { code: '63', name: 'Custos com o Pessoal', class: 'Contas de Resultados - Custos' },
  { code: '631', name: 'Remunerações', class: 'Contas de Resultados - Custos' },
  { code: '635', name: 'Encargos sobre Remunerações', class: 'Contas de Resultados - Custos' },
  { code: '69', name: 'Custos e Perdas Financeiros', class: 'Contas de Resultados - Custos' },
  { code: '71', name: 'Vendas', class: 'Contas de Resultados - Proveitos' },
  { code: '72', name: 'Prestações de Serviços', class: 'Contas de Resultados - Proveitos' },
  { code: '79', name: 'Proveitos e Ganhos Financeiros', class: 'Contas de Resultados - Proveitos' },
  { code: '81', name: 'Resultados Operacionais', class: 'Contas de Resultados - Resultados' },
  { code: '88', name: 'Resultado Líquido do Exercício', class: 'Contas de Resultados - Resultados' },
];

export default function ChartOfAccountsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAccounts = pgcAccounts.filter(
    (account) =>
      account.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const getClassBadge = (accountClass: string) => {
    if (accountClass.includes('Custos')) {
        return <Badge variant="destructive" className="bg-red-100 text-red-800">{accountClass}</Badge>;
    }
    if (accountClass.includes('Proveitos')) {
        return <Badge variant="secondary" className="bg-green-100 text-green-800">{accountClass}</Badge>;
    }
    if (accountClass.includes('Activo')) {
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">{accountClass}</Badge>;
    }
     if (accountClass.includes('Capital Próprio')) {
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800">{accountClass}</Badge>;
    }
    if (accountClass.includes('Resultados')) {
        return <Badge variant="default">{accountClass}</Badge>;
    }
    return <Badge variant="outline">{accountClass}</Badge>;
  };

  return (
    <>
      <DashboardHeader title="Plano de Contas (PGC Angolano)">
        <Button><PlusCircle className="mr-2 h-4 w-4" /> Adicionar Conta</Button>
      </DashboardHeader>
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Lista de Contas PGC</CardTitle>
            <CardDescription>
                Lista de contas oficial para classificação de operações contabilísticas.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="mb-6">
                <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Pesquisar por código ou nome..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[150px]">Código</TableHead>
                        <TableHead>Designação</TableHead>
                        <TableHead>Classe</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredAccounts.map((account) => (
                        <TableRow key={account.code}>
                            <TableCell className="font-mono">{account.code}</TableCell>
                            <TableCell className="font-medium">{account.name}</TableCell>
                            <TableCell>{getClassBadge(account.class)}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
      </Card>
    </>
  );
}
