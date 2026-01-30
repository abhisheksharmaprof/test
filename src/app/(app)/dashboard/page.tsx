import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowUpRight, Database, FileText, Image as ImageIcon, PlusCircle, Printer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const stats = [
    { title: "Templates", value: "24", icon: FileText, change: "+12.5%" },
    { title: "Documents Generated", value: "1,250", icon: Printer, change: "+201" },
    { title: "Data Files", value: "8", icon: Database, change: "+2" },
    { title: "Assets", value: "56", icon: ImageIcon, change: "+5" },
];

const recentTemplates = [
    { id: "1", name: "Certificate of Achievement", category: "Certificates", imageId: "template-thumbnail-cert" },
    { id: "2", name: "Semester 1 Marksheet", category: "Marksheets", imageId: "template-thumbnail-marksheet" },
    { id: "3", name: "Science Fair Poster", category: "Posters", imageId: "template-thumbnail-poster" },
    { id: "4", name: "Student ID Card", category: "ID Cards", imageId: "template-thumbnail-id" },
];

const recentFiles = [
    { name: "Grade 10 Results.xlsx", rows: 150, date: "2024-05-20" },
    { name: "Student Roster.csv", rows: 85, date: "2024-05-18" },
    { name: "Staff Details.xlsx", rows: 32, date: "2024-05-15" },
];

export default function DashboardPage() {
    return (
        <div className="flex flex-1 flex-col gap-4 md:gap-8">
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
                <Card className="xl:col-span-2">
                    <CardHeader className="flex flex-row items-center">
                        <div className="grid gap-2">
                            <CardTitle className="font-headline">Recent Templates</CardTitle>
                            <CardDescription>
                                Your most recently edited templates.
                            </CardDescription>
                        </div>
                        <Button asChild size="sm" className="ml-auto gap-1">
                            <Link href="/templates">
                                View All
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                         <div className="grid sm:grid-cols-2 gap-4">
                            {recentTemplates.map((template) => {
                                const image = PlaceHolderImages.find(p => p.id === template.imageId);
                                return (
                                <div key={template.id} className="border rounded-lg p-3 flex flex-col gap-2 hover:shadow-md transition-shadow">
                                     {image && <Image src={image.imageUrl} alt={template.name} width={400} height={280} className="rounded-md aspect-[4/2.8] object-cover" data-ai-hint={image.imageHint} />}
                                    <h3 className="font-semibold">{template.name}</h3>
                                    <p className="text-xs text-muted-foreground">{template.category}</p>
                                    <div className="flex gap-2 mt-auto">
                                        <Button size="sm" variant="outline" asChild><Link href="/templates">Edit</Link></Button>
                                        <Button size="sm" asChild><Link href="/generate">Generate</Link></Button>
                                    </div>
                                </div>
                                )
                            })}
                         </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center">
                        <div className="grid gap-2">
                            <CardTitle className="font-headline">Recent Data Files</CardTitle>
                            <CardDescription>
                                Recently used data sources from your Google Drive.
                            </CardDescription>
                        </div>
                         <Button asChild size="sm" className="ml-auto gap-1">
                            <Link href="/data-manager">
                                Manage
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {recentFiles.map((file, i) => (
                             <div key={i} className="flex items-center gap-4">
                                <div className="rounded-lg bg-primary/10 p-3">
                                    <Database className="h-5 w-5 text-primary" />
                                </div>
                                <div className="grid gap-1">
                                    <p className="text-sm font-medium leading-none">{file.name}</p>
                                    <p className="text-sm text-muted-foreground">{file.rows} rows - Modified {file.date}</p>
                                </div>
                                <Button variant="outline" size="sm" className="ml-auto">Load</Button>
                             </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
