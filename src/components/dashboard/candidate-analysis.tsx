"use client";

import { useFormState } from "react-dom";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Upload } from "lucide-react";

import { analyzeCvAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
  } from "@/components/ui/form";

const candidateSchema = z.object({
    name: z.string().min(1, "Name is required"),
    age: z.coerce.number().optional(),
    qualifications: z.string().optional(),
    course: z.string().optional(),
    address: z.string().optional(),
    skills: z.string().optional(),
    certifications: z.string().optional(),
    previousCompanies: z.string().optional(),
    areaOfSpecialization: z.string().optional(),
    workExperience: z.string().optional(),
    phoneNumber: z.string().optional(),
    email: z.string().email().optional(),
});

type CandidateFormValues = z.infer<typeof candidateSchema>;

const initialState = { success: false, message: "" };

export function CandidateAnalysis() {
  const [state, formAction] = useFormState(analyzeCvAction, initialState);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<CandidateFormValues>({
    resolver: zodResolver(candidateSchema),
    defaultValues: {
        name: "",
        age: undefined,
        qualifications: "",
        course: "",
        address: "",
        skills: "",
        certifications: "",
        previousCompanies: "",
        areaOfSpecialization: "",
        workExperience: "",
        phoneNumber: "",
        email: "",
    },
  });

  useEffect(() => {
    if (state.success && state.data) {
      toast({
        title: "CV Analyzed",
        description: state.message,
      });
      form.reset(state.data);
    } else if (!state.success && state.message) {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast, form]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files?.length) {
      formRef.current?.requestSubmit();
    }
  };
  
  const onSubmit = (data: CandidateFormValues) => {
    console.log("Saving candidate:", data);
    toast({
        title: "Candidate Saved",
        description: `${data.name} has been added to the database.`,
    });
    // Here you would typically make an API call to save the data
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add Candidate</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline">Add New Candidate</DialogTitle>
          <DialogDescription>
            Upload a CV to automatically fill in the details, or enter them manually.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4">
            <div className="md:col-span-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 space-y-4">
                <form ref={formRef} action={formAction}>
                    <input
                        type="file"
                        name="cvFile"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                    />
                </form>
                <Upload className="h-12 w-12 text-gray-400" />
                <h3 className="text-lg font-medium">Upload CV</h3>
                <p className="text-sm text-muted-foreground text-center">Drag & drop or click to upload</p>
                <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    Browse File
                </Button>
            </div>
            <div className="md:col-span-2">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                            <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <FormField control={form.control} name="age" render={({ field }) => (
                            <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>

                    <FormField control={form.control} name="address" render={({ field }) => (
                        <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    
                    <FormField control={form.control} name="areaOfSpecialization" render={({ field }) => (
                        <FormItem><FormLabel>Area of Specialization</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />

                    <FormField control={form.control} name="skills" render={({ field }) => (
                        <FormItem><FormLabel>Skills</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                    )} />

                    <FormField control={form.control} name="workExperience" render={({ field }) => (
                        <FormItem><FormLabel>Work Experience</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                    )} />

                    <FormField control={form.control} name="qualifications" render={({ field }) => (
                        <FormItem><FormLabel>Qualifications</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <DialogFooter className="pt-4">
                        <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Candidate
                        </Button>
                    </DialogFooter>
                </form>
            </Form>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
