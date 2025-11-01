
'use client';

import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const FormSection = ({ title, description, children }: { title: string, description: string, children: React.ReactNode }) => (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent className="space-y-4">
            {children}
        </CardContent>
    </Card>
);

export default function NewSupervisionReportPage() {
  return (
    <>
      <DashboardHeader title="Novo Relatório Diário de Supervisão">
        <Button>Submeter Relatório</Button>
      </DashboardHeader>
      
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <FormSection title="I. Identificação e Contexto" description="Informações gerais sobre o turno e a atividade.">
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Supervisor</Label>
                        <Input defaultValue="Admin" disabled />
                    </div>
                     <div className="space-y-2">
                        <Label>Data e Turno</Label>
                        <Input type="datetime-local" />
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Cliente / Local</Label>
                        <Input placeholder="Ex: CUCA, Navio 'Esperança'"/>
                    </div>
                    <div className="space-y-2">
                        <Label>Condições Climáticas</Label>
                        <Input placeholder="Ex: Chuva fraca, Sol intenso"/>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Atividade Supervisionada</Label>
                    <Textarea placeholder="Ex: Carga de contêineres 20', descarga de cimento a granel..."/>
                </div>
            </FormSection>

            <FormSection title="II. Recursos Humanos e Presença" description="Monitoramento da força de trabalho cedida.">
                 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                        <Label>Efetivo Alocado (Total)</Label>
                        <Input type="number" placeholder="0"/>
                    </div>
                     <div className="space-y-2">
                        <Label>Faltas / Ausências</Label>
                        <Input type="number" placeholder="0"/>
                    </div>
                    <div className="space-y-2">
                        <Label>Horas Normais (Total)</Label>
                        <Input type="number" placeholder="0"/>
                    </div>
                     <div className="space-y-2">
                        <Label>Horas Extras (Total)</Label>
                        <Input type="number" placeholder="0"/>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Substituições (Se Houve)</Label>
                    <Textarea placeholder="Detalhes de qualquer trabalhador que precisou ser substituído e o motivo."/>
                </div>
                <div className="space-y-2">
                    <Label>Ocorrências de RH</Label>
                    <Textarea placeholder="Atrasos significativos, problemas de comportamento, reclamações ou disputas internas."/>
                </div>
            </FormSection>
            
            <FormSection title="III. Produtividade e Desempenho" description="Medição da produção e eficiência da operação.">
                 <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Meta do Dia/Turno</Label>
                        <Input placeholder="Ex: Descarregar 150 contêineres"/>
                    </div>
                     <div className="space-y-2">
                        <Label>Resultado Alcançado</Label>
                        <Input placeholder="Ex: 145 contêineres descarregados"/>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Tempo Produtivo (Em Horas)</Label>
                        <Input type="number" placeholder="0"/>
                    </div>
                    <div className="space-y-2">
                        <Label>Tempo Não Produtivo (Em Horas)</Label>
                        <Input type="number" placeholder="0"/>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Justificativa para Desvios / Paradas</Label>
                    <Textarea placeholder="Ex: Avaria de equipamento do cliente, espera por material, pausa para chuva..."/>
                </div>
            </FormSection>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <FormSection title="IV. Segurança e Conformidade" description="Documentação de todos os aspetos de segurança no trabalho.">
                <div className="space-y-2">
                    <Label>Utilização de EPIs</Label>
                     <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione uma opção..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="conforme">Conforme (Todos usaram corretamente)</SelectItem>
                            <SelectItem value="nao-conforme">Não Conforme (com justificativa)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label>Briefing Diário de Segurança</Label>
                     <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione uma opção..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="realizado">Realizado</SelectItem>
                            <SelectItem value="nao-realizado">Não Realizado (com justificativa)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label>Acidentes / Incidentes / Quase-Acidentes</Label>
                    <Textarea placeholder="Descrever qualquer ocorrência, mesmo que pequena."/>
                </div>
                 <div className="space-y-2">
                    <Label>Condições Inseguras Observadas</Label>
                    <Textarea placeholder="Descrever riscos no ambiente que precisam de correção."/>
                </div>
            </FormSection>

            <FormSection title="V. Questões de Cliente e Pendências" description="Comunicação e alinhamento com o cliente e próximo turno.">
                 <div className="space-y-2">
                    <Label>Feedback ou Reclamações do Cliente</Label>
                    <Textarea placeholder="Registrar qualquer feedback recebido do representante do cliente."/>
                </div>
                <div className="space-y-2">
                    <Label>Necessidades do Cliente (Próximo Turno)</Label>
                    <Textarea placeholder="Ex: Mais 5 estivadores, equipamentos especiais..."/>
                </div>
                <div className="space-y-2">
                    <Label>Pendências (Follow-up)</Label>
                    <Textarea placeholder="Tarefas não concluídas a serem transferidas para o próximo supervisor."/>
                </div>
            </FormSection>

            <FormSection title="VI. Observações e Recomendações" description="Resumo final e sugestões de melhoria.">
                 <div className="space-y-2">
                    <Label>Destaques do Dia (Positivos)</Label>
                    <Textarea placeholder="Equipes que superaram a meta, trabalhadores com excelente desempenho..."/>
                </div>
                <div className="space-y-2">
                    <Label>Recomendações</Label>
                    <Textarea placeholder="Sugestões para melhorar a eficiência, segurança ou gestão."/>
                </div>
            </FormSection>
        </div>
      </div>
    </>
  );
}
