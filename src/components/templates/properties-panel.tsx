import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  import { Button } from "@/components/ui/button";
  import { Input } from "@/components/ui/input";
  import { Label } from "@/components/ui/label";
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
  import { ScrollArea } from "@/components/ui/scroll-area";
  import { Separator } from "@/components/ui/separator";
  import { Slider } from "@/components/ui/slider";
  import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Italic,
    Strikethrough,
    Underline,
  } from "lucide-react";
  
  const PropertyGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <AccordionItem value={title}>
      <AccordionTrigger className="px-4 text-sm font-medium">{title}</AccordionTrigger>
      <AccordionContent>
        <div className="px-4 grid gap-4">{children}</div>
      </AccordionContent>
    </AccordionItem>
  );
  
  const ColorInput = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center justify-between">
      <Label>{label}</Label>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-sm border" style={{ backgroundColor: value }} />
        <Input defaultValue={value} className="w-24 h-8" />
      </div>
    </div>
  );
  
  export function PropertiesPanel() {
    return (
      <aside className="border-l bg-background/50">
        <div className="p-2 border-b">
          <h3 className="font-headline text-lg px-2">Properties</h3>
        </div>
        <ScrollArea className="h-[calc(100%-49px)]">
          <Accordion type="multiple" defaultValue={["Transform", "Text", "Appearance"]} className="w-full">
            <PropertyGroup title="Transform">
              <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="pos-x">X</Label>
                  <Input id="pos-x" defaultValue="150" />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="pos-y">Y</Label>
                  <Input id="pos-y" defaultValue="200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="width">W</Label>
                  <Input id="width" defaultValue="300" />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="height">H</Label>
                  <Input id="height" defaultValue="50" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="rotation">Rotate</Label>
                  <Input id="rotation" defaultValue="0" />
                </div>
              </div>
            </PropertyGroup>
            <PropertyGroup title="Text">
              <Select defaultValue="inter">
                <SelectTrigger>
                  <SelectValue placeholder="Font Family" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inter">Inter</SelectItem>
                  <SelectItem value="space-grotesk">Space Grotesk</SelectItem>
                  <SelectItem value="arial">Arial</SelectItem>
                  <SelectItem value="times-new-roman">Times New Roman</SelectItem>
                </SelectContent>
              </Select>
              <div className="grid grid-cols-2 gap-2">
                <Select defaultValue="regular">
                  <SelectTrigger>
                    <SelectValue placeholder="Font Weight" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="regular">Regular</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                  </SelectContent>
                </Select>
                <Input type="number" defaultValue="16" placeholder="Size" />
              </div>
              <div className="flex items-center justify-between gap-1 rounded-md bg-muted p-1">
                  <Button variant="ghost" size="icon"><AlignLeft className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><AlignCenter className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><AlignRight className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><AlignJustify className="h-4 w-4" /></Button>
              </div>
               <div className="flex items-center justify-between gap-1 rounded-md bg-muted p-1">
                  <Button variant="ghost" size="icon"><Bold className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Italic className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Underline className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon"><Strikethrough className="h-4 w-4" /></Button>
              </div>
            </PropertyGroup>
            <PropertyGroup title="Appearance">
              <ColorInput label="Color" value="#000000" />
              <div className="grid gap-2">
                <Label>Opacity</Label>
                <Slider defaultValue={[100]} max={100} step={1} />
              </div>
            </PropertyGroup>
             <PropertyGroup title="Shadow">
              <ColorInput label="Color" value="#000000" />
               <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="shadow-x">X</Label>
                  <Input id="shadow-x" defaultValue="2" />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="shadow-y">Y</Label>
                  <Input id="shadow-y" defaultValue="2" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Blur</Label>
                <Slider defaultValue={[4]} max={20} step={1} />
              </div>
            </PropertyGroup>
          </Accordion>
        </ScrollArea>
      </aside>
    );
  }
  