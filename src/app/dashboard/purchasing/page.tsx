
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
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar as CalendarIcon, PlusCircle, Trash2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface RequestItem {
  id: number;
  description: string;
  quantity: number;
  unit: string;
}

export default function PurchasingPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [items, setItems] = useState<RequestItem[]>([]);
  const [newItem, setNewItem] = useState({ description: '', quantity: 1, unit: '' });

  const handleAddItem = () => {
    if (!newItem.description || !newItem.quantity || !newItem.unit) return;
    setItems([...items, { ...newItem, id: Date.now() }]);
    setNewItem({ description: '', quantity: 1, unit: '' });
  };

  const handleRemoveItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <>
      <DashboardHeader title="Gestão de Compras">
        <p className="text-sm text-muted-foreground hidden lg:block">
          Centralize e otimize os processos de aquisição da sua empresa.
        </p>
      </DashboardHeader>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Nova Solicitação de Compra</CardTitle>
            <CardDescription>
              Preencha o formulário para submeter um novo pedido de compra para aprovação.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Requisitante</Label>
                <Input defaultValue="Admin" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Departamento</Label>
                <Select>
                  <SelectTrigger id="department">
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="logistica">Logística</SelectItem>
                    <SelectItem value="administracao">Administração</SelectItem>
                    <SelectItem value="rh">Recursos Humanos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Data</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, 'PPP') : <span>Selecione uma data</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={date} onSelect={setDate} initialFocus /></PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-4 rounded-lg border p-4">
                <h4 className="font-medium">Itens a Solicitar</h4>
                <div className="grid grid-cols-12 gap-2">
                    <div className="space-y-2 col-span-6">
                        <Label>Descrição do item ou serviço</Label>
                        <Input value={newItem.description} onChange={(e) => setNewItem({...newItem, description: e.target.value})} />
                    </div>
                    <div className="space-y-2 col-span-2">
                        <Label>Qtd.</Label>
                        <Input type="number" value={newItem.quantity} onChange={(e) => setNewItem({...newItem, quantity: Number(e.target.value)})} />
                    </div>
                     <div className="space-y-2 col-span-4">
                        <Label>Unidade</Label>
                        <Input placeholder="Ex: un, cx, kg" value={newItem.unit} onChange={(e) => setNewItem({...newItem, unit: e.target.value})} />
                    </div>
                </div>
                 <Button onClick={handleAddItem} size="sm" className="w-full"><PlusCircle className="mr-2 h-4 w-4" /> Adicionar Item</Button>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="justification">Justificação da Necessidade</Label>
              <Textarea id="justification" placeholder="Descreva o motivo desta solicitação..." />
            </div>

            <Button className="w-full">Submeter Solicitação</Button>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Itens da Solicitação</CardTitle>
                <CardDescription>Rever os itens antes de submeter.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Descrição</TableHead>
                            <TableHead className="text-center">Qtd.</TableHead>
                            <TableHead>Unidade</TableHead>
                            <TableHead className="text-right">Ação</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length === 0 ? (
                             <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground py-8">Nenhum item adicionado.</TableCell>
                            </TableRow>
                        ): (
                            items.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.description}</TableCell>
                                    <TableCell className="text-center">{item.quantity}</TableCell>
                                    <TableCell>{item.unit}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
