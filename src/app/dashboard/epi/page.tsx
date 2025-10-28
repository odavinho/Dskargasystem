import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Shield, Truck } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function EpiPage() {
  return (
    <>
      <DashboardHeader title="Gestão de EPI">
        <Button variant="outline"><Truck className="mr-2 h-4 w-4"/> Registo de Entrega</Button>
        <Button><PlusCircle className="mr-2 h-4 w-4"/> Novo Equipamento</Button>
      </DashboardHeader>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Itens em Stock</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">2,450</div>
                <p className="text-xs text-muted-foreground">Total de todos os equipamentos</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Stock Baixo</CardTitle>
                <Shield className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">Itens a precisar de reabastecimento</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Fora de Stock</CardTitle>
                <Shield className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">Itens sem stock</p>
            </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Inventário de EPI</CardTitle>
          <CardDescription>
            Acompanhe o stock de todos os equipamentos de proteção individual.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Equipamento</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead className="text-center">Quantidade em Stock</TableHead>
                        <TableHead className="text-center">Estado</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-medium">Capacete de Segurança</TableCell>
                        <TableCell>Proteção de Cabeça</TableCell>
                        <TableCell className="text-center">150</TableCell>
                        <TableCell className="text-center"><Badge>Em Stock</Badge></TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell className="font-medium">Luvas de Proteção</TableCell>
                        <TableCell>Proteção de Mãos</TableCell>
                        <TableCell className="text-center">8</TableCell>
                        <TableCell className="text-center"><Badge variant="secondary">Stock Baixo</Badge></TableCell>
                    </TableRow>
                     <TableRow>
                        <TableCell className="font-medium">Botas de Biqueira de Aço</TableCell>
                        <TableCell>Proteção de Pés</TableCell>
                        <TableCell className="text-center">0</TableCell>
                        <TableCell className="text-center"><Badge variant="destructive">Fora de Stock</Badge></TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
