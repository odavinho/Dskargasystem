
"use client";

import { useActionState, useRef, useState } from "react";
import { Loader2, UploadCloud, X } from "lucide-react";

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
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";
import { Progress } from "../ui/progress";

const initialState = { success: false, message: "" };

export function CandidateAnalysis() {
  const [open, setOpen] = useState(false);
  const [state, formAction, isAnalyzing] = useActionState(analyzeCvAction, initialState);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleSave = async () => {
    if (!firestore || !state.data) return;

    setIsSaving(true);
    try {
        await addCandidate(firestore, state.data as CandidateData);
        toast({
            title: "Candidato Guardado",
            description: `${state.data.name} foi adicionado à base de dados.`,
        });
        resetState();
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
  
  const resetState = () => {
    setFile(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    const form = fileInputRef.current?.form;
    form?.reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if(!isOpen) resetState(); else setOpen(true); }}>
      <DialogTrigger asChild>
        <Button>Adicionar Candidato</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">Adicionar Novo Candidato via Análise de CV</DialogTitle>
          <DialogDescription>
            Use a IA para analisar um CV e pré-preencher os dados do candidato.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <div 
                className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 space-y-4 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => fileInputRef.current?.click()}
            >
                <form>
                    <input
                        type="file"
                        name="cvFile"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt"
                        disabled={isAnalyzing}
                    />
                </form>
                <UploadCloud className="h-12 w-12 text-gray-400" />
                <h3 className="text-lg font-medium">Analisar CV com IA</h3>
                <p className="text-sm text-muted-foreground text-center">Carregue um arquivo (PDF, DOCX) para preencher os campos.</p>
            </div>
            
            {isAnalyzing && (
                 <div className="flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin"/>
                    <span className="text-sm text-muted-foreground">A analisar...</span>
                </div>
            )}

            {file && !isAnalyzing && (
                <div className="flex items-center justify-between rounded-lg border p-3">
                    <span className="text-sm font-medium truncate">{file.name}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setFile(null)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            )}

            {state.success && state.data && !isAnalyzing && (
                <div className="p-4 border rounded-lg bg-emerald-50 dark:bg-emerald-950">
                    <h4 className="font-semibold text-emerald-800 dark:text-emerald-200">Análise Concluída</h4>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">Candidato encontrado: <span className="font-bold">{state.data.name}</span></p>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">Cargo: <span className="font-bold">{state.data.role}</span></p>
                </div>
            )}
             { !state.success && state.message && !isAnalyzing && (
                 <div className="p-4 border rounded-lg bg-red-50 dark:bg-red-950">
                    <h4 className="font-semibold text-red-800 dark:text-red-200">Erro na Análise</h4>
                    <p className="text-sm text-red-700 dark:text-red-300">{state.message}</p>
                 </div>
            )}

        </div>

        <div className="flex justify-end gap-2">
            <DialogClose asChild><Button type="button" variant="outline">Fechar</Button></DialogClose>
            <Button onClick={handleSave} disabled={isAnalyzing || isSaving || !state.success}>
                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                Guardar Candidato
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
