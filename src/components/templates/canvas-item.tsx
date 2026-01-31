'use client';

import React, { useRef, useState } from 'react';
import { useDrag } from 'react-dnd';
import { cn } from '@/lib/utils';
import { CanvasElement, useTemplate } from './template-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Copy, Trash2, SendToBack, BringToFront, RotateCw } from 'lucide-react';

const Resizer = ({ onMouseDown, className }: { onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void, className: string }) => (
  <div
    onMouseDown={onMouseDown}
    className={cn(
      "absolute w-3 h-3 bg-white border border-primary rounded-full",
      "hover:bg-primary",
      className
    )}
    style={{ transform: 'translate(-50%, -50%)' }}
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
  const itemRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isEditing = editingElementId === element.id;

  const dragState = useRef({
    type: '',
    initialX: 0,
    initialY: 0,
    initialWidth: 0,
    initialHeight: 0,
    initialRotation: 0,
    centerX: 0,
    centerY: 0,
  });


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
  
  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isEditing) return;
    setSelectedElementId(element.id);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (element.type === 'Text' || element.type === 'Placeholder') {
      setEditingElementId(element.id);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedElementId(element.id);
    setIsMenuOpen(true);
  };

  const onDragStart = (e: React.MouseEvent<HTMLDivElement>, type: string) => {
    e.preventDefault();
    e.stopPropagation();

    const canvas = itemRef.current?.parentElement;
    if (!canvas) return;
    const canvasRect = canvas.getBoundingClientRect();

    dragState.current = {
      type,
      initialX: e.clientX,
      initialY: e.clientY,
      initialWidth: element.width,
      initialHeight: element.height,
      initialRotation: element.rotation,
      centerX: canvasRect.left + element.x + element.width / 2,
      centerY: canvasRect.top + element.y + element.height / 2,
    };

    window.addEventListener('mousemove', onDragging);
    window.addEventListener('mouseup', onDragEnd);
  };

  const onDragging = (e: MouseEvent) => {
    const { type, initialX, initialY, initialWidth, initialHeight, initialRotation, centerX, centerY } = dragState.current;
    const dx = e.clientX - initialX;
    const dy = e.clientY - initialY;

    if (type === 'rotate') {
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
      const startAngle = Math.atan2(initialY - centerY, initialX - centerX) * (180 / Math.PI);
      const newRotation = initialRotation + (angle - startAngle);
      updateElement(element.id, { rotation: newRotation });
    } else { // Resizing
        const updates: Partial<CanvasElement> = {};
        
        // This simplified logic works for unrotated elements.
        // Rotated elements will not resize along their own axes correctly.
        let newWidth = initialWidth;
        let newHeight = initialHeight;

        if (type.includes('right')) newWidth = initialWidth + dx;
        if (type.includes('left')) newWidth = initialWidth - dx;
        if (type.includes('bottom')) newHeight = initialHeight + dy;
        if (type.includes('top')) newHeight = initialHeight - dy;

        updates.width = Math.max(10, newWidth);
        updates.height = Math.max(10, newHeight);

        if (type.includes('left')) {
            updates.x = element.x + dx;
        }
        if (type.includes('top')) {
            updates.y = element.y + dy;
        }

        updateElement(element.id, updates);
    }
  };

  const onDragEnd = () => {
    window.removeEventListener('mousemove', onDragging);
    window.removeEventListener('mouseup', onDragEnd);
  };
  
  if (isEditing) {
    return (
        <textarea
            value={element.text || ''}
            onChange={(e) => updateElement(element.id, { text: e.target.value })}
            onBlur={() => setEditingElementId(null)}
            autoFocus
            onKeyDown={(e) => e.stopPropagation()}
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
        return <div className="w-full h-full bg-primary/20 border-2 border-primary" style={{opacity: element.opacity, backgroundColor: element.color}}></div>
      default:
        return <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">{element.type}</div>;
    }
  };

  return (
     <DropdownMenu
      open={isMenuOpen}
      onOpenChange={(open) => {
        // We only want to close the menu from Radix, not open it.
        // Opening is handled manually on right-click.
        if (open === false) {
          setIsMenuOpen(false);
        }
      }}
    >
      <DropdownMenuTrigger asChild>
        <div
            ref={(node) => {
                drag(node);
                itemRef.current = node;
            }}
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
            'select-none',
            isSelected && 'ring-2 ring-primary ring-offset-2'
          )}
          onClick={handleSelect}
          onDoubleClick={handleDoubleClick}
          onContextMenu={handleContextMenu}
        >
          <div className='w-full h-full p-1'>
            {renderElement()}
          </div>
          {isSelected && (
              <>
                <Resizer onMouseDown={(e) => onDragStart(e, 'top-left')} className="top-0 left-0 cursor-nwse-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'top-center')} className="top-0 left-1/2 cursor-ns-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'top-right')} className="top-0 left-full cursor-nesw-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'middle-left')} className="top-1/2 left-0 cursor-ew-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'middle-right')} className="top-1/2 left-full cursor-ew-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'bottom-left')} className="top-full left-0 cursor-nesw-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'bottom-center')} className="top-full left-1/2 cursor-ns-resize" />
                <Resizer onMouseDown={(e) => onDragStart(e, 'bottom-right')} className="top-full left-full cursor-nwse-resize" />
                <div 
                    onMouseDown={(e) => onDragStart(e, 'rotate')}
                    className='absolute -top-8 left-1/2 -translate-x-1/2 cursor-pointer p-1 text-primary hover:bg-muted rounded-full'>
                    <RotateCw className="w-4 h-4" />
                </div>
              </>
            )}
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => duplicateElement(element.id)}>
          <Copy className="mr-2" />
          <span>Duplicate</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => bringToFront(element.id)}>
          <BringToFront className="mr-2" />
          <span>Bring to Front</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => sendToBack(element.id)}>
          <SendToBack className="mr-2" />
          <span>Send to Back</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive" onClick={() => deleteElement(element.id)}>
          <Trash2 className="mr-2" />
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
