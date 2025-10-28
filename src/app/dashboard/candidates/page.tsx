
'use client';

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { CandidateAnalysis } from "@/components/dashboard/candidate-analysis";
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
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Search, List, LayoutGrid, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCandidates } from "@/hooks/use-candidates";


export default function CandidatesPage() {
  const [view, setView] = useState<'list' | 'grid'>('list');
  const { candidates, loading } = useCandidates();

  return (
    <>
      <DashboardHeader title="Candidatos">
        <div className="relative ml-auto flex-1 md:grow-0">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Procurar candidatos..."
            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
          />
        </div>
        <div className="flex items-center gap-2">
            <Button variant={view === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('list')}>
                <List className="h-4 w-4" />
                <span className="sr-only">Lista</span>
            </Button>
            <Button variant={view === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('grid')}>
                <LayoutGrid className="h-4 w-4" />
                <span className="sr-only">Grelha</span>
            </Button>
        </div>
        <CandidateAnalysis />
      </DashboardHeader>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Base de Dados de Candidatos</CardTitle>
          <CardDescription>
            Navegue, pesquise e gira todos os potenciais candidatos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
             </div>
          ) : view === 'list' ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Especialização</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Competências</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {candidates.map((candidate) => (
                  <TableRow key={candidate.id}>
                    <TableCell className="font-medium">{candidate.name}</TableCell>
                    <TableCell>{candidate.areaOfSpecialization}</TableCell>
                    <TableCell>
                      <Badge variant={
                        candidate.status === 'Contratado' ? 'default' : 
                        candidate.status === 'Em entrevista' ? 'secondary' : 
                        candidate.status === 'Rejeitado' ? 'destructive' : 'outline'
                      }>
                        {candidate.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {candidate.skills?.split(',').map((skill) => (
                          <Badge key={skill} variant="secondary" className="font-normal">{skill.trim()}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Apagar</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {candidates.map((candidate) => (
                <Card key={candidate.id} className="flex flex-col">
                  <CardHeader className="flex flex-col items-center text-center">
                    <Avatar className="w-16 h-16 mb-4">
                      <AvatarImage src={`https://picsum.photos/seed/${candidate.id}/100/100`} />
                      <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-lg font-headline">{candidate.name}</CardTitle>
                    <CardDescription>{candidate.areaOfSpecialization}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-2">
                    <Badge variant={
                        candidate.status === 'Contratado' ? 'default' : 
                        candidate.status === 'Em entrevista' ? 'secondary' : 
                        candidate.status === 'Rejeitado' ? 'destructive' : 'outline'
                      } className="w-full justify-center">
                        {candidate.status}
                    </Badge>
                     <div className="flex flex-wrap gap-1 justify-center pt-2">
                      {candidate.skills?.split(',').map((skill) => (
                        <Badge key={skill} variant="secondary" className="font-normal">{skill.trim()}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">Ver Perfil</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
