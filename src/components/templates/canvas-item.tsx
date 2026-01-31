'use client';

import React, { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { CanvasElement, useTemplate } from './template-context';
import { useDrag } from 'react-dnd';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Copy, Trash2, SendToBack, BringToFront, RotateCw } from 'lucide-react';

const Resizer = ({ onMouseDown, className, "data-testid": dataTestId }: { onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void, className: string, "data-testid"?: string }) => (
  <div
    onMouseDown={onMouseDown}
    className={cn(
      "absolute w-3 h-3 bg-white border border-primary rounded-full",
      "hover:bg-primary",
      className
    )}
    style={{ transform: 'translate(-50%, -50%)' }}
    data-testid={dataTestId}
  />
);

export const CanvasItem = ({ element }: { element: CanvasElement }) => {
  const {
    updateElement,
    selectedElementId,
    setSelectedElementId,
    deleteElement,
    duplicateElement,
    bringToFront,
    sendToBack,
    editingElementId,
    setEditingElementId,
  } = useTemplate();
  
  const isSelected = selectedElementId === element.id;
  const isEditing = editingElementId === element.id;
  const itemRef = useRef<HTMLDivElement>(null);
  
  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (e.button !== 0) return; // Only handle left-clicks
    setSelectedElementId(element.id);
  };
  
  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (element.type === 'Text' || element.type === 'Placeholder') {
      setEditingElementId(element.id);
    }
  };

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'canvas-item',
    item: { id: element.id, x: element.x, y: element.y },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [element.id, element.x, element.y]);


  const onInteractionStart = (e: React.MouseEvent, interactionType: string) => {
    if (e.button !== 0 || isEditing) return; // Only handle left-clicks and not in edit mode
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const el = element;

    const onInteractionMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;

      if (interactionType === 'rotate') {
          const centerX = el.x + el.width / 2;
          const centerY = el.y + el.height / 2;
          const startAngle = Math.atan2(startY - centerY, startX - centerX) * (180 / Math.PI);
          const currentAngle = Math.atan2(moveEvent.clientY - centerY, moveEvent.clientX - centerX) * (180 / Math.PI);
          const newRotation = el.rotation + (currentAngle - startAngle);
          updateElement(el.id, { rotation: newRotation });
      } else { // Resizing
        const rad = (el.rotation * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);

        // Rotate mouse delta into element's local coordinate system
        const dxRot = dx * cos + dy * sin;
        const dyRot = -dx * sin + dy * cos;

        let newX = el.x;
        let newY = el.y;
        let newWidth = el.width;
        let newHeight = el.height;
        
        if (interactionType.includes('right')) newWidth = el.width + dxRot;
        if (interactionType.includes('left')) {
            newWidth = el.width - dxRot;
            newX += dxRot * cos;
            newY += dxRot * sin;
        }
        if (interactionType.includes('bottom')) newHeight = el.height + dyRot;
        if (interactionType.includes('top')) {
            newHeight = el.height - dyRot;
            newX -= dyRot * sin;
            newY += dyRot * cos;
        }

        if (newWidth < 10) newWidth = 10;
        if (newHeight < 10) newHeight = 10;
        
        updateElement(el.id, { x: newX, y: newY, width: newWidth, height: newHeight });
      }
    };

    const onInteractionEnd = () => {
      window.removeEventListener('mousemove', onInteractionMove);
      window.removeEventListener('mouseup', onInteractionEnd);
    };

    window.addEventListener('mousemove', onInteractionMove);
    window.addEventListener('mouseup', onInteractionEnd);
  };
  
  if (isEditing) {
    return (
        <textarea
            value={element.text || ''}
            onChange={(e) => updateElement(element.id, { text: e.target.value })}
            onBlur={() => setEditingElementId(null)}
            autoFocus
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Escape') {
                setEditingElementId(null);
                e.preventDefault();
              }
            }}
            style={{
                position: 'absolute', left: element.x, top: element.y, width: element.width, height: element.height,
                transform: `rotate(${element.rotation}deg)`,
                fontSize: `${element.fontSize}px`, fontFamily: element.fontFamily, fontWeight: element.fontWeight,
                fontStyle: element.fontStyle, textDecoration: element.textDecoration, textAlign: element.textAlign,
                color: element.color, opacity: element.opacity,
            }}
            className="p-1 m-0 bg-background/80 border-2 border-dashed border-primary resize-none outline-none z-20"
        />
    )
  }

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
        return <div className="w-full h-full" style={{opacity: element.opacity, backgroundColor: element.color}}></div>
      case 'Circle':
        return <div className="w-full h-full rounded-full" style={{opacity: element.opacity, backgroundColor: element.color}}></div>
      default:
        return <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">{element.type}</div>;
    }
  };

  const combinedRef = (node: HTMLDivElement) => {
    (itemRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    drag(node);
  }

  return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div
          ref={combinedRef}
          style={{
            position: 'absolute',
            left: element.x,
            top: element.y,
            width: element.width,
            height: element.height,
            transform: `rotate(${element.rotation}deg)`,
            transformOrigin: 'center center',
            cursor: 'move',
            opacity: isDragging ? 0.4 : 1,
          }}
          className={cn(
            'select-none',
            isSelected && !isDragging && 'ring-2 ring-primary ring-offset-2'
          )}
          onClick={handleSelect}
          onDoubleClick={handleDoubleClick}
        >
          <div className='w-full h-full p-1'>
            {renderElement()}
          </div>
          {isSelected && !isDragging && (
              <>
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'top-left')} className="top-0 left-0 cursor-nwse-resize" data-testid="resizer-tl" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'top-center')} className="top-0 left-1/2 cursor-ns-resize" data-testid="resizer-tc" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'top-right')} className="top-0 left-full cursor-nesw-resize" data-testid="resizer-tr" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'middle-left')} className="top-1/2 left-0 cursor-ew-resize" data-testid="resizer-ml" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'middle-right')} className="top-1/2 left-full cursor-ew-resize" data-testid="resizer-mr" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'bottom-left')} className="top-full left-0 cursor-nesw-resize" data-testid="resizer-bl" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'bottom-center')} className="top-full left-1/2 cursor-ns-resize" data-testid="resizer-bc" />
                <Resizer onMouseDown={(e) => onInteractionStart(e, 'bottom-right')} className="top-full left-full cursor-nwse-resize" data-testid="resizer-br" />
                <div 
                    onMouseDown={(e) => onInteractionStart(e, 'rotate')}
                    className='absolute -top-8 left-1/2 -translate-x-1/2 cursor-pointer p-1 text-primary hover:bg-muted rounded-full'>
                    <RotateCw className="w-4 h-4" />
                </div>
              </>
            )}
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => duplicateElement(element.id)}>
          <Copy className="mr-2 h-4 w-4" />
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => bringToFront(element.id)}>
          <BringToFront className="mr-2 h-4 w-4" />
          <span>Bring to Front</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => sendToBack(element.id)}>
          <SendToBack className="mr-2 h-4 w-4" />
          <span>Send to Back</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10" onClick={() => deleteElement(element.id)}>
          <Trash2 className="mr-2 h-4 w-4" />
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
