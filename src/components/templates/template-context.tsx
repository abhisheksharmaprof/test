'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export type ElementType =
  | 'Text'
  | 'Placeholder'
  | 'Image'
  | 'Rectangle'
  | 'Circle'
  | 'Triangle'
  | 'Line'
  | 'Star'
  | 'Table'
  | 'QR Code'
  | 'Barcode';

export interface CanvasElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  color?: string;
  opacity?: number;
}

interface TemplateContextType {
  elements: CanvasElement[];
  setElements: React.Dispatch<React.SetStateAction<CanvasElement[]>>;
  selectedElementId: string | null;
  setSelectedElementId: React.Dispatch<React.SetStateAction<string | null>>;
  addElement: (type: ElementType, position: { x: number; y: number }) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  selectedElement: CanvasElement | undefined;
}

const TemplateContext = createContext<TemplateContextType | null>(null);

export const TemplateProvider = ({ children }: { children: React.ReactNode }) => {
  const [elements, setElements] = useState<CanvasElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  const addElement = useCallback((type: ElementType, position: { x: number; y: number }) => {
    const newElement: CanvasElement = {
      id: `el_${Date.now()}`,
      type,
      x: position.x,
      y: position.y,
      width: 150,
      height: 50,
      rotation: 0,
      text: 'Text Element',
      fontSize: 16,
      fontFamily: 'Inter',
      fontWeight: 'normal',
      color: '#000000',
      opacity: 1,
    };

    if (type === 'Image') {
        newElement.width = 200;
        newElement.height = 150;
        newElement.text = undefined;
    }
    if (type === 'Rectangle' || type === 'Circle') {
        newElement.width = 100;
        newElement.height = 100;
        newElement.text = undefined;
    }


    setElements((prev) => [...prev, newElement]);
    setSelectedElementId(newElement.id);
  }, []);

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  }, []);

  const selectedElement = elements.find((el) => el.id === selectedElementId);

  return (
    <TemplateContext.Provider
      value={{
        elements,
        setElements,
        selectedElementId,
        setSelectedElementId,
        addElement,
        updateElement,
        selectedElement,
      }}
    >
      {children}
    </TemplateContext.Provider>
  );
};

export const useTemplate = () => {
  const context = useContext(TemplateContext);
  if (!context) {
    throw new Error('useTemplate must be used within a TemplateProvider');
  }
  return context;
};
