

'use client';

import { useMemo, useState } from 'react';
import { useParams, notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { type Service } from '@/hooks/use-services';
import { updateRequisitionStatus } from '@/firebase/firestore/requisitions';
import { DashboardHeader } from '@/components/dashboard/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Printer, Check, X, Users, Calendar, DollarSign, Clock, Briefcase, FileText, User, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/icons';
import { useCandidates, type Candidate } from '@/hooks/use-candidates';
import { CandidateDetailDialog } from '@/components/dashboard/candidate-detail-dialog';

const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) => {
    if (!value) return null;
    return (
        <div>
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-2"><Icon className="h-4 w-4" /> {label}</p>
            <p className="mt-1 ml-6 text-base font-semibold">{value}</p>
        </div>
    )
}

export default function ServiceDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const id = params.id as string;

    const firestore = useFirestore();
    const serviceRef = useMemo(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'service-requisitions', id);
    }, [firestore, id]);

    const { data: service, loading } = useDoc<Service>(serviceRef);
    const { candidates } = useCandidates();
    const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

    const handleUpdateStatus = async (status: 'Aprovado' | 'Rejeitado') => {
        if (!firestore || !id) return;
        try {
            await updateRequisitionStatus(firestore, id, status);
            toast({
                title: 'Estado Atualizado!',
                description: `A requisição foi marcada como ${status.toLowerCase()}.`
            });
        } catch (error) {
            console.error("Failed to update status:", error);
            toast({
                title: 'Erro!',
                description: 'Não foi possível atualizar o estado da requisição.',
                variant: 'destructive'
            });
        }
    };
    
    const handlePrint = () => {
        if (!service) return;
        const originalTitle = document.title;
        document.title = service.guideNumber;
        window.print();
        document.title = originalTitle;
    }

    const handleWorkerClick = (workerId: string) => {
        const candidate = candidates.find(c => c.id === workerId);
        if (candidate) {
            setSelectedCandidate(candidate);
        } else {
            toast({
                title: 'Candidato não encontrado',
                description: 'Não foi possível encontrar os detalhes completos para este trabalhador.',
                variant: 'destructive',
            })
        }
    }


    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-16 w-16 animate-spin text-primary"/>
            </div>
        );
    }
    
    if (!service) {
        return notFound();
    }

    const getStatusVariant = (status: Service['status']) => {
        switch (status) {
            case 'Aprovado': return 'default';
            case 'Pendente': return 'secondary';
            case 'Rejeitado': return 'destructive';
            default: return 'outline';
        }
    }


  return (
    <>
      <DashboardHeader title={`Requisição: ${service.guideNumber}`}>
        <div className="print:hidden flex items-center gap-2">
            <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Retroceder
            </Button>
            <Button variant="outline" onClick={handlePrint}><Printer className="mr-2"/> Imprimir</Button>
            <Button variant="destructive" onClick={() => handleUpdateStatus('Rejeitado')} disabled={service.status !== 'Pendente'}><X className="mr-2"/> Rejeitar</Button>
            <Button onClick={() => handleUpdateStatus('Aprovado')} disabled={service.status !== 'Pendente'}><Check className="mr-2"/> Aprovar Requisição</Button>
        </div>
      </DashboardHeader>

      <div className="grid gap-8 lg:grid-cols-3 print:hidden">
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-headline text-2xl">Detalhes da Requisição</CardTitle>
                            <CardDescription>
                                Emitido em {format(service.requestDate.toDate(), "dd 'de' MMMM, yyyy", { locale: pt })}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusVariant(service.status)} className="text-base px-4 py-1">{service.status}</Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <DetailItem icon={Briefcase} label="Área Solicitante" value={service.requestingArea} />
                        <DetailItem icon={User} label="Responsável" value={service.responsible} />
                        <DetailItem icon={Calendar} label="Data da Solicitação" value={format(service.requestDate.toDate(), "PPP", { locale: pt })} />
                        <DetailItem icon={Users} label="Pessoal Estimado" value={`${service.estimatedStaff} pessoas`} />
                        <DetailItem icon={Clock} label="Tempo Estimado" value={service.estimatedTime} />
                        <DetailItem icon={DollarSign} label="Orçamento" value={service.budget ? service.budget.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' }) : 'N/A'} />
                    </div>
                     <div className="space-y-2 pt-4 border-t">
                        <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4"/> Motivo da Solicitação</h4>
                        <p className="text-base">{service.reason}</p>
                    </div>
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4"/> Principais Atividades</h4>
                        <p className="text-base">{service.mainActivities}</p>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Assinaturas</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-8">
                        <div>
                            <div className="border-t border-dashed w-full mx-auto pt-2">Chefe da Área Solicitante</div>
                        </div>
                            <div>
                            <div className="border-t border-dashed w-full mx-auto pt-2">Recursos Humanos (Cliente)</div>
                        </div>
                            <div>
                            <div className="border-t border-dashed w-full mx-auto pt-2">Diretor Fabril</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

        </div>
        <div className="lg:col-span-1">
            <Card className="sticky top-8">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Users /> Pessoal Alocado</CardTitle>
                </CardHeader>
                <CardContent>
                    {service.assignedWorkers && service.assignedWorkers.length > 0 ? (
                        <ul className="space-y-3">
                            {service.assignedWorkers.map((worker) => (
                                <li key={worker.id}>
                                    <button 
                                        className="w-full flex items-center gap-3 p-2 bg-muted/50 rounded-md text-left hover:bg-muted transition-colors"
                                        onClick={() => handleWorkerClick(worker.id)}
                                    >
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                            <User className="h-5 w-5 text-primary" />
                                        </div>
                                        <span className="font-medium">{worker.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">Nenhum trabalhador alocado para este serviço.</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>

       <div className="hidden print-only print:block">
            <div className="w-[210mm] h-[297mm] mx-auto bg-white text-black p-8 flex flex-col">
                <div className="flex justify-between items-start mb-8">
                    <div className="w-1/2">
                        <Logo />
                         <div className="text-xs mt-4 space-y-px">
                            <p className="font-bold">DS KARGA Engenhosos</p>
                            <p>Luanda, Urbanização Nova Vida, Rua 181, Casa 6024</p>
                            <p>Contribuinte: 5000870595</p>
                        </div>
                    </div>
                     <div className="w-1/2 text-right">
                        <div className='flex justify-end items-center gap-4'>
                          <div>
                            <h1 className='text-2xl font-bold font-headline'>GUIA DE REQUISIÇÃO DE MÃO DE OBRA</h1>
                            <p className='font-mono font-bold mt-2'>{service.guideNumber}</p>
                          </div>
                           <Image src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${service.guideNumber}`} alt="QR Code" width={80} height={80} />
                        </div>
                    </div>
                </div>

                <Card className='shadow-none border-gray-400'>
                    <CardContent className="p-4 grid grid-cols-3 gap-4 text-sm">
                        <div><p className="font-bold">Área Solicitante:</p><p>{service.requestingArea}</p></div>
                        <div><p className="font-bold">Responsável:</p><p>{service.responsible}</p></div>
                        <div><p className="font-bold">Data:</p><p>{format(service.requestDate.toDate(), 'dd/MM/yyyy')}</p></div>
                    </CardContent>
                </Card>
                
                <div className='my-6 space-y-4 text-sm'>
                    <div><h4 className='font-bold text-base border-b-2 border-black pb-1 mb-2'>Motivo da Solicitação</h4><p>{service.reason}</p></div>
                    <div><h4 className='font-bold text-base border-b-2 border-black pb-1 mb-2'>Principais Atividades</h4><p>{service.mainActivities}</p></div>
                </div>

                <div className='my-6 grid grid-cols-3 gap-4 text-sm'>
                     <div className='p-2 border rounded-md border-gray-400'><p className="font-bold">Tempo Estimado:</p><p>{service.estimatedTime}</p></div>
                     <div className='p-2 border rounded-md border-gray-400'><p className="font-bold">Pessoal Estimado:</p><p>{service.estimatedStaff}</p></div>
                     <div className='p-2 border rounded-md border-gray-400'><p className="font-bold">Orçamento:</p><p>{service.budget?.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' }) || 'N/A'}</p></div>
                </div>

                <div className="flex-grow"></div>

                <div className="space-y-12">
                    <div className="grid grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="border-t border-black w-full mx-auto pt-1">Chefe da Área Solicitante</div>
                        </div>
                         <div>
                            <div className="border-t border-black w-full mx-auto pt-1">Recursos Humanos (Cliente)</div>
                        </div>
                         <div>
                            <div className="border-t border-black w-full mx-auto pt-1">Diretor Fabril</div>
                        </div>
                    </div>

                     <div className="text-center text-xs pt-4 border-t border-black">
                        <p>Processado por computador - DS KARGA SISTEM</p>
                    </div>
                </div>
            </div>
        </div>
        <CandidateDetailDialog 
            candidate={selectedCandidate}
            open={!!selectedCandidate}
            onOpenChange={(isOpen) => !isOpen && setSelectedCandidate(null)}
        />
    </>
  );
}

    

    
