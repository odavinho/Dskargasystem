import { workers } from "@/lib/data";
import { notFound } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FilePlus, FileText, Gavel, Hand, User, Edit } from "lucide-react";

export default function WorkerDetailPage({ params }: { params: { id: string } }) {
  const worker = workers.find((w) => w.id === params.id);

  if (!worker) {
    notFound();
  }
  
  const inss = worker.salary * 0.03;
  const irt = (worker.salary - inss) * 0.10;
  const netSalary = worker.salary - inss - irt;

  return (
    <>
      <DashboardHeader title="Worker Profile">
        <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
      </DashboardHeader>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader className="items-center">
                    <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src={`https://picsum.photos/seed/${worker.id}/200/200`} />
                        <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="font-headline text-2xl">{worker.name}</CardTitle>
                    <CardDescription>{worker.role}</CardDescription>
                    <Badge variant={worker.contractStatus === 'Active' ? 'default' : 'secondary'}>{worker.contractStatus}</Badge>
                </CardHeader>
                <CardContent className="text-sm">
                    <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Department</span>
                        <span className="font-medium">{worker.department}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Email</span>
                        <span className="font-medium">n/a</span>
                    </div>
                    <div className="flex justify-between py-2">
                        <span className="text-muted-foreground">Phone</span>
                        <span className="font-medium">n/a</span>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle className="font-headline text-lg">HR Actions</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start gap-2"><FileText className="h-4 w-4"/> Generate Contract</Button>
                    <Button variant="outline" className="w-full justify-start gap-2"><Hand className="h-4 w-4"/> Generate Work Pass</Button>
                    <Button variant="outline" className="w-full justify-start gap-2"><User className="h-4 w-4"/> Generate Worker File</Button>
                    <Button variant="outline" className="w-full justify-start gap-2"><Gavel className="h-4 w-4"/> Disciplinary Process</Button>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2 space-y-8">
            <Card>
                <CardHeader><CardTitle className="font-headline text-lg">Contract Details</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
                    <div><p className="text-muted-foreground">Start Date</p><p className="font-medium">2023-01-15</p></div>
                    <div><p className="text-muted-foreground">End Date</p><p className="font-medium">N/A</p></div>
                    <div><p className="text-muted-foreground">Contract Type</p><p className="font-medium">Permanent</p></div>
                    <div><p className="text-muted-foreground">Worker ID</p><p className="font-medium">{worker.id}</p></div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Salary & Deductions</CardTitle>
                    <CardDescription>Based on a gross salary of Kz {worker.salary.toLocaleString()}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between items-center"><p>Gross Salary</p><p className="font-medium">Kz {worker.salary.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p></div>
                        <div className="flex justify-between items-center"><p>INSS (3%)</p><p className="font-medium text-red-600">- Kz {inss.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p></div>
                        <div className="flex justify-between items-center"><p>IRT (10%)</p><p className="font-medium text-red-600">- Kz {irt.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p></div>
                        <Separator className="my-2" />
                        <div className="flex justify-between items-center text-base">
                            <p className="font-semibold">Net Salary</p>
                            <p className="font-bold text-primary">Kz {netSalary.toLocaleString('pt-PT', { minimumFractionDigits: 2 })}</p>
                        </div>
                    </div>
                    <Button className="mt-6 w-full md:w-auto"><FilePlus className="mr-2 h-4 w-4" /> Generate Payslip</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
