
"use client";

import { useActionState, useRef, useState, useEffect, ReactNode } from "react";
import { Loader2, UploadCloud, X, FileText, User } from "lucide-react";

import { analyzeCvAction } from "@/lib/actions";
import { addCandidate } from "@/firebase/firestore/candidates";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";
import { type AnalyzeCandidateCvOutput } from "@/ai/flows/analyze-candidate-cv";

const initialState: { success: boolean; message: string; data?: AnalyzeCandidateCvOutput; } = { success: false, message: "" };

type AnalysisState = 'idle' | 'file-selected' | 'analyzing' | 'preview' | 'saving' | 'error';


const PreviewItem = ({ label, value }: { label: string; value: string | number | undefined | null }) => {
  if (!value) return null;
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  )
}

interface CandidateAnalysisProps {
    children: ReactNode;
    bulk?: boolean;
}

export function CandidateAnalysis({ children, bulk = false }: CandidateAnalysisProps) {
  const [open, setOpen] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<AnalysisState>('idle');
  const [analysisResult, setAnalysisResult] = useState<AnalyzeCandidateCvOutput | null>(null);

  const [state, formAction, isAnalyzing] = useActionState(analyzeCvAction, initialState);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const firestore = useFirestore();
  const [file, setFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isAnalyzing) {
      setAnalysisStep('analyzing');
    } else if (state.success && state.data) {
      setAnalysisResult(state.data);
      setAnalysisStep('preview');
    } else if (!state.success && state.message) {
      setAnalysisStep('error');
       toast({
            title: "Erro na Análise",
            description: state.message,
            variant: "destructive"
        });
    }
  }, [isAnalyzing, state, toast]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAnalysisStep('file-selected');
    }
  };

  const handleAnalyzeClick = () => {
    if (formRef.current) {
        formRef.current.requestSubmit();
    }
  }
  
  const handleSave = async () => {
    if (!firestore || !analysisResult) return;

    setIsSaving(true);
    setAnalysisStep('saving');
    try {
        await addCandidate(firestore, analysisResult);
        toast({
            title: "Candidato Guardado!",
            description: `${analysisResult.name} foi adicionado com sucesso.`,
        });
        resetDialog();
    } catch (error) {
        console.error("Error saving candidate: ", error);
        toast({
            title: "Erro ao Guardar",
            description: "Não foi possível guardar o candidato. Tente novamente.",
            variant: "destructive"
        });
        setAnalysisStep('preview'); // Go back to preview on error
    } finally {
        setIsSaving(false);
    }
  };
  
  const resetDialog = () => {
    setFile(null);
    formRef.current?.reset();
    setAnalysisStep('idle');
    setAnalysisResult(null);
    setOpen(false);
  };
  
  const handleTriggerClick = () => {
    fileInputRef.current?.click();
  }


  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if(!isOpen) resetDialog(); else setOpen(true); }}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">
            { bulk ? "Adicionar Candidatos em Massa" : "Adicionar Novo Candidato via Análise de CV" }
          </DialogTitle>
          <DialogDescription>
             { bulk ? "Carregue múltiplos ficheiros de CV (até 10)." : "Use a IA para analisar um CV e pré-preencher os dados do candidato." }
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4 min-h-[200px]">
            <form ref={formRef} action={formAction}>
                <input
                    type="file"
                    name="cvFile"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.txt"
                    disabled={isAnalyzing || isSaving}
                    multiple={bulk}
                />
            </form>
            
            {analysisStep === 'idle' && (
                 <div 
                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 space-y-4 cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={handleTriggerClick}
                >
                    <UploadCloud className="h-12 w-12 text-gray-400" />
                    <h3 className="text-lg font-medium">Carregar CV(s)</h3>
                    <p className="text-sm text-muted-foreground text-center">Clique para carregar ficheiros (PDF, DOCX, etc.).</p>
                </div>
            )}

            {(analysisStep === 'analyzing' || analysisStep === 'saving') && (
                 <div className="flex flex-col items-center justify-center p-8 space-y-4">
                    <Loader2 className="h-12 w-12 animate-spin text-primary"/>
                    <p className="text-sm text-muted-foreground">
                        {analysisStep === 'analyzing' && "A analisar o documento..."}
                        {analysisStep === 'saving' && "A guardar na base de dados..."}
                    </p>
                </div>
            )}

            {(analysisStep === 'file-selected' || analysisStep === 'error' ) && file && (
                 <div className="flex flex-col items-center justify-center space-y-4 p-4 border rounded-lg">
                    <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-md w-full">
                        <FileText className="h-6 w-6 text-primary" />
                        <span className="text-sm font-medium truncate flex-1">{file.name}</span>
                         <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setFile(null); setAnalysisStep('idle') }}>
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                    <Button className="w-full" onClick={handleAnalyzeClick} disabled={isAnalyzing}>
                        {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                        Analisar CV
                    </Button>
                </div>
            )}
            
            {analysisStep === 'preview' && analysisResult && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <User className="h-6 w-6 text-primary"/>
                    <h3 className="text-lg font-semibold font-headline">Pré-visualização dos Dados</h3>
                </div>
                <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg max-h-60 overflow-y-auto">
                    <PreviewItem label="Nome" value={analysisResult.name} />
                    <PreviewItem label="Cargo" value={analysisResult.role} />
                    <PreviewItem label="Email" value={analysisResult.email} />
                    <PreviewItem label="Telefone" value={analysisResult.phoneNumber} />
                    <PreviewItem label="Senioridade" value={analysisResult.seniority} />
                    <PreviewItem label="Gênero" value={analysisResult.gender} />
                    <PreviewItem label="Idade" value={analysisResult.age} />
                    <PreviewItem label="Área" value={analysisResult.areaOfSpecialization} />
                    <PreviewItem label="Anos de Experiência" value={analysisResult.yearsOfExperience} />
                    <div className="col-span-2"><PreviewItem label="Habilidades" value={analysisResult.skills} /></div>
                    <div className="col-span-2"><PreviewItem label="Qualificações" value={analysisResult.qualifications} /></div>
                    <div className="col-span-2"><PreviewItem label="Empresas Anteriores" value={analysisResult.previousCompanies} /></div>
                    <div className="col-span-2"><PreviewItem label="Certificações" value={analysisResult.certifications} /></div>
                    <div className="col-span-2"><PreviewItem label="Idiomas" value={analysisResult.languages} /></div>
                </div>
              </div>
            )}

        </div>

        <DialogFooter>
            <DialogClose asChild><Button type="button" variant="outline">Fechar</Button></DialogClose>
            {analysisStep === 'preview' && (
                <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Guardar Candidato
                </Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
