
"use client";

import { useActionState, useRef, useState, useEffect } from "react";
import { Loader2, UploadCloud, X, CheckCircle } from "lucide-react";

import { analyzeCvAction } from "@/lib/actions";
import { addCandidate, type CandidateData } from "@/firebase/firestore/candidates";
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

const initialState = { success: false, message: "" };

export function CandidateAnalysis() {
  const [open, setOpen] = useState(false);
  const [state, formAction, isAnalyzing] = useActionState(analyzeCvAction, initialState);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const firestore = useFirestore();
  const [file, setFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const formData = new FormData();
      formData.append('cvFile', selectedFile);
      formAction(formData);
    }
  };
  
  useEffect(() => {
    if (state.success && state.data) {
        handleSave(state.data);
    }
    if (!state.success && state.message) {
        toast({
            title: "Erro na Análise",
            description: state.message,
            variant: "destructive"
        });
    }
  }, [state]);

  const handleSave = async (candidateData: CandidateData) => {
    if (!firestore) return;

    setIsSaving(true);
    try {
        await addCandidate(firestore, candidateData);
        toast({
            title: "Candidato Guardado!",
            description: `${candidateData.name} foi adicionado com sucesso.`,
        });
        resetDialog();
    } catch (error) {
        console.error("Error saving candidate: ", error);
        toast({
            title: "Erro ao Guardar",
            description: "Não foi possível guardar o candidato. Tente novamente.",
            variant: "destructive"
        });
    } finally {
        setIsSaving(false);
    }
  };
  
  const resetDialog = () => {
    setFile(null);
    formRef.current?.reset();
    setOpen(false);
  };
  
  const handleTriggerClick = () => {
    fileInputRef.current?.click();
  }


  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if(!isOpen) resetDialog(); else setOpen(true); }}>
      <DialogTrigger asChild>
        <Button>Adicionar Candidato</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Analisar e Adicionar Candidato</DialogTitle>
          <DialogDescription>
            Carregue um CV para que a IA extraia e guarde as informações do candidato.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <form ref={formRef}>
                <input
                    type="file"
                    name="cvFile"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.txt"
                    disabled={isAnalyzing || isSaving}
                />
            </form>
            
            {!(isAnalyzing || isSaving) && !file && (
                 <div 
                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 space-y-4 cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={handleTriggerClick}
                >
                    <UploadCloud className="h-12 w-12 text-gray-400" />
                    <h3 className="text-lg font-medium">Analisar CV com IA</h3>
                    <p className="text-sm text-muted-foreground text-center">Clique para carregar um arquivo (PDF, DOCX).</p>
                </div>
            )}

            {(isAnalyzing || isSaving) && (
                 <div className="flex flex-col items-center justify-center p-8 space-y-4">
                    <Loader2 className="h-12 w-12 animate-spin text-primary"/>
                    <p className="text-sm text-muted-foreground">
                        {isAnalyzing && "A analisar o documento..."}
                        {isSaving && "A guardar na base de dados..."}
                    </p>
                </div>
            )}

            {file && !isAnalyzing && !isSaving && (
                 <div className="flex items-center justify-between rounded-lg border p-3 bg-muted/50">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-sm font-medium truncate">{file.name}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setFile(null); formRef.current?.reset(); }}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            )}

        </div>

        <DialogFooter>
            <DialogClose asChild><Button type="button" variant="outline">Fechar</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

