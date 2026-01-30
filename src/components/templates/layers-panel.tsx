import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Eye, GripVertical, Lock, Type, Image, Square } from "lucide-react";
import { cn } from "@/lib/utils";

const layers = [
    { id: 1, name: "Student Name", type: "Text", icon: Type, locked: false, visible: true },
    { id: 2, name: "School Logo", type: "Image", icon: Image, locked: false, visible: true },
    { id: 3, name: "Certificate Title", type: "Text", icon: Type, locked: false, visible: true },
    { id: 4, name: "Background Shape", type: "Shape", icon: Square, locked: true, visible: true },
    { id: 5, name: "Date Field", type: "Text", icon: Type, locked: false, visible: false },
];

const LayerItem = ({ layer }: { layer: typeof layers[0] }) => (
    <div className={cn(
        "flex items-center gap-2 p-2 rounded-md hover:bg-muted",
        !layer.visible && "opacity-50"
    )}>
        <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
        <layer.icon className="h-4 w-4 text-muted-foreground" />
        <span className="flex-1 text-sm truncate">{layer.name}</span>
        <Button variant="ghost" size="icon" className="h-7 w-7">
            <Lock className={cn("h-4 w-4", layer.locked && "text-primary")} />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7">
            <Eye className={cn("h-4 w-4", !layer.visible && "text-primary")} />
        </Button>
    </div>
)

export function LayersPanel() {
    return (
        <div className="col-span-full border-t bg-background/50">
             <div className="p-2 border-b">
                <h3 className="font-headline text-lg px-2">Layers</h3>
            </div>
            <ScrollArea className="h-[200px]">
                <div className="p-2 space-y-1">
                    {layers.map(layer => <LayerItem key={layer.id} layer={layer} />)}
                </div>
            </ScrollArea>
        </div>
    )
}