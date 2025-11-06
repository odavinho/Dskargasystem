
'use client';

import { useState, useMemo, useEffect } from 'react';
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
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, ChevronLeft, ChevronRight, Save, Loader2, Clock, History } from "lucide-react";
import { Input } from '@/components/ui/input';
import { useWorkers, type WorkerWithService } from '@/hooks/use-workers';
import { useToast } from '@/hooks/use-toast';
import { AttendanceSheetPrintLayout } from '@/components/dashboard/attendance-sheet-print-layout';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

interface AttendanceRecord {
    entry: string;
    exit: string;
    overtime: string;
    absence: string;
}

interface SavedSheet {
    id: string;
    date: Date;
    responsible: string;
}

export default function AttendancePage() {
    const { toast } = useToast();
    const { workers, loading } = useWorkers();
    const [attendance, setAttendance] = useState<Record<string, AttendanceRecord>>({});
    const [isPrinting, setIsPrinting] = useState(false);
    const [savedSheets, setSavedSheets] = useState<SavedSheet[]>([]);
    const [currentDate, setCurrentDate] = useState(new Date());


    const fixedWorkers = useMemo(() => workers.filter(w => w.type === 'Fixo'), [workers]);
    const eventualWorkers = useMemo(() => workers.filter(w => w.type === 'Eventual'), [workers]);

    useEffect(() => {
      // Initialize attendance with default values
      const initialAttendance: Record<string, AttendanceRecord> = {};
      workers.forEach(worker => {
        initialAttendance[worker.id] = {
          entry: '08:00',
          exit: '17:00',
          overtime: '00:00',
          absence: '00:00',
        };
      });
      setAttendance(initialAttendance);
    }, [workers]);

    useEffect(() => {
      if (isPrinting) {
        const timer = setTimeout(() => {
          window.print();
          setIsPrinting(false);
        }, 100);
        return () => clearTimeout(timer);
      }
    }, [isPrinting]);

    const handleTimeChange = (workerId: string, type: keyof AttendanceRecord, value: string) => {
        setAttendance(prev => ({
            ...prev,
            [workerId]: {
                ...prev[workerId],
                [type]: value,
            }
        }));
    };
    
    const handleSave = () => {
        const newSheet: SavedSheet = {
            id: `sheet-${Date.now()}`,
            date: currentDate,
            responsible: 'Admin' // Placeholder for logged-in user
        };
        setSavedSheets(prev => [newSheet, ...prev]);
        toast({
            title: "Registos Salvos",
            description: "A folha de ponto do dia foi guardada com sucesso.",
        });
    };

    const handlePrint = () => {
        setIsPrinting(true);
    };

    const renderAttendanceTable = (title: string, workerList: WorkerWithService[]) => (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                 <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[200px]">Trabalhador</TableHead>
                          <TableHead className="text-center">Entrada</TableHead>
                          <TableHead className="text-center">Saída</TableHead>
                          <TableHead className="text-center">Horas Extras (hh:mm)</TableHead>
                          <TableHead className="text-center">Faltas/Atrasos (hh:mm)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {workerList.map((worker) => (
                          <TableRow key={worker.id}>
                            <TableCell className="font-medium">{worker.name}</TableCell>
                            <TableCell className="text-center">
                              <Input 
                                type="time" 
                                className="w-32 mx-auto"
                                value={attendance[worker.id]?.entry || '08:00'}
                                onChange={(e) => handleTimeChange(worker.id, 'entry', e.target.value)}
                                />
                            </TableCell>
                             <TableCell className="text-center">
                              <Input 
                                type="time" 
                                className="w-32 mx-auto" 
                                value={attendance[worker.id]?.exit || '17:00'}
                                onChange={(e) => handleTimeChange(worker.id, 'exit', e.target.value)}
                                />
                            </TableCell>
                             <TableCell className="text-center">
                               <Input 
                                 type="time"
                                 className="w-32 mx-auto"
                                 value={attendance[worker.id]?.overtime || '00:00'}
                                 onChange={(e) => handleTimeChange(worker.id, 'overtime', e.target.value)}
                                />
                            </TableCell>
                             <TableCell className="text-center">
                               <Input 
                                 type="time"
                                 className="w-32 mx-auto"
                                 value={attendance[worker.id]?.absence || '00:00'}
                                 onChange={(e) => handleTimeChange(worker.id, 'absence', e.target.value)}
                                />
                            </TableCell>
                          </TableRow>
                        ))}
                         {workerList.length === 0 && (
                             <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                    Nenhum trabalhador encontrado.
                                </TableCell>
                            </TableRow>
                         )}
                      </TableBody>
                    </Table>
                  </div>
            </CardContent>
        </Card>
    );
    
    if (isPrinting) {
      return <AttendanceSheetPrintLayout workers={workers} attendance={attendance} date={currentDate} />;
    }

  return (
    <>
      <DashboardHeader title="Gestão de Assiduidade">
         <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handlePrint}>
              <FileText className="mr-2 h-4 w-4" />
              Gerar Folha de Ponto Diária
            </Button>
             <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Salvar Registos do Dia
            </Button>
        </div>
      </DashboardHeader>

      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="font-headline">Registo de Assiduidade Diária</CardTitle>
                <CardDescription>
                    Registe a presença, faltas e horas extras dos colaboradores.
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setCurrentDate(d => new Date(d.setDate(d.getDate() - 1)))}><ChevronLeft className="h-4 w-4" /></Button>
                    <span className="font-medium text-sm">{format(currentDate, 'dd/MM/yyyy')}</span>
                    <Button variant="outline" size="icon" onClick={() => setCurrentDate(d => new Date(d.setDate(d.getDate() + 1)))}><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>
          </div>
        </CardHeader>
      </Card>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                {renderAttendanceTable("Trabalhadores Fixos", fixedWorkers)}
                {renderAttendanceTable("Trabalhadores Eventuais", eventualWorkers)}
            </div>
             <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><History /> Histórico de Folhas Salvas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Data</TableHead>
                                    <TableHead>Responsável</TableHead>
                                    <TableHead className="text-right">Ação</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {savedSheets.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center h-24 text-muted-foreground">
                                            Nenhuma folha salva ainda.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    savedSheets.map(sheet => (
                                        <TableRow key={sheet.id}>
                                            <TableCell className="font-medium">{format(sheet.date, 'dd/MM/yyyy')}</TableCell>
                                            <TableCell><Badge variant="secondary">{sheet.responsible}</Badge></TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm">Ver</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
      )}

    </>
  );
}
