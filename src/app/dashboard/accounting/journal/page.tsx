
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { FilePlus } from "lucide-react";

export default function JournalPage() {
  return (
    <>
      <DashboardHeader title="Livro Diário - Lançamentos Contabilísticos">
        <Button><FilePlus className="mr-2 h-4 w-4" /> Novo Lançamento</Button>
      </DashboardHeader>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Lançamentos Recentes</CardTitle>
          <CardDescription>
            Histórico de todos os movimentos registados em conformidade com o PGC.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Documento</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Conta</TableHead>
                    <TableHead className="text-right">Débito</TableHead>
                    <TableHead className="text-right">Crédito</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                        Nenhum lançamento registado.
                    </TableCell>
                </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
