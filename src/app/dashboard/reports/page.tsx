import { DashboardHeader } from "@/components/dashboard/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BarChart } from "lucide-react";

export default function ReportsPage() {
  return (
    <>
      <DashboardHeader title="Reports" />
      <Card className="text-center py-16">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
            <BarChart className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline mt-4">Advanced Reporting</CardTitle>
          <CardDescription>
            This section will contain more detailed and customizable reports.
            <br />
            Key reports are available on the main dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Coming soon...</p>
        </CardContent>
      </Card>
    </>
  );
}
