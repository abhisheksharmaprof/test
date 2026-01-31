'use client';

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Eye, GripVertical, Lock, Type, Image as ImageIcon, Square, Circle, Triangle, Minus, QrCode, Barcode, Table, Star, Braces } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTemplate, CanvasElement, ElementType } from "./template-context";
import React, { useRef, useCallback } from "react";
import { useDrag, useDrop } from 'react-dnd';
import type { Identifier, XYCoord } from 'dnd-core';

const elementIcons: { [key in ElementType]: React.ElementType } = {
    Text: Type,
    Placeholder: Braces,
    Image: ImageIcon,
    Rectangle: Square,
    Circle: Circle,
    Triangle: Triangle,
    Line: Minus,
    Star: Star,
    Table: Table,
    'QR Code': QrCode,
    Barcode: Barcode,
};

interface LayerItemProps {
  layer: CanvasElement;
  index: number;
  moveLayer: (dragIndex: number, hoverIndex: number) => void;
}

interface DragItem {
  index: number;
  id: string;
  type: string;
}

const LayerItem = ({ layer, index, moveLayer }: LayerItemProps) => {
    const { selectedElementId, setSelectedElementId } = useTemplate();
    const isSelected = selectedElementId === layer.id;
    const Icon = elementIcons[layer.type] || Square;
    const ref = useRef<HTMLDivElement>(null);

    const [{ handlerId }, drop] = useDrop<DragItem, void, { handlerId: Identifier | null }>({
        accept: 'layer',
        collect(monitor) {
          return {
            handlerId: monitor.getHandlerId(),
          };
        },
        hover(item: DragItem, monitor) {
            if (!ref.current) {
                return;
            }
            const dragIndex = item.index;
            const hoverIndex = index;

            if (dragIndex === hoverIndex) {
                return;
            }

            const hoverBoundingRect = ref.current?.getBoundingClientRect();
            const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
            const clientOffset = monitor.getClientOffset();
            const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;

            if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
                return;
            }

            if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
                return;
            }

            moveLayer(dragIndex, hoverIndex);
            item.index = hoverIndex;
        },
    });

    const [{ isDragging }, drag] = useDrag({
        type: 'layer',
        item: () => ({ id: layer.id, index }),
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    });
    
    drag(drop(ref));

    return (
        <div
            ref={ref}
            data-handler-id={handlerId}
            style={{ opacity: isDragging ? 0 : 1 }}
            className={cn(
                "flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-move",
                isSelected && "bg-muted",
            )}
            onClick={() => setSelectedElementId(layer.id)}
        >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
            <Icon className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 text-sm truncate">{layer.text ? layer.text : layer.type}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7">
                <Lock className={cn("h-4 w-4")} />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
                <Eye className={cn("h-4 w-4")} />
            </Button>
        </div>
    );
};

export function LayersPanel() {
    const { elements, setElements } = useTemplate();
    
    const moveLayer = useCallback((dragIndex: number, hoverIndex: number) => {
        // These are indices of the visually reversed array
        setElements((prevElements) => {
            const newElements = [...prevElements];
            const originalDragIndex = newElements.length - 1 - dragIndex;
            const originalHoverIndex = newElements.length - 1 - hoverIndex;

            if (originalDragIndex < 0 || originalDragIndex >= newElements.length || originalHoverIndex < 0 || originalHoverIndex >= newElements.length) {
                return prevElements;
            }

            const [draggedItem] = newElements.splice(originalDragIndex, 1);
            newElements.splice(originalHoverIndex, 0, draggedItem);
            return newElements;
        });
    }, [setElements]);

    const reversedElements = [...elements].reverse();

    return (
        <div className="col-span-full border-t bg-background/50">
             <div className="p-2 border-b">
                <h3 className="font-headline text-lg px-2">Layers</h3>
            </div>
            <ScrollArea className="h-[200px]">
               <div className="p-2 space-y-1">
                    {reversedElements.map((layer, index) => (
                        <LayerItem 
                            key={layer.id} 
                            layer={layer} 
                            index={index} 
                            moveLayer={moveLayer} 
                        />
                    ))}
                </div>
            </ScrollArea>
        </div>
    )
}
