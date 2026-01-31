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
  fontStyle?: 'normal' | 'italic';
  textDecoration?: 'none' | 'underline' | 'line-through';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  color?: string;
  opacity?: number;
}

interface TemplateContextType {
  elements: CanvasElement[];
  setElements: (updater: React.SetStateAction<CanvasElement[]>) => void;
  selectedElementId: string | null;
  setSelectedElementId: (id: string | null) => void;
  editingElementId: string | null;
  setEditingElementId: React.Dispatch<React.SetStateAction<string | null>>;
  addElement: (type: ElementType, position: { x: number; y: number }) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  selectedElement: CanvasElement | undefined;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  duplicateElement: (id: string) => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;
}

const TemplateContext = createContext<TemplateContextType | null>(null);

const getDefaultProperties = (type: ElementType) => {
    const baseProperties = {
      rotation: 0,
      opacity: 1,
      color: '#000000',
    };

    switch (type) {
        case 'Text':
        case 'Placeholder':
            return {
                ...baseProperties,
                width: 150,
                height: 50,
                text: type === 'Placeholder' ? '{{placeholder}}' : 'Text Element',
                fontSize: 16,
                fontFamily: 'Inter',
                fontWeight: 'normal',
                fontStyle: 'normal' as const,
                textDecoration: 'none' as const,
                textAlign: 'left' as const,
            };
        case 'Image':
            return {
                ...baseProperties,
                width: 200,
                height: 150,
            };
        case 'Rectangle':
             return {
                ...baseProperties,
                width: 100,
                height: 100,
                color: '#2962FF',
                opacity: 0.5,
            };
        case 'Circle':
             return {
                ...baseProperties,
                width: 100,
                height: 100,
                 color: '#2962FF',
                opacity: 0.5,
            };
        default:
             return {
                ...baseProperties,
                width: 150,
                height: 50,
            };
    }
}


export const TemplateProvider = ({ children }: { children: React.ReactNode }) => {
  const [history, setHistory] = useState<CanvasElement[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const elements = history[historyIndex];

  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [editingElementId, setEditingElementId] = useState<string | null>(null);

  const setState = useCallback((updater: React.SetStateAction<CanvasElement[]>, addToHistory: boolean) => {
    const newElements = typeof updater === 'function' ? updater(history[historyIndex]) : updater;

    if (JSON.stringify(newElements) === JSON.stringify(history[historyIndex])) {
        return;
    }

    if (addToHistory) {
        const newHistory = history.slice(0, historyIndex + 1);
        setHistory([...newHistory, newElements]);
        setHistoryIndex(newHistory.length);
    } else {
        const newHistory = [...history];
        newHistory[historyIndex] = newElements;
        setHistory(newHistory);
    }
  }, [history, historyIndex]);

  const selectElement = (id: string | null) => {
      setSelectedElementId(id);
      if (editingElementId !== null && editingElementId !== id) {
          setEditingElementId(null);
      }
  }

  const setElementsWithHistory = useCallback((updater: React.SetStateAction<CanvasElement[]>) => {
    setState(updater, true);
  }, [setState]);

  const addElement = useCallback((type: ElementType, position: { x: number; y: number }) => {
    const newElement: CanvasElement = {
      id: `el_${Date.now()}`,
      type,
      x: position.x,
      y: position.y,
      ...getDefaultProperties(type),
    };

    setState(prev => [...prev, newElement], true);
    setSelectedElementId(newElement.id);
  }, [setState]);

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setState(prev =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el)), true
    );
  }, [setState]);

  const deleteElement = useCallback((id: string) => {
    setState(prev => prev.filter(el => el.id !== id), true);
    if (selectedElementId === id) setSelectedElementId(null);
    if (editingElementId === id) setEditingElementId(null);
  }, [setState, selectedElementId, editingElementId]);
  
  const duplicateElement = useCallback((id: string) => {
    setState(prev => {
        const original = prev.find(el => el.id === id);
        if (!original) return prev;
        const newElement: CanvasElement = {
            ...original,
            id: `el_${Date.now()}`,
            x: original.x + 20,
            y: original.y + 20,
        };
        const index = prev.findIndex(el => el.id === id);
        const newElements = [...prev];
        newElements.splice(index + 1, 0, newElement);
        setSelectedElementId(newElement.id);
        return newElements;
    }, true);
  }, [setState]);

  const bringToFront = useCallback((id: string) => {
    setState(prev => {
        const newElements = [...prev];
        const index = newElements.findIndex(el => el.id === id);
        if (index === -1 || index === newElements.length - 1) return prev;
        const [element] = newElements.splice(index, 1);
        newElements.push(element);
        return newElements;
    }, true);
  }, [setState]);

  const sendToBack = useCallback((id: string) => {
    setState(prev => {
        const newElements = [...prev];
        const index = newElements.findIndex(el => el.id === id);
        if (index === -1 || index === 0) return prev;
        const [element] = newElements.splice(index, 1);
        newElements.unshift(element);
        return newElements;
    }, true);
  }, [setState]);


  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
    }
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const selectedElement = elements.find((el) => el.id === selectedElementId);

  return (
    <TemplateContext.Provider
      value={{
        elements,
        setElements: setElementsWithHistory,
        selectedElementId,
        setSelectedElementId: selectElement,
        editingElementId,
        setEditingElementId,
        addElement,
        updateElement,
        deleteElement,
        selectedElement,
        undo,
        redo,
        canUndo,
        canRedo,
        duplicateElement,
        bringToFront,
        sendToBack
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
