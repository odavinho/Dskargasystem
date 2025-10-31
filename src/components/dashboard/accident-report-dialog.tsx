
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlusCircle } from 'lucide-react';

export function AccidentReportDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Novo Registo de Acidente
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">Registar Novo Incidente</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="datetime">Data e Hora</Label>
            <Input id="datetime" type="datetime-local" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="client">Unidade/Cliente</Label>
            <Select>
              <SelectTrigger id="client">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cuca">CUCA</SelectItem>
                <SelectItem value="nocal">NOCAL</SelectItem>
                <SelectItem value="bfa">BFA</SelectItem>
                 <SelectItem value="dskarga">Instalações DS Karga</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Tipo de Incidente</Label>
            <Select>
              <SelectTrigger id="type">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="queda-objeto">Queda de objeto</SelectItem>
                <SelectItem value="escorregamento">Escorregamento</SelectItem>
                <SelectItem value="corte">Corte</SelectItem>
                <SelectItem value="outro">Outro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="severity">Gravidade</Label>
            <Select>
              <SelectTrigger id="severity">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="leve">Leve (sem afastamento)</SelectItem>
                <SelectItem value="moderado">Moderado (com afastamento)</SelectItem>
                <SelectItem value="grave">Grave (hospitalização)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Descrição da Ocorrência</Label>
            <Textarea id="description" placeholder="Descreva o que aconteceu..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cause">Causa Provável</Label>
            <Input id="cause" placeholder="Ex: Ato inseguro, condição insegura..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="submit">Registar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
