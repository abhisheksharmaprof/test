import { DataTable } from "@/components/data/data-table";
import { FileBrowser } from "@/components/data/file-browser";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const fileMetadata = {
  name: "Grade 10 Results.xlsx",
  size: "2.3 MB",
  rows: 150,
  columns: 8,
  lastModified: "2024-05-20 10:30 AM",
  path: "/DataFiles/2024/Grade 10 Results.xlsx",
};

export default function DataManagerPage() {
  return (
    <div className="h-full grid md:grid-cols-[280px_1fr] lg:grid-cols-[280px_1fr_280px] gap-4">
      <Card className="hidden md:block">
        <CardHeader>
          <CardTitle className="font-headline">Google Drive</CardTitle>
          <CardDescription>Select a data file.</CardDescription>
        </CardHeader>
        <Separator />
        <CardContent className="p-2">
            <FileBrowser />
        </CardContent>
      </Card>
      
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          {fileMetadata.name}
        </h2>
        <div className="flex-1">
            <DataTable />
        </div>
      </div>

      <Card className="hidden lg:block">
        <CardHeader>
            <CardTitle className="font-headline">File Info</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="grid gap-4 text-sm pt-6">
            <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium text-right">{fileMetadata.name}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Size</span>
                <span className="font-medium">{fileMetadata.size}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Rows</span>
                <span className="font-medium">{fileMetadata.rows}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Columns</span>
                <span className="font-medium">{fileMetadata.columns}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Modified</span>
                <span className="font-medium">{fileMetadata.lastModified}</span>
            </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Path</span>
                <span className="font-medium text-right break-all">{fileMetadata.path}</span>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
