
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ScrollArea } from "../ui/scroll-area";
import { useState } from "react";

const mockReasoning = `
**1. Visual Hierarchy:**
The student's name is the most important piece of information, so I've placed it at the top in a large, bold font ('Space Grotesk', 48pt) to immediately draw attention.

**2. Branding:**
The school logo is placed in the top-left corner, a conventional and professional location for branding elements.

**3. Information Flow:**
The main content, 'Certificate of Achievement', is centered and given a prominent font size (36pt) to clearly state the document's purpose. The description of the achievement is in a smaller, readable font ('Inter', 14pt) below it.

**4. Data Placement:**
Dynamic fields like 'Date' and 'Course Name' are logically grouped and placed towards the bottom, providing supporting details without cluttering the main message.

**5. Signatory Authority:**
The 'Principal's Signature' and 'Principal's Name' are placed at the bottom right, a standard position for authorization, giving the certificate its official status. I've used a script font for the name to complement the signature.
`;

export function AILayoutSuggester() {
  const [isOpen, setIsOpen] = useState(false);
  const certImage = PlaceHolderImages.find(p => p.id === 'template-thumbnail-cert');

  const handleSuggest = async () => {
    // In a real app, you would call the AI flow here:
    // const result = await suggestTemplateLayout({ ... });
    setIsOpen(true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" onClick={handleSuggest}>
                <Sparkles className="h-4 w-4" />
                <span className="sr-only">Suggest Layout</span>
              </Button>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>Suggest Layout with AI</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            AI Layout Suggestion
          </DialogTitle>
          <DialogDescription>
            Our AI has analyzed your data and suggests the following layout for optimal readability and visual appeal.
          </DialogDescription>
        </DialogHeader>
        <div className="grid md:grid-cols-2 gap-6 py-4 max-h-[60vh]">
          <div className="flex flex-col gap-4">
              <h3 className="font-semibold">Suggested Layout</h3>
              <div className="p-4 border rounded-lg bg-muted/50 flex items-center justify-center">
                {certImage && (
                  <Image
                    src={certImage.imageUrl}
                    alt="Suggested Layout Preview"
                    width={400}
                    height={280}
                    className="rounded-md shadow-lg"
                    data-ai-hint={certImage.imageHint}
                  />
                )}
              </div>
          </div>
          <div className="flex flex-col gap-4 min-h-0">
            <h3 className="font-semibold">Reasoning</h3>
            <ScrollArea className="flex-1">
                <div className="prose prose-sm text-sm text-foreground max-w-none pr-4" dangerouslySetInnerHTML={{ __html: mockReasoning.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
            </ScrollArea>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={() => setIsOpen(false)}>
            Apply Layout
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
