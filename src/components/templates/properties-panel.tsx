'use client';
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
  import { useTemplate } from "./template-context";
  import React, { ChangeEvent } from "react";
  
  const PropertyGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <AccordionItem value={title}>
      <AccordionTrigger className="px-4 text-sm font-medium">{title}</AccordionTrigger>
      <AccordionContent>
        <div className="px-4 grid gap-4">{children}</div>
      </AccordionContent>
    </AccordionItem>
  );
  
  const ColorInput = ({ label, value, onChange }: { label: string; value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void }) => (
    <div className="flex items-center justify-between">
      <Label>{label}</Label>
      <div className="flex items-center gap-2">
        <Input type="color" value={value} onChange={onChange} className="w-8 h-8 p-1"/>
        <Input value={value} onChange={onChange} className="w-24 h-8" />
      </div>
    </div>
  );
  
  export function PropertiesPanel() {
    const { selectedElement, updateElement } = useTemplate();

    if (!selectedElement) {
        return (
            <aside className="border-l bg-background/50">
                <div className="p-2 border-b">
                    <h3 className="font-headline text-lg px-2">Properties</h3>
                </div>
                <div className="p-4 text-sm text-muted-foreground text-center">
                    Select an element to see its properties.
                </div>
            </aside>
        );
    }
    
    const handleUpdate = (updates: any) => {
        if (selectedElement) {
          updateElement(selectedElement.id, updates);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const isNumeric = ['x', 'y', 'width', 'height', 'rotation', 'fontSize'].includes(name);
        handleUpdate({ [name]: isNumeric ? parseFloat(value) || 0 : value });
    }
    
    const handleSelectChange = (name: string, value: string) => {
        handleUpdate({ [name]: value });
    }
    
    const handleSliderChange = (name: string, value: number[]) => {
        handleUpdate({ [name]: value[0] / 100 });
    }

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
                  <Label htmlFor="x">X</Label>
                  <Input id="x" name="x" value={selectedElement.x} onChange={handleInputChange} type="number"/>
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="y">Y</Label>
                  <Input id="y" name="y" value={selectedElement.y} onChange={handleInputChange} type="number"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="width">W</Label>
                  <Input id="width" name="width" value={selectedElement.width} onChange={handleInputChange} type="number"/>
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="height">H</Label>
                  <Input id="height" name="height" value={selectedElement.height} onChange={handleInputChange} type="number"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="rotation">Rotate</Label>
                  <Input id="rotation" name="rotation" value={selectedElement.rotation} onChange={handleInputChange} type="number"/>
                </div>
              </div>
            </PropertyGroup>
            {(selectedElement.type === 'Text' || selectedElement.type === 'Placeholder') && (
            <PropertyGroup title="Text">
              <Input name="text" value={selectedElement.text || ''} onChange={handleInputChange} placeholder="Text content"/>
              <Select value={selectedElement.fontFamily} onValueChange={(val) => handleSelectChange('fontFamily', val)}>
                <SelectTrigger><SelectValue placeholder="Font Family" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Inter">Inter</SelectItem>
                  <SelectItem value="Space Grotesk">Space Grotesk</SelectItem>
                  <SelectItem value="Arial">Arial</SelectItem>
                  <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                </SelectContent>
              </Select>
              <div className="grid grid-cols-2 gap-2">
                <Select value={selectedElement.fontWeight} onValueChange={(val) => handleSelectChange('fontWeight', val)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Font Weight" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Regular</SelectItem>
                    <SelectItem value="500">Medium</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                  </SelectContent>
                </Select>
                <Input name="fontSize" type="number" value={selectedElement.fontSize} onChange={handleInputChange} placeholder="Size" />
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
            )}
            <PropertyGroup title="Appearance">
              <ColorInput label="Color" value={selectedElement.color || '#000000'} onChange={(e) => handleUpdate({ color: e.target.value })} />
              <div className="grid gap-2">
                <Label>Opacity</Label>
                <Slider value={[ (selectedElement.opacity ?? 1) * 100 ]} onValueChange={(val) => handleSliderChange('opacity', val)} max={100} step={1} />
              </div>
            </PropertyGroup>
             <PropertyGroup title="Shadow">
              <ColorInput label="Color" value={"#000000"} onChange={() => {}}/>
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
  