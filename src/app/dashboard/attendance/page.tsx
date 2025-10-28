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
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Upload, FileText, ChevronLeft, ChevronRight } from "lucide-react";

import { workers } from "@/lib/data";

const weekDays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export default function AttendancePage() {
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
                    <span className="font-medium text-sm">Esta Semana</span>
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
                  {weekDays.map(day => <TableHead key={day} className="text-center">{day}</TableHead>)}
                  <TableHead className="text-right">Total de Dias</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workers.filter(w => w.department === "Logística").map((worker) => (
                  <TableRow key={worker.id}>
                    <TableCell className="font-medium">{worker.name}</TableCell>
                    {weekDays.map(day => (
                      <TableCell key={day} className="text-center">
                        <Checkbox />
                      </TableCell>
                    ))}
                    <TableCell className="text-right font-bold">0</TableCell>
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
