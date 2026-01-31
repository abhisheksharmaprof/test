'use client';

import React from 'react';
import { useDrag } from 'react-dnd';
import { cn } from '@/lib/utils';
import { CanvasElement, useTemplate } from './template-context';

interface CanvasItemProps {
  element: CanvasElement;
}

export const CanvasItem = ({ element }: CanvasItemProps) => {
  const { updateElement, selectedElementId, setSelectedElementId } = useTemplate();
  const isSelected = selectedElementId === element.id;

  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: 'canvas-item',
      item: { id: element.id, x: element.x, y: element.y },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
      end: (item, monitor) => {
        const delta = monitor.getDifferenceFromInitialOffset();
        if (delta) {
            const x = Math.round(item.x + delta.x);
            const y = Math.round(item.y + delta.y);
            updateElement(item.id, { x, y });
        }
      },
    }),
    [element.id, element.x, element.y, updateElement]
  );
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedElementId(element.id);
  };

  const renderElement = () => {
    switch (element.type) {
      case 'Text':
      case 'Placeholder':
        return (
          <div
            style={{
              fontSize: `${element.fontSize}px`,
              fontFamily: element.fontFamily,
              fontWeight: element.fontWeight,
              fontStyle: element.fontStyle,
              textDecoration: element.textDecoration,
              textAlign: element.textAlign,
              color: element.color,
              opacity: element.opacity,
            }}
            className="w-full h-full"
          >
            {element.text || 'Text'}
          </div>
        );
      case 'Image':
        return <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">Image</div>
      case 'Rectangle':
        return <div className="w-full h-full bg-primary/20 border-2 border-primary" style={{opacity: element.opacity, backgroundColor: element.color}}></div>
      default:
        return <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">{element.type}</div>;
    }
  };

  return (
    <div
      ref={drag}
      style={{
        position: 'absolute',
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        transform: `rotate(${element.rotation}deg)`,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
      }}
      className={cn(
        'p-1 select-none',
        isSelected && 'ring-2 ring-primary ring-offset-1'
      )}
      onClick={handleClick}
    >
      {renderElement()}
       {isSelected && (
          <>
            {/* Resizer handles will be added in a future update */}
          </>
        )}
    </div>
  );
};
