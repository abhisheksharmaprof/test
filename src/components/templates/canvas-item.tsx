'use client';

import React, { useRef, useState, useEffect } from 'react';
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
  const [isDragging, setIsDragging] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isEditing = editingElementId === element.id;

  const dragState = useRef({
    type: '',
    initialMouseX: 0,
    initialMouseY: 0,
    initialX: 0,
    initialY: 0,
    initialWidth: 0,
    initialHeight: 0,
    initialRotation: 0,
    centerX: 0,
    centerY: 0,
    canvasLeft: 0,
    canvasTop: 0,
  });


  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isEditing || e.button !== 0) return;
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
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const itemNode = e.currentTarget.parentElement;
    if (!itemNode) return;
    
    const canvas = itemNode.closest('[data-canvas="true"]') as HTMLDivElement;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    const itemRect = itemNode.getBoundingClientRect();

    dragState.current = {
      type,
      initialMouseX: e.clientX,
      initialMouseY: e.clientY,
      initialX: element.x,
      initialY: element.y,
      initialWidth: element.width,
      initialHeight: element.height,
      initialRotation: element.rotation,
      centerX: element.x + element.width / 2,
      centerY: element.y + element.height / 2,
      canvasLeft: canvasRect.left,
      canvasTop: canvasRect.top,
    };
    
    setIsDragging(true);

    window.addEventListener('mousemove', onDragging);
    window.addEventListener('mouseup', onDragEnd);
  };

  const onDragging = (e: MouseEvent) => {
    const { type, initialMouseX, initialMouseY, initialX, initialY, initialWidth, initialHeight, initialRotation, centerX, centerY, canvasLeft, canvasTop } = dragState.current;
    
    const dx = e.clientX - initialMouseX;
    const dy = e.clientY - initialMouseY;

    if (type === 'move') {
      updateElement(element.id, { x: initialX + dx, y: initialY + dy });
    } else if (type === 'rotate') {
        const rotationCenterX = canvasLeft + centerX;
        const rotationCenterY = canvasTop + centerY;

        const angle = Math.atan2(e.clientY - rotationCenterY, e.clientX - rotationCenterX) * (180 / Math.PI);
        const startAngle = Math.atan2(initialMouseY - rotationCenterY, initialMouseX - rotationCenterX) * (180 / Math.PI);
        
        const newRotation = initialRotation + (angle - startAngle);
        updateElement(element.id, { rotation: newRotation });

    } else { // Resizing
        const rad = (initialRotation * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);

        // Decompose mouse delta into the element's rotated coordinate system
        const dx_local = dx * cos + dy * sin;
        const dy_local = -dx * sin + dy * cos;
        
        let widthChange = 0;
        let heightChange = 0;

        if (type.includes('right')) widthChange = dx_local;
        else if (type.includes('left')) widthChange = -dx_local;
        
        if (type.includes('bottom')) heightChange = dy_local;
        else if (type.includes('top')) heightChange = -dy_local;

        let newWidth = initialWidth + widthChange;
        let newHeight = initialHeight + heightChange;

        if (newWidth < 10) newWidth = 10;
        if (newHeight < 10) newHeight = 10;
        
        widthChange = newWidth - initialWidth;
        heightChange = newHeight - initialHeight;

        // Calculate how much the center point has shifted due to resizing
        const centerShiftX = (widthChange / 2) * cos - (heightChange / 2) * sin;
        const centerShiftY = (widthChange / 2) * sin + (heightChange / 2) * cos;
        
        // Calculate how much the origin needs to shift to keep the anchor point fixed
        let anchorShiftX = 0;
        let anchorShiftY = 0;
        if (type.includes('left')) {
            anchorShiftX = widthChange * cos;
            anchorShiftY = widthChange * sin;
        }
         if (type.includes('top')) {
            anchorShiftX -= heightChange * sin;
            anchorShiftY += heightChange * cos;
        }
        
        updateElement(element.id, {
            width: newWidth,
            height: newHeight,
            x: initialX + centerShiftX - anchorShiftX,
            y: initialY + centerShiftY - anchorShiftY
        });
    }
  };

  const onDragEnd = () => {
    setIsDragging(false);
    window.removeEventListener('mousemove', onDragging);
    window.removeEventListener('mouseup', onDragEnd);
  };
  
  useEffect(() => {
    return () => {
      window.removeEventListener('mousemove', onDragging);
      window.removeEventListener('mouseup', onDragEnd);
    };
  }, []);

  if (isEditing) {
    return (
        <textarea
            value={element.text || ''}
            onChange={(e) => updateElement(element.id, { text: e.target.value })}
            onBlur={() => setEditingElementId(null)}
            autoFocus
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Escape') setEditingElementId(null);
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
        return <div className="w-full h-full bg-primary/20 border-2 border-primary" style={{opacity: element.opacity, backgroundColor: element.color}}></div>
      default:
        return <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">{element.type}</div>;
    }
  };

  return (
     <DropdownMenu
      open={isMenuOpen}
      onOpenChange={(open) => {
        if (open === false) {
          setIsMenuOpen(false);
        }
      }}
    >
      <DropdownMenuTrigger asChild>
        <div
          style={{
            position: 'absolute',
            left: element.x,
            top: element.y,
            width: element.width,
            height: element.height,
            transform: `rotate(${element.rotation}deg)`,
            transformOrigin: 'center center',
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
          onMouseDown={(e) => onDragStart(e, 'move')}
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
        <DropdownMenuItem className="text-destructive" onClick={() => deleteElement(element.id)}>
          <Trash2 className="mr-2 h-4 w-4" />
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
