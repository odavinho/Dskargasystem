'use client';

import { useState } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Shield, Truck, FileText, Loader2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { EpiDeliveryDialog } from '@/components/dashboard/epi-delivery-dialog';
import { useCollection } from '@/firebase';
import { useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useMemo } from 'react';
import { format } from 'date-fns';

interface EpiItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  lowStockThreshold: number;
}

interface EpiDelivery {
  id: string;
  workerName: string;
  epiName: string;
  quantity: number;
  date: {
    seconds: number;
  };
}

export default function EpiPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const firestore = useFirestore();

  const episQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'epis'), orderBy('name'));
  }, [firestore]);

  const deliveriesQuery = useMemo(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'epi-deliveries'),
      orderBy('date', 'desc')
    );
  }, [firestore]);

  const { data: epis, loading: episLoading } = useCollection<EpiItem>(episQuery);
  const { data: deliveries, loading: deliveriesLoading } = useCollection<EpiDelivery>(deliveriesQuery);

  const stats = useMemo(() => {
    if (!epis) {
      return { total: 0, lowStock: 0, outOfStock: 0 };
    }
    return {
      total: epis.reduce((sum, item) => sum + item.quantity, 0),
      lowStock: epis.filter(
        (item) => item.quantity > 0 && item.quantity <= item.lowStockThreshold
      ).length,
      outOfStock: epis.filter((item) => item.quantity === 0).length,
    };
  }, [epis]);

  const getStockStatus = (item: EpiItem) => {
    if (item.quantity === 0) {
      return <Badge variant="destructive">Fora de Stock</Badge>;
    }
    if (item.quantity <= item.lowStockThreshold) {
      return <Badge variant="secondary">Stock Baixo</Badge>;
    }
    return <Badge>Em Stock</Badge>;
  };

  const isLoading = episLoading || deliveriesLoading;

  return (
    <>
      <DashboardHeader title="Gestão de EPI">
        <EpiDeliveryDialog open={dialogOpen} onOpenChange={setDialogOpen} workers={[]} epis={epis || []} />
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Novo Equipamento
        </Button>
      </DashboardHeader>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Itens em Stock</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {episLoading ? (
               <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
                <>
                    <div className="text-2xl font-bold">{stats.total}</div>
                    <p className="text-xs text-muted-foreground">Total de todos os equipamentos</p>
                </>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Baixo</CardTitle>
            <Shield className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
             {episLoading ? (
               <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
                <>
                    <div className="text-2xl font-bold">{stats.lowStock}</div>
                    <p className="text-xs text-muted-foreground">Itens a precisar de reabastecimento</p>
                </>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fora de Stock</CardTitle>
            <Shield className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            {episLoading ? (
               <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
                <>
                    <div className="text-2xl font-bold">{stats.outOfStock}</div>
                    <p className="text-xs text-muted-foreground">Itens sem stock</p>
                </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Inventário de EPI</CardTitle>
            <CardDescription>
              Acompanhe o stock de todos os equipamentos de proteção individual.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {episLoading ? (
                <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
            ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipamento</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead className="text-center">Quantidade</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {epis?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-center">{getStockStatus(item)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Histórico de Entregas</CardTitle>
            <CardDescription>
                Registo de todos os EPIs entregues aos trabalhadores.
            </CardDescription>
          </CardHeader>
          <CardContent>
             {deliveriesLoading ? (
                <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
            ) : (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Trabalhador</TableHead>
                        <TableHead>Equipamento</TableHead>
                        <TableHead className="text-center">Qtd.</TableHead>
                        <TableHead>Data</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {deliveries?.map((delivery) => (
                        <TableRow key={delivery.id}>
                            <TableCell className="font-medium">{delivery.workerName}</TableCell>
                            <TableCell>{delivery.epiName}</TableCell>
                            <TableCell className="text-center">{delivery.quantity}</TableCell>
                            <TableCell>{format(new Date(delivery.date.seconds * 1000), 'dd/MM/yyyy')}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
