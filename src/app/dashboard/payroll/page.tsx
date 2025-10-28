import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, PlayCircle } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function PayrollPage() {
  return (
    <>
      <DashboardHeader title="Processamento de Salários">
        <Button>
          <PlayCircle className="mr-2 h-4 w-4" /> Processar Salários do Mês
        </Button>
      </DashboardHeader>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <CardTitle className="font-headline">Folha de Pagamento</CardTitle>
                <CardDescription>
                    Gira e processe os salários dos trabalhadores.
                </CardDescription>
            </div>
            <div className="flex items-center gap-4">
                <Select defaultValue="2024-07">
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Selecionar Mês" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="2024-07">Julho 2024</SelectItem>
                        <SelectItem value="2024-06">Junho 2024</SelectItem>
                        <SelectItem value="2024-05">Maio 2024</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Trabalhador</TableHead>
                        <TableHead>Salário Bruto</TableHead>
                        <TableHead>Deduções</TableHead>
                        <TableHead>Salário Líquido</TableHead>
                        <TableHead className="text-center">Estado</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-medium">Fábio Gomes</TableCell>
                        <TableCell>Kz 150,000.00</TableCell>
                        <TableCell>Kz 18,150.00</TableCell>
                        <TableCell className="font-semibold">Kz 131,850.00</TableCell>
                        <TableCell className="text-center"><Badge>Pago</Badge></TableCell>
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm"><FileText className="mr-2 h-3 w-3" /> Recibo</Button>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">Helena Pinto</TableCell>
                        <TableCell>Kz 180,000.00</TableCell>
                        <TableCell>Kz 21,780.00</TableCell>
                        <TableCell className="font-semibold">Kz 158,220.00</TableCell>
                        <TableCell className="text-center"><Badge>Pago</Badge></TableCell>
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm"><FileText className="mr-2 h-3 w-3" /> Recibo</Button>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">Joana Almeida</TableCell>
                        <TableCell>Kz 140,000.00</TableCell>
                        <TableCell>Kz 16,940.00</TableCell>
                        <TableCell className="font-semibold">Kz 123,060.00</TableCell>
                        <TableCell className="text-center"><Badge variant="outline">Pendente</Badge></TableCell>
                        <TableCell className="text-right">
                            <Button variant="outline" size="sm"><FileText className="mr-2 h-3 w-3" /> Recibo</Button>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
