
'use client';

import { 
    FileDown, 
    MoreVertical,
    Mail,
    Phone,
    TrendingUp,
    User,
    Cake,
    Briefcase,
    Calendar,
    GraduationCap,
    Sparkles,
    Book,
    Languages,
    Building,
    Award,
    FileText
} from "lucide-react";
import { type Candidate } from "@/hooks/use-candidates";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";

interface CandidateDetailDialogProps {
    candidate: Candidate | null;
    recruiter: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const DetailItem = ({ icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) => {
    const Icon = icon;
    if (!value) return null;
    return (
        <div className="flex items-start gap-3">
            <Icon className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
            <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm font-medium">{value}</p>
            </div>
        </div>
    )
};

const SkillBadge = ({ skill }: { skill: string }) => (
    <Badge variant="secondary" className="font-normal">{skill.trim()}</Badge>
);

export function CandidateDetailDialog({ candidate, recruiter, open, onOpenChange }: CandidateDetailDialogProps) {
    if (!candidate) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-3xl p-0">
                <div className="p-6">
                    <DialogHeader className="flex flex-row items-center space-x-4 space-y-0">
                        <Avatar className="w-16 h-16 border">
                            <AvatarImage src={`https://picsum.photos/seed/${candidate.id}/100/100`} />
                            <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <DialogTitle className="font-headline text-2xl">{candidate.name}</DialogTitle>
                            <p className="text-muted-foreground">{candidate.role || 'N/A'}</p>
                        </div>
                         <div className="flex items-center gap-2">
                            <Button variant="outline"><FileDown className="mr-2"/> Baixar Ficha Técnica</Button>
                            <Button variant="ghost" size="icon"><MoreVertical /></Button>
                         </div>
                    </DialogHeader>

                    <Separator className="my-6" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Coluna 1 */}
                        <div className="space-y-4">
                            <DetailItem icon={Mail} label="Email" value={candidate.email} />
                            <DetailItem icon={Phone} label="Telefone" value={candidate.phoneNumber} />
                            <DetailItem icon={TrendingUp} label="Senioridade" value={candidate.seniority} />
                            <DetailItem icon={User} label="Gênero" value={candidate.gender} />
                            <DetailItem icon={Cake} label="Idade" value={candidate.age ? `${candidate.age} anos` : null} />
                        </div>
                        {/* Coluna 2 */}
                        <div className="space-y-4">
                            <DetailItem icon={Briefcase} label="Área de Atuação" value={candidate.areaOfSpecialization} />
                            <DetailItem icon={Calendar} label="Anos de Experiência" value={candidate.yearsOfExperience ? `${candidate.yearsOfExperience} anos` : null} />
                            <DetailItem icon={GraduationCap} label="Curso Principal" value={candidate.course} />
                            <DetailItem icon={Sparkles} label="Habilidades" value={
                                <div className="flex flex-wrap gap-1">
                                    {candidate.skills?.split(',').map(skill => <SkillBadge key={skill} skill={skill} />)}
                                </div>
                            } />
                            <DetailItem icon={Languages} label="Idiomas" value={candidate.languages} />
                        </div>
                        {/* Coluna 3 */}
                        <div className="space-y-4">
                            <DetailItem icon={Book} label="Habilitações" value={candidate.qualifications} />
                            <DetailItem icon={Building} label="Empresas Anteriores" value={candidate.previousCompanies} />
                            <DetailItem icon={Award} label="Certificações" value={
                                <div className="flex flex-col items-start gap-1">
                                    {candidate.certifications?.split(',').map(cert => <span key={cert}>{cert.trim()}</span>)}
                                </div>
                            } />
                        </div>
                    </div>
                    
                    <Separator className="my-6" />

                    <div>
                        <DetailItem icon={FileText} label="Resumo da Experiência" value={candidate.experienceSummary} />
                    </div>
                </div>

                <div className="bg-muted/50 px-6 py-3 flex justify-end">
                    <DialogClose asChild>
                        <Button variant="outline">Fechar</Button>
                    </DialogClose>
                </div>
            </DialogContent>
        </Dialog>
    )
}
