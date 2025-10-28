import { DashboardHeader } from "@/components/dashboard/header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Upload, FileText, ChevronLeft, ChevronRight } from "lucide-react";

import { workers } from "@/lib/data";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AttendancePage() {
  return (
    <>
      <DashboardHeader title="Attendance">
        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Upload Signed Sheet
        </Button>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Generate Guide
        </Button>
      </DashboardHeader>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="font-headline">Daily Attendance Log</CardTitle>
                <CardDescription>
                    Select the department and log daily attendance for workers.
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <Select defaultValue="logistics">
                    <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="logistics">Logistics</SelectItem>
                        <SelectItem value="administration">Administration</SelectItem>
                        <SelectItem value="warehouse">Warehouse</SelectItem>
                    </SelectContent>
                </Select>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
                    <span className="font-medium text-sm">This Week</span>
                    <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
                </div>
              </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Worker</TableHead>
                  {weekDays.map(day => <TableHead key={day} className="text-center">{day}</TableHead>)}
                  <TableHead className="text-right">Total Days</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workers.filter(w => w.department === "Logistics").map((worker) => (
                  <TableRow key={worker.id}>
                    <TableCell className="font-medium">{worker.name}</TableCell>
                    {weekDays.map(day => (
                      <TableCell key={day} className="text-center">
                        <Checkbox />
                      </TableCell>
                    ))}
                    <TableCell className="text-right font-bold">0</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
