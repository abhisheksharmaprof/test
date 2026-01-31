'use client';

import { ScrollArea } from "@/components/ui/scroll-area";
import React, { useRef, useEffect } from 'react';
import { useDrop } from 'react-dnd';
import { useTemplate, ElementType } from './template-context';
import { CanvasItem } from './canvas-item';


const Ruler = ({ orientation }: { orientation: 'horizontal' | 'vertical' }) => {
    const isHorizontal = orientation === 'horizontal';
    return (
        <div className={`absolute ${isHorizontal ? 'top-0 left-0 right-0 h-6' : 'top-0 bottom-0 left-0 w-6'} bg-card border-muted-foreground/20 z-10 flex items-center justify-center text-muted-foreground text-xs overflow-hidden`}>
            {/* Mock ruler markings */}
            {Array.from({ length: 50 }).map((_, i) => (
                <div
                    key={i}
                    className={`absolute ${isHorizontal ? 'h-full' : 'w-full'}`}
                    style={{ [isHorizontal ? 'left' : 'top']: `${i * 50}px` }}
                >
                    <div className={`absolute ${isHorizontal ? 'bottom-0 h-2' : 'right-0 w-2'} w-px bg-muted-foreground/50`}></div>
                    <span className={`absolute ${isHorizontal ? 'top-0' : 'left-1 -translate-y-1/2'} ${isHorizontal ? 'translate-x-1' : ''}`} style={{ [isHorizontal ? 'top' : 'top']: isHorizontal ? '0' : '50%' }}>
                        {i * 50}
                    </span>
                </div>
            ))}
        </div>
    );
};

export function CanvasArea() {
    const { elements, addElement, updateElement, setSelectedElementId, deleteElement, selectedElementId, editingElementId } = useTemplate();
    const canvasRef = useRef<HTMLDivElement>(null);

    const [, drop] = useDrop(() => ({
        accept: ['element', 'canvas-item'],
        drop: (item: { type: ElementType | 'canvas-item', id?: string, x?: number, y?: number }, monitor) => {
            const itemType = monitor.getItemType();
            if (!canvasRef.current) return;

            if (itemType === 'element') {
                const clientOffset = monitor.getClientOffset();
                if (clientOffset) {
                    const canvasRect = canvasRef.current.getBoundingClientRect();
                    const x = clientOffset.x - canvasRect.left;
                    const y = clientOffset.y - canvasRect.top;
                    addElement(item.type as ElementType, { x, y });
                }
            } else if (itemType === 'canvas-item') {
                const delta = monitor.getDifferenceFromInitialOffset();
                if (!delta || !item.id || typeof item.x !== 'number' || typeof item.y !== 'number') return;
                
                const x = Math.round(item.x + delta.x);
                const y = Math.round(item.y + delta.y);
                updateElement(item.id, { x, y });
            }
        },
    }), [addElement, updateElement]);
    
    const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            setSelectedElementId(null);
        }
    }

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (editingElementId) {
                return;
            }
            if (selectedElementId && (e.key === 'Delete' || e.key === 'Backspace')) {
                e.preventDefault();
                deleteElement(selectedElementId);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedElementId, deleteElement, editingElementId]);

    // Connect the drop target to the canvas ref
    drop(canvasRef);

  return (
    <main className="bg-muted/40 col-span-1 row-span-1 min-h-0 relative overflow-hidden">
      <ScrollArea className="w-full h-full">
        <div className="relative w-max h-max p-12">
           <Ruler orientation="horizontal" />
           <Ruler orientation="vertical" />
           <div 
             ref={canvasRef}
             data-canvas="true"
             className="w-[800px] h-[1120px] bg-card shadow-lg relative"
             style={{
                backgroundImage: 'linear-gradient(rgba(128,128,128,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.1) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
             }}
            onClick={handleCanvasClick}
            tabIndex={0}
            >
                {elements.length === 0 && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-muted-foreground">
                        <h2 className="text-2xl font-headline">Canvas Area</h2>
                        <p>Drag elements here to start designing</p>
                    </div>
                )}
                {elements.map(element => (
                    <CanvasItem key={element.id} element={element} />
                ))}
            </div>
        </div>
      </ScrollArea>
    </main>
  );
}
