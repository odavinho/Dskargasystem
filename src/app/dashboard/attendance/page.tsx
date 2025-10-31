
'use client';

import { useState } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Upload, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from '@/components/ui/input';

import { workers } from "@/lib/data";

const weekDays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export default function AttendancePage() {
    const [attendance, setAttendance] = useState<Record<string, {entry: string, exit: string}>>({});

    const handleTimeChange = (workerId: string, type: 'entry' | 'exit', value: string) => {
        setAttendance(prev => ({
            ...prev,
            [workerId]: {
                ...prev[workerId],
                [type]: value,
            }
        }));
    };

    const calculateAbsence = (entry: string, exit: string) => {
        if (!entry || !exit) return 'N/A';
        try {
            const entryTime = new Date(`1970-01-01T${entry}`);
            const exitTime = new Date(`1970-01-01T${exit}`);
            
            const standardEntry = new Date(`1970-01-01T08:00`);
            const standardExit = new Date(`1970-01-01T17:00`);
            
            let workedMillis = exitTime.getTime() - entryTime.getTime();
            // Assuming 1 hour lunch break
            const standardWorkMillis = (standardExit.getTime() - standardEntry.getTime()) - (60 * 60 * 1000);

            let absenceMillis = standardWorkMillis - workedMillis;
            if (absenceMillis < 0) absenceMillis = 0;

            const hours = Math.floor(absenceMillis / (1000 * 60 * 60));
            const minutes = Math.floor((absenceMillis % (1000 * 60 * 60)) / (1000 * 60));

            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        } catch(e) {
            return 'Inválido';
        }
    }

  return (
    <>
      <DashboardHeader title="Assiduidade">
        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Carregar Folha Assinada
        </Button>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Gerar Guia
        </Button>
      </DashboardHeader>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="font-headline">Registo de Assiduidade Diária</CardTitle>
                <CardDescription>
                    Selecione o departamento e registe a assiduidade diária dos trabalhadores.
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <Select defaultValue="logistica">
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Selecionar Departamento" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="logistica">Logística</SelectItem>
                        <SelectItem value="administracao">Administração</SelectItem>
                        <SelectItem value="armazem">Armazém</SelectItem>
                    </SelectContent>
                </Select>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
                    <span className="font-medium text-sm">Hoje</span>
                    <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Trabalhador</TableHead>
                  <TableHead className="text-center">Hora de Entrada</TableHead>
                  <TableHead className="text-center">Hora de Saída</TableHead>
                  <TableHead className="text-center">Horas de Ausência</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workers.filter(w => w.department === "Logística").map((worker) => (
                  <TableRow key={worker.id}>
                    <TableCell className="font-medium">{worker.name}</TableCell>
                    <TableCell className="text-center">
                      <Input 
                        type="time" 
                        defaultValue="08:00" 
                        className="w-32 mx-auto" 
                        onChange={(e) => handleTimeChange(worker.id, 'entry', e.target.value)}
                        />
                    </TableCell>
                     <TableCell className="text-center">
                      <Input 
                        type="time" 
                        defaultValue="17:00" 
                        className="w-32 mx-auto" 
                        onChange={(e) => handleTimeChange(worker.id, 'exit', e.target.value)}
                        />
                    </TableCell>
                    <TableCell className="text-center font-bold">
                        {calculateAbsence(attendance[worker.id]?.entry || '08:00', attendance[worker.id]?.exit || '17:00')}
                    </TableCell>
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
