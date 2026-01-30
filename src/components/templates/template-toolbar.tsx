import {
    AlignCenter,
    AlignLeft,
    AlignRight,
    ArrowCounterClockwise,
    ArrowClockwise,
    Eye,
    Grid,
    Ruler,
    Save,
    ZoomIn,
    ZoomOut,
  } from "lucide-react";
  import { Button } from "@/components/ui/button";
  import { Separator } from "@/components/ui/separator";
  import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip";
  
  const iconMap: { [key: string]: React.ElementType } = {
    Save,
    Undo: ArrowCounterClockwise,
    Redo: ArrowClockwise,
    "Zoom In": ZoomIn,
    "Zoom Out": ZoomOut,
    Ruler,
    Grid,
    "Align Left": AlignLeft,
    "Align Center": AlignCenter,
    "Align Right": AlignRight,
    Preview: Eye,
  };
  
  const TooltipButton = ({
    label,
    icon,
  }: {
    label: string;
    icon: React.ElementType;
  }) => {
    const Icon = icon;
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon">
            <Icon className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    );
  };
  
  export function TemplateToolbar({ children }: { children?: React.ReactNode }) {
    return (
      <TooltipProvider>
        <div className="flex items-center gap-2 border-b p-2">
          <TooltipButton label="Save" icon={Save} />
          <Separator orientation="vertical" className="h-6" />
          <TooltipButton label="Undo" icon={iconMap["Undo"]} />
          <TooltipButton label="Redo" icon={iconMap["Redo"]} />
          <Separator orientation="vertical" className="h-6" />
          <TooltipButton label="Zoom In" icon={ZoomIn} />
          <TooltipButton label="Zoom Out" icon={ZoomOut} />
          <Button variant="ghost" size="sm" className="text-xs">
            100%
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <TooltipButton label="Toggle Rulers" icon={Ruler} />
          <TooltipButton label="Toggle Grid" icon={Grid} />
          <Separator orientation="vertical" className="h-6" />
          <TooltipButton label="Align Left" icon={AlignLeft} />
          <TooltipButton label="Align Center" icon={AlignCenter} />
          <TooltipButton label="Align Right" icon={AlignRight} />
          <Separator orientation="vertical" className="h-6" />
          <TooltipButton label="Preview" icon={Eye} />
          <div className="ml-auto flex items-center gap-2">
            {children}
            <Button>Generate</Button>
          </div>
        </div>
      </TooltipProvider>
    );
  }
  