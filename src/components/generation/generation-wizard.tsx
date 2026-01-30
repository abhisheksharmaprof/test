"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { ArrowRight, CheckCircle, File as FileIcon, Search } from "lucide-react";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Progress } from "../ui/progress";
import { useState } from "react";

const templates = [
  {
    id: "1",
    name: "Certificate of Achievement",
    category: "Certificates",
    imageId: "template-thumbnail-cert",
  },
  {
    id: "2",
    name: "Semester 1 Marksheet",
    category: "Marksheets",
    imageId: "template-thumbnail-marksheet",
  },
  {
    id: "3",
    name: "Science Fair Poster",
    category: "Posters",
    imageId: "template-thumbnail-poster",
  },
  {
    id: "4",
    name: "Student ID Card",
    category: "ID Cards",
    imageId: "template-thumbnail-id",
  },
];

const placeholders = ["name", "math", "science", "english", "history", "status"];
const dataColumns = ["Student Name", "Math Score", "Science Score", "English Score", "History Score", "Result"];

export function GenerationWizard() {
  const [currentStep, setCurrentStep] = useState("step1");
  const [generationProgress, setGenerationProgress] = useState(0);

  const handleNext = (nextStep: string) => {
    if(nextStep === 'step6') {
        setGenerationProgress(0);
        const interval = setInterval(() => {
            setGenerationProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 10;
            });
        }, 500);
    }
    setCurrentStep(nextStep);
  }

  return (
    <Tabs value={currentStep} onValueChange={setCurrentStep} className="w-full">
      <TabsList className="grid w-full grid-cols-6">
        <TabsTrigger value="step1">Template</TabsTrigger>
        <TabsTrigger value="step2">Data</TabsTrigger>
        <TabsTrigger value="step3">Map</TabsTrigger>
        <TabsTrigger value="step4">Output</TabsTrigger>
        <TabsTrigger value="step5">Preview</TabsTrigger>
        <TabsTrigger value="step6">Generate</TabsTrigger>
      </TabsList>
      <div className="mt-6">
        <TabsContent value="step1">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search templates..." className="pl-8" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {templates.map((template) => {
                const image = PlaceHolderImages.find(
                  (p) => p.id === template.imageId
                );
                return (
                  <Card key={template.id} className="cursor-pointer hover:border-primary">
                    <CardContent className="p-2">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={template.name}
                          width={400}
                          height={280}
                          className="rounded-md aspect-video object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      )}
                    </CardContent>
                    <CardHeader className="p-2 pt-0">
                      <CardTitle className="text-sm">{template.name}</CardTitle>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <Button onClick={() => handleNext('step2')}>
                Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="step2">
          <Card>
            <CardHeader>
              <CardTitle>Select Data Source</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Selected file:{" "}
                <span className="font-medium text-foreground">Grade 10 Results.xlsx</span>
              </p>
              <div className="border rounded-lg p-4 flex items-center gap-4">
                <FileIcon className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-semibold">Grade 10 Results.xlsx</p>
                  <p className="text-sm text-muted-foreground">150 rows, 8 columns</p>
                </div>
                <Button variant="outline" className="ml-auto">Change</Button>
              </div>
            </CardContent>
          </Card>
           <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => handleNext('step1')}>Previous</Button>
                <Button onClick={() => handleNext('step3')}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
        </TabsContent>
        <TabsContent value="step3">
            <Card>
                <CardHeader>
                    <CardTitle>Map Placeholders to Data</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Placeholder in Template</TableHead>
                                <TableHead>Data Column from Excel</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {placeholders.map((p, i) => (
                                <TableRow key={p}>
                                    <TableCell className="font-mono font-medium">{`{{${p}}}`}</TableCell>
                                    <TableCell>
                                        <Select defaultValue={dataColumns[i]}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {dataColumns.map(dc => <SelectItem key={dc} value={dc}>{dc}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
             <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => handleNext('step2')}>Previous</Button>
                <Button onClick={() => handleNext('step4')}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
        </TabsContent>
         <TabsContent value="step4">
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader><CardTitle>Output Settings</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                           <Label>Page Size</Label>
                           <Select defaultValue="a4">
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="a4">A4</SelectItem>
                                    <SelectItem value="letter">Letter</SelectItem>
                                    <SelectItem value="legal">Legal</SelectItem>
                                </SelectContent>
                           </Select>
                        </div>
                         <div className="grid gap-2">
                           <Label>File Format</Label>
                           <Select defaultValue="pdf">
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pdf">PDF</SelectItem>
                                    <SelectItem value="png">PNG</SelectItem>
                                    <SelectItem value="jpg">JPG</SelectItem>
                                </SelectContent>
                           </Select>
                        </div>
                         <div className="grid gap-2">
                           <Label>File Naming Pattern</Label>
                           <Input defaultValue="Certificate_{{Name}}_{{RollNumber}}" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Row Selection</CardTitle></CardHeader>
                    <CardContent>
                       <RadioGroup defaultValue="all" className="space-y-2">
                           <div className="flex items-center space-x-2">
                               <RadioGroupItem value="all" id="all" />
                               <Label htmlFor="all">All rows (150)</Label>
                           </div>
                           <div className="flex items-center space-x-2">
                               <RadioGroupItem value="range" id="range" />
                               <Label htmlFor="range">Specific range</Label>
                           </div>
                             <div className="flex items-center gap-2 pl-6">
                               <Input placeholder="Start" className="w-20" />
                               <span>-</span>
                               <Input placeholder="End" className="w-20" />
                           </div>
                           <div className="flex items-center space-x-2">
                               <RadioGroupItem value="selected" id="selected" />
                               <Label htmlFor="selected">Selected rows (from Data Manager)</Label>
                           </div>
                       </RadioGroup>
                    </CardContent>
                </Card>
            </div>
             <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => handleNext('step3')}>Previous</Button>
                <Button onClick={() => handleNext('step5')}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
        </TabsContent>
         <TabsContent value="step5">
            <Card>
                <CardHeader><CardTitle>Preview Documents</CardTitle></CardHeader>
                <CardContent>
                    <Carousel className="w-full max-w-xs mx-auto">
                        <CarouselContent>
                           {Array.from({ length: 5 }).map((_, index) => {
                               const image = PlaceHolderImages.find(p => p.id === 'template-thumbnail-cert');
                               return (
                                <CarouselItem key={index}>
                                    <div className="p-1">
                                    <Card>
                                        <CardContent className="flex aspect-[280/400] items-center justify-center p-2">
                                             {image && <Image src={image.imageUrl} alt="preview" width={280} height={400} className="rounded-md" data-ai-hint={image.imageHint} />}
                                        </CardContent>
                                         <CardFooter className="p-2 justify-center">
                                            <span className="text-sm font-semibold">Row {index + 1}</span>
                                        </CardFooter>
                                    </Card>
                                    </div>
                                </CarouselItem>
                               )
                           })}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </CardContent>
            </Card>
             <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={() => handleNext('step4')}>Previous</Button>
                <Button onClick={() => handleNext('step6')}>Generate <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
        </TabsContent>
         <TabsContent value="step6">
             <Card className="text-center">
                <CardHeader>
                    {generationProgress < 100 && <CardTitle>Generating Documents...</CardTitle>}
                    {generationProgress === 100 && <CardTitle>Generation Complete!</CardTitle>}
                </CardHeader>
                <CardContent className="space-y-4">
                    {generationProgress < 100 ? (
                        <>
                            <Progress value={generationProgress} className="w-full" />
                            <p className="text-muted-foreground">{Math.round(150 * (generationProgress/100))} of 150 documents generated.</p>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-4">
                            <CheckCircle className="h-16 w-16 text-green-500" />
                            <p>Successfully generated 150 documents.</p>
                            <div className="flex gap-2">
                                <Button variant="outline">View in Google Drive</Button>
                                <Button>Download as ZIP</Button>
                            </div>
                        </div>
                    )}
                </CardContent>
             </Card>
              <div className="flex justify-start mt-6">
                <Button variant="outline" onClick={() => handleNext('step1')}>Start Over</Button>
            </div>
        </TabsContent>
      </div>
    </Tabs>
  );
}
