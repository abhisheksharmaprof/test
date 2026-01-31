'use client';

import {
    Type,
    Image,
    Square,
    Circle,
    Triangle,
    Minus,
    QrCode,
    Barcode,
    Table,
    Star,
    Braces,
  } from "lucide-react";
  import { ScrollArea } from "@/components/ui/scroll-area";
  import { useDrag } from "react-dnd";
  import type { ElementType } from "./template-context";
  
  const elements: { name: ElementType; icon: React.ElementType }[] = [
    { name: "Text", icon: Type },
    { name: "Placeholder", icon: Braces },
    { name: "Image", icon: Image },
    { name: "Rectangle", icon: Square },
    { name: "Circle", icon: Circle },
    { name: "Triangle", icon: Triangle },
    { name: "Line", icon: Minus },
    { name: "Star", icon: Star },
    { name: "Table", icon: Table },
    { name: "QR Code", icon: QrCode },
    { name: "Barcode", icon: Barcode },
  ];
  
  const ElementItem = ({ name, icon: Icon }: { name: ElementType; icon: React.ElementType }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: 'element',
        item: { type: name },
        collect: (monitor) => ({
            isDragging: !!monitor.isDragging(),
        }),
    }));

    return (
        <div
            ref={drag}
            className="flex flex-col items-center justify-center gap-2 p-2 rounded-lg border bg-card hover:bg-accent hover:text-accent-foreground cursor-grab transition-colors aspect-square"
            style={{ opacity: isDragging ? 0.5 : 1 }}
        >
            <Icon className="h-6 w-6" />
            <span className="text-xs text-center">{name}</span>
        </div>
    );
};
  
  export function ElementLibrary() {
    return (
      <aside className="border-r bg-background/50">
        <div className="p-2 border-b">
          <h3 className="font-headline text-lg">Elements</h3>
        </div>
        <ScrollArea className="h-[calc(100%-49px)]">
          <div className="p-4 grid grid-cols-2 gap-4">
            {elements.map((el) => (
              <ElementItem key={el.name} name={el.name} icon={el.icon} />
            ))}
          </div>
        </ScrollArea>
      </aside>
    );
  }
  