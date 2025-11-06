'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter, notFound } from 'next/navigation';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { DashboardHeader } from '@/components/dashboard/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowLeft, Download, User, Calendar, Siren, AlertTriangle, HelpCircle, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';

interface Accident {
    id: string;
    datetime: { seconds: number };
    workerName: string;
    clientUnit: string;
    type: 'sem-baixa' | 'com-baixa' | 'quase-acidente';
    severity: 'leve' | 'moderado' | 'grave';
    description: string;
    probableCause: string;
}

const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) => (
    <div>
        <p className="text-sm font-medium text-muted-foreground flex items-center gap-2"><Icon className="h-4 w-4" /> {label}</p>
        <p className="mt-1 ml-6 text-base font-semibold">{value}</p>
    </div>
);

const getSeverityBadge = (severity: Accident['severity']) => {
    switch (severity) {
        case 'leve': return <Badge variant="secondary" className="text-base px-3 py-1">Leve</Badge>;
        case 'moderado': return <Badge variant="outline" className="text-base px-3 py-1 border-yellow-500 text-yellow-500">Moderado</Badge>;
        case 'grave': return <Badge variant="destructive" className="text-base px-3 py-1">Grave</Badge>;
        default: return <Badge className="text-base px-3 py-1">N/A</Badge>;
    }
}

const getAccidentType = (type: Accident['type']) => {
    switch (type) {
        case 'sem-baixa': return 'Acidente sem Baixa';
        case 'com-baixa': return 'Acidente com Baixa';
        case 'quase-acidente': return 'Quase Acidente';
        default: return 'N/A';
    }
}


export default function AccidentDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const id = params.id as string;
    const firestore = useFirestore();

    const accidentRef = useMemo(() => {
        if (!firestore || !id) return null;
        return doc(firestore, 'work-accidents', id);
    }, [firestore, id]);

    const { data: accident, loading } = useDoc<Accident>(accidentRef);

    if (loading) {
        return <div className="flex justify-center items-center h-full"><Loader2 className="h-16 w-16 animate-spin"/></div>
    }

    if (!accident) {
        return notFound();
    }

    const handlePrint = () => {
        window.print();
    }

    return (
        <>
            <DashboardHeader title={`Relatório de Acidente: ${accident.id.substring(0, 8)}`}>
                <div className="flex items-center gap-2 print:hidden">
                    <Button variant="outline" onClick={() => router.back()}><ArrowLeft className="mr-2"/>Retroceder</Button>
                    <Button onClick={handlePrint}><Download className="mr-2"/>Baixar Relatório</Button>
                </div>
            </DashboardHeader>

            <Card className="print-this">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-headline text-2xl">Relatório de Acidente de Trabalho</CardTitle>
                            <CardDescription>
                                Detalhes da ocorrência registada.
                            </CardDescription>
                        </div>
                        {getSeverityBadge(accident.severity)}
                    </div>
                </CardHeader>
                <CardContent className="space-y-8">
                     <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <DetailItem icon={Calendar} label="Data e Hora" value={format(accident.datetime.seconds * 1000, "dd/MM/yyyy HH:mm", { locale: pt })} />
                        <DetailItem icon={User} label="Trabalhador Envolvido" value={accident.workerName} />
                        <DetailItem icon={Siren} label="Unidade / Cliente" value={accident.clientUnit} />
                        <DetailItem icon={AlertTriangle} label="Tipo de Incidente" value={getAccidentType(accident.type)} />
                    </div>

                     <div className="space-y-4 pt-4 border-t">
                        <div>
                            <h4 className="font-medium text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4"/> Descrição da Ocorrência</h4>
                            <p className="mt-1 text-base">{accident.description}</p>
                        </div>
                         <div>
                            <h4 className="font-medium text-muted-foreground flex items-center gap-2"><HelpCircle className="h-4 w-4"/> Causa Provável</h4>
                            <p className="mt-1 text-base">{accident.probableCause}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}
