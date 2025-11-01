
'use client';

import { useState, useEffect } from 'react';
import { workers } from "@/lib/data";
import { notFound, useParams, useRouter } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FilePlus, FileText, Gavel, Hand, User, Edit, Upload, ArrowLeft, Briefcase, CalendarClock, Star, LogOut, Download } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { WorkerPassPrintLayout } from '@/components/dashboard/worker-pass-print-layout';
import { WorkerSheetPrintLayout } from '@/components/dashboard/worker-sheet-print-layout';


export default function WorkerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const worker = workers.find((w) => w.id === id);

  const [isPrinting, setIsPrinting] = useState<null | 'pass' | 'sheet'>(null);
  
   useEffect(() => {
    if (isPrinting) {
      const timer = setTimeout(() => {
        window.print();
        setIsPrinting(null);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isPrinting]);


  if (!worker) {
    notFound();
  }
  
  const inss = (worker.baseSalary || 0) * 0.03;
  const irt = ((worker.baseSalary || 0) - inss) * 0.10; // Simple calc, might need complex rules
  const netSalary = (worker.baseSalary || 0) - inss - irt;

  if (isPrinting === 'pass' && worker) {
    return <WorkerPassPrintLayout worker={worker} />;
  }

  if (isPrinting === 'sheet' && worker) {
    return <WorkerSheetPrintLayout worker={worker} />;
  }

  return (
    <>
      <DashboardHeader title="Perfil do Trabalhador">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Retroceder
        </Button>
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Editar Perfil</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Editar Perfil</DialogTitle>
                    <DialogDescription>
                        Faça alterações nas informações do trabalhador.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Nome</Label>
                        <Input id="name" defaultValue={worker.name} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right">Função</Label>
                        <Input id="role" defaultValue={worker.role} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="department" className="text-right">Departamento</Label>
                        <Input id="department" defaultValue={worker.department} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="salary" className="text-right">Salário Base</Label>
                        <Input id="salary" type="number" defaultValue={worker.baseSalary} className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">Estado</Label>
                        <Select defaultValue={worker.contractStatus}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Ativo">Ativo</SelectItem>
                                <SelectItem value="Suspenso">Suspenso</SelectItem>
                                <SelectItem value="Concluído">Concluído</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancelar</Button>
                    </DialogClose>
                    <Button type="submit">Guardar Alterações</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </DashboardHeader>

      <Tabs defaultValue="overview">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1 space-y-6">
              <Card>
                  <CardHeader className="items-center text-center">
                      <Avatar className="h-24 w-24 mb-4">
                          <AvatarImage src={`https://picsum.photos/seed/${worker.id}/200/200`} />
                          <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <CardTitle className="font-headline text-2xl">{worker.name}</CardTitle>
                      <CardDescription>{worker.role}</CardDescription>
                      <Badge variant={worker.contractStatus === 'Ativo' ? 'default' : 'secondary'}>{worker.contractStatus}</Badge>
                  </CardHeader>
                  <CardContent>
                       <TabsList className="grid w-full grid-cols-1 h-auto">
                        <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                        <TabsTrigger value="attendance">Folha de Ponto</TabsTrigger>
                        <TabsTrigger value="payroll">Salários e Recibos</TabsTrigger>
                        <TabsTrigger value="vacation">Férias</TabsTrigger>
                        <TabsTrigger value="performance">Avaliação de Desempenho</TabsTrigger>
                        <TabsTrigger value="disciplinary">Processos Disciplinares</TabsTrigger>
                        <TabsTrigger value="documents">Documentação</TabsTrigger>
                      </TabsList>
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader><CardTitle className="font-headline text-lg">Ações de RH</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                       <Button variant="outline" className="w-full justify-start gap-2" asChild>
                            <Link href={`/dashboard/workers/${worker.id}/contract`}>
                                <FileText className="h-4 w-4"/> Gerar Contrato
                            </Link>
                        </Button>
                      <Button variant="outline" className="w-full justify-start gap-2" onClick={() => setIsPrinting('pass')}><Hand className="h-4 w-4"/> Gerar Passe de Trabalho</Button>
                      <Button variant="outline" className="w-full justify-start gap-2" onClick={() => setIsPrinting('sheet')}><User className="h-4 w-4"/> Gerar Ficha do Trabalhador</Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" className="w-full justify-start gap-2"><LogOut className="h-4 w-4"/> Admissão / Desligamento</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Admissão e Desligamento</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Selecione a ação que pretende executar para o trabalhador <span className="font-bold">{worker.name}</span>.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <Button variant="secondary" onClick={() => console.log('Admitir')}>Admitir</Button>
                                <AlertDialogAction asChild>
                                    <Link href={`/dashboard/workers/${worker.id}/termination`}>Desligar</Link>
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                  </CardContent>
              </Card>
          </div>
          <div className="lg:col-span-3">
              <TabsContent value="overview" className="space-y-8 mt-0">
                  <Card>
                      <CardHeader><CardTitle className="font-headline text-lg">Informações Pessoais</CardTitle></CardHeader>
                      <CardContent className="grid md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                          <div><p className="text-muted-foreground">Nacionalidade</p><p className="font-medium">Angolana</p></div>
                          <div><p className="text-muted-foreground">Estado Civil</p><p className="font-medium">N/A</p></div>
                          <div><p className="text-muted-foreground">Data de Nascimento</p><p className="font-medium">N/A</p></div>
                          <div><p className="text-muted-foreground">Gênero</p><p className="font-medium">Masculino</p></div>
                          <div className="md:col-span-2"><p className="text-muted-foreground">Residência</p><p className="font-medium">Luanda-Viana/ Estalagem</p></div>
                          <div><p className="text-muted-foreground">NIF</p><p className="font-medium">N/A</p></div>
                          <div><p className="text-muted-foreground">Nº Seg. Social</p><p className="font-medium">N/A</p></div>
                          <div><p className="text-muted-foreground">Nº B.I.</p><p className="font-medium">006158685LA044</p></div>
                          <div className="md:col-span-2"><p className="text-muted-foreground">Email</p><p className="font-medium">emanuelcosta63@gmail.com</p></div>
                          <div><p className="text-muted-foreground">Contacto</p><p className="font-medium">N/A</p></div>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardHeader><CardTitle className="font-headline text-lg">Informações Profissionais</CardTitle></CardHeader>
                      <CardContent className="grid md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                          <div><p className="text-muted-foreground">Local de Alocação/Cliente</p><p className="font-medium">CUCA</p></div>
                          <div><p className="text-muted-foreground">Departamento</p><p className="font-medium">{worker.department}</p></div>
                          <div><p className="text-muted-foreground">Estado</p><p className="font-medium">{worker.contractStatus}</p></div>
                          <div><p className="text-muted-foreground">Data de Admissão</p><p className="font-medium">N/A</p></div>
                          <div><p className="text-muted-foreground">Tipo de Contrato</p><p className="font-medium">N/A</p></div>
                           <div><p className="text-muted-foreground">ID do Trabalhador</p><p className="font-medium">{worker.id}</p></div>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardHeader><CardTitle className="font-headline text-lg">Salários e Encargos</CardTitle></CardHeader>
                      <CardContent>
                          <div className="grid md:grid-cols-2 gap-x-8">
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between items-center"><p>Salário Base</p><p className="font-medium">Kz {(worker.baseSalary || 0).toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p></div>
                                <div className="flex justify-between items-center"><p>INSS (3%)</p><p className="font-medium text-red-600">- Kz {inss.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p></div>
                                <div className="flex justify-between items-center"><p>IRT</p><p className="font-medium text-red-600">- Kz {irt.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p></div>
                                <Separator className="my-2" />
                                <div className="flex justify-between items-center text-base">
                                    <p className="font-semibold">Salário Líquido</p>
                                    <p className="font-bold text-primary">Kz {netSalary.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                                </div>
                            </div>
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between items-center"><p>Subsídio de Alimentação</p><p className="font-medium">Kz 0,00</p></div>
                                <div className="flex justify-between items-center"><p>Subsídio de Transporte</p><p className="font-medium">Kz 0,00</p></div>
                                <div className="flex justify-between items-center"><p>Subsídio de Turno</p><p className="font-medium">N/A</p></div>
                                <div className="flex justify-between items-center"><p>Subsídio de Prémio</p><p className="font-medium">Kz 0,00</p></div>
                                <div className="flex justify-between items-center"><p>Subsídio de Comissões</p><p className="font-medium">Kz 0,00</p></div>
                            </div>
                          </div>
                      </CardContent>
                  </Card>
              </TabsContent>

              <TabsContent value="attendance" className="mt-0">
                  <Card>
                      <CardHeader>
                          <CardTitle className="font-headline text-lg flex items-center gap-2"><CalendarClock/>Registo de Ponto</CardTitle>
                          <CardDescription>Histórico de assiduidade do trabalhador.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <div className="text-center text-muted-foreground py-16">
                              <p>Funcionalidade em breve...</p>
                          </div>
                      </CardContent>
                  </Card>
              </TabsContent>

              <TabsContent value="payroll" className="mt-0">
                  <Card>
                      <CardHeader>
                          <CardTitle className="font-headline text-lg flex items-center gap-2"><FileText/>Salários e Recibos</CardTitle>
                          <CardDescription>Histórico de pagamentos e recibos de vencimento.</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <Table>
                              <TableHeader>
                                  <TableRow>
                                      <TableHead>Período</TableHead>
                                      <TableHead>Estado</TableHead>
                                      <TableHead>Valor Líquido</TableHead>
                                      <TableHead className="text-right">Ações</TableHead>
                                  </TableRow>
                              </TableHeader>
                              <TableBody>
                                  <TableRow>
                                      <TableCell className="font-medium">Julho 2024</TableCell>
                                      <TableCell><Badge>Pago</Badge></TableCell>
                                      <TableCell>Kz {netSalary.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</TableCell>
                                      <TableCell className="text-right">
                                          <Button variant="outline" size="sm"><Download className="mr-2 h-3 w-3"/> Baixar Recibo</Button>
                                      </TableCell>
                                  </TableRow>
                                   <TableRow>
                                      <TableCell className="font-medium">Junho 2024</TableCell>
                                      <TableCell><Badge>Pago</Badge></TableCell>
                                      <TableCell>Kz {netSalary.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</TableCell>
                                      <TableCell className="text-right">
                                          <Button variant="outline" size="sm"><Download className="mr-2 h-3 w-3"/> Baixar Recibo</Button>
                                      </TableCell>
                                  </TableRow>
                              </TableBody>
                          </Table>
                      </CardContent>
                  </Card>
              </TabsContent>

              <TabsContent value="vacation" className="mt-0">
                  <Card>
                      <CardHeader>
                          <CardTitle className="font-headline text-lg flex items-center gap-2"><Briefcase/>Gestão de Férias</CardTitle>
                          <CardDescription>Solicite e consulte o estado das férias.</CardDescription>
                      </CardHeader>
                      <CardContent>
                           <div className="text-center text-muted-foreground py-16">
                              <p>Funcionalidade em breve...</p>
                          </div>
                      </CardContent>
                  </Card>
              </TabsContent>
              
               <TabsContent value="performance" className="mt-0">
                  <Card>
                      <CardHeader>
                          <CardTitle className="font-headline text-lg flex items-center gap-2"><Star/>Avaliação de Desempenho</CardTitle>
                          <CardDescription>Registo de avaliações de desempenho.</CardDescription>
                      </CardHeader>
                      <CardContent>
                           <div className="text-center text-muted-foreground py-16">
                              <p>Funcionalidade em breve...</p>
                          </div>
                      </CardContent>
                  </Card>
              </TabsContent>

               <TabsContent value="disciplinary" className="space-y-6 mt-0">
                 <Card>
                    <CardHeader>
                      <CardTitle className="font-headline text-lg">Registo de Processos Disciplinares</CardTitle>
                      <CardDescription>Adicione e consulte ocorrências disciplinares.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-4 rounded-lg border p-4">
                           <h4 className="font-semibold">Adicionar Nova Ocorrência</h4>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="occurrence-type">Tipo</Label>
                                    <Select>
                                        <SelectTrigger id="occurrence-type"><SelectValue placeholder="Selecione o tipo" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="verbal">Verbal</SelectItem>
                                            <SelectItem value="escrita">Advertência Escrita</SelectItem>
                                            <SelectItem value="suspensao">Suspensão</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="occurrence-date">Data da Ocorrência</Label>
                                    <Input id="occurrence-date" type="date" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="occurrence-description">Descrição Detalhada da Falta</Label>
                                <Textarea id="occurrence-description" placeholder="Descreva a ocorrência..." />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="occurrence-result">Resultado/Ação</Label>
                                <Input id="occurrence-result" placeholder="Ex: Suspensão 1 dia" />
                            </div>
                            <Button><Gavel className="mr-2 h-4 w-4" /> Adicionar e Gerar Documento</Button>
                        </div>
                         {/* History would be listed here */}
                        <div className="text-center text-muted-foreground py-8">Nenhum processo disciplinar registado.</div>
                    </CardContent>
                  </Card>
              </TabsContent>

               <TabsContent value="documents" className="space-y-6 mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-headline text-lg">Documentação do Trabalhador</CardTitle>
                      <CardDescription>Carregue e gira os documentos relevantes.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-4 rounded-lg border p-4">
                            <h4 className="font-semibold">Carregar Novo Documento</h4>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="doc-name">Nome do documento</Label>
                                    <Input id="doc-name" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="doc-expiry">Expira?</Label>
                                    <Input id="doc-expiry" type="date" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="doc-notes">Notas (opcional)</Label>
                                <Textarea id="doc-notes" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="doc-file">Ficheiro</Label>
                                <Input id="doc-file" type="file" />
                            </div>
                            <Button><Upload className="mr-2 h-4 w-4"/> Adicionar à Lista</Button>
                        </div>
                        {/* Uploaded documents would be listed here */}
                         <div className="text-center text-muted-foreground py-8">Nenhum documento carregado.</div>
                    </CardContent>
                  </Card>
              </TabsContent>
          </div>
        </div>
      </Tabs>
    </>
  );
}

    

    