
'use client';

import { useState, useMemo } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { CandidateAnalysis } from "@/components/dashboard/candidate-analysis";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Briefcase, Code, User, Phone, Calendar, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { type Candidate } from "@/hooks/use-candidates";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CandidateDetailDialog } from "@/components/dashboard/candidate-detail-dialog";
import { candidates as initialCandidates } from "@/lib/data";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [loading, setLoading] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const [nameFilter, setNameFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [skillsFilter, setSkillsFilter] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');

  const filteredCandidates = useMemo(() => {
    return candidates.filter(candidate => {
      const nameMatch = candidate.name.toLowerCase().includes(nameFilter.toLowerCase());
      const roleMatch = candidate.role ? candidate.role.toLowerCase().includes(roleFilter.toLowerCase()) : roleFilter === '';
      const skillsMatch = candidate.skills ? candidate.skills.toLowerCase().includes(skillsFilter.toLowerCase()) : skillsFilter === '';
      const areaMatch = areaFilter === 'all' || candidate.areaOfSpecialization === areaFilter;
      return nameMatch && roleMatch && skillsMatch && areaMatch;
    })
  }, [candidates, nameFilter, roleFilter, skillsFilter, areaFilter]);
  
  const handleAddCandidate = (newCandidateData: Omit<Candidate, 'id'>) => {
    const newCandidate: Candidate = {
        id: `CAND-${Date.now()}`,
        ...newCandidateData,
    };
    setCandidates(prev => [newCandidate, ...prev]);
  };


  return (
    <>
      <DashboardHeader title="Banco de Talentos">
        <p className="text-sm text-muted-foreground hidden lg:block">
            Pesquise, visualize e gerencie todos os candidatos em seu banco de talentos.
        </p>
        <div className="flex-1 flex justify-end items-center gap-2">
            <CandidateAnalysis onCandidateAdded={handleAddCandidate}>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Analisar e Adicionar CV
              </Button>
            </CandidateAnalysis>
        </div>
      </DashboardHeader>

      <Card>
        <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar por nome..." className="pl-8" value={nameFilter} onChange={(e) => setNameFilter(e.target.value)} />
                </div>
                 <div className="relative flex-1">
                    <Briefcase className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar por cargo..." className="pl-8" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} />
                </div>
                 <div className="relative flex-1">
                    <Code className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Habilidades: React, Node.js..." className="pl-8" value={skillsFilter} onChange={(e) => setSkillsFilter(e.target.value)} />
                </div>
                <Select value={areaFilter} onValueChange={setAreaFilter}>
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Todas as Áreas" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todas as Áreas</SelectItem>
                        <SelectItem value="Tecnologia">Tecnologia</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Gerenciamento">Gerenciamento</SelectItem>
                        <SelectItem value="Dados">Dados</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="text-sm text-muted-foreground mb-4">
                {loading ? 'A carregar...' : `Exibindo ${filteredCandidates.length} de ${candidates.length} candidatos.`}
            </div>

          {loading ? (
             <div className="flex justify-center items-center h-96">
                <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCandidates.map((candidate) => (
                <Card key={candidate.id} className="flex flex-col p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12 border">
                      <AvatarImage src={`https://picsum.photos/seed/${candidate.id}/100/100`} />
                      <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <h3 className="font-bold text-base font-headline">{candidate.name}</h3>
                        <p className="text-sm text-muted-foreground">{candidate.role || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="flex-grow space-y-2 mt-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground"><Briefcase className="h-4 w-4" /> <span>{candidate.areaOfSpecialization || 'N/A'}</span></div>
                    <div className="flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4" /> <span>{candidate.yearsOfExperience ?? 'N/A'} anos de exp.</span></div>
                    <div className="flex items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4" /> <span>{candidate.phoneNumber || 'N/A'}</span></div>
                    <div className="flex items-center gap-2 text-muted-foreground"><User className="h-4 w-4" /> <span>{candidate.age ?? 'N/A'} anos</span></div>
                  </div>
                  <Button variant="outline" className="w-full mt-4" onClick={() => setSelectedCandidate(candidate)}>
                    Visualizar Perfil
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      
      <CandidateDetailDialog 
        candidate={selectedCandidate}
        open={!!selectedCandidate}
        onOpenChange={(isOpen) => !isOpen && setSelectedCandidate(null)}
      />
    </>
  );
}
