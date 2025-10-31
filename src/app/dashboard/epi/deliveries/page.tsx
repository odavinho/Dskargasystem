
'use client';

import { useState, useMemo } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Loader2, Truck } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EpiDeliveryDialog } from '@/components/dashboard/epi-delivery-dialog';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';
import { workers as staticWorkers, Worker } from '@/lib/data';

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
  responsible: string; 
}

export default function EpiDeliveriesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const firestore = useFirestore();

  const episQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'epis'), orderBy('name'));
  }, [firestore]);

  const deliveriesQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'epi-deliveries'), orderBy('date', 'desc'));
  }, [firestore]);

  const { data: epis, loading: episLoading } = useCollection<EpiItem>(episQuery);
  const { data: deliveries, loading: deliveriesLoading } = useCollection<EpiDelivery>(deliveriesQuery);
  
  // Using static workers for now as they are not in the DB
  const { data: workers, loading: workersLoading } = {data: staticWorkers, loading: false};


  const isLoading = deliveriesLoading || episLoading || workersLoading;

  return (
    <>
      <DashboardHeader title="Registo de Entregas">
         <p className="text-sm text-muted-foreground hidden lg:block">Histórico de entregas de material aos colaboradores.</p>
         <div className='flex-1' />
         <EpiDeliveryDialog open={dialogOpen} onOpenChange={setDialogOpen} workers={workers || []} epis={epis || []} />
      </DashboardHeader>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Histórico de Entregas</CardTitle>
          <CardDescription>
              Registo de todos os EPIs entregues aos trabalhadores.
          </CardDescription>
        </CardHeader>
        <CardContent>
           {isLoading ? (
              <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
          ) : (
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Colaborador</TableHead>
                      <TableHead>Itens Entregues</TableHead>
                      <TableHead>Responsável</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {deliveries?.map((delivery) => (
                      <TableRow key={delivery.id}>
                          <TableCell>{format(new Date(delivery.date.seconds * 1000), 'dd/MM/yyyy')}</TableCell>
                          <TableCell className="font-medium">{delivery.workerName}</TableCell>
                          <TableCell>{delivery.quantity}x {delivery.epiName}</TableCell>
                          <TableCell>{delivery.responsible || 'Admin'}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="outline" size="sm">
                                <FileText className="mr-2 h-3 w-3" /> Termo
                            </Button>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
