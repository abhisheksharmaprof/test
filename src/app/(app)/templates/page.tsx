'use client';

import { AILayoutSuggester } from "@/components/templates/ai-layout-suggester";
import { CanvasArea } from "@/components/templates/canvas-area";
import { ElementLibrary } from "@/components/templates/element-library";
import { LayersPanel } from "@/components/templates/layers-panel";
import { PropertiesPanel } from "@/components/templates/properties-panel";
import { TemplateToolbar } from "@/components/templates/template-toolbar";
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TemplateProvider } from "@/components/templates/template-context";

export default function TemplateBuilderPage() {
  return (
    <DndProvider backend={HTML5Backend}>
      <TemplateProvider>
        <div className="h-full flex flex-col rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
            <TemplateToolbar>
              <AILayoutSuggester />
            </TemplateToolbar>
            <div className="flex-1 grid grid-cols-[250px_1fr_300px] grid-rows-[1fr_auto] min-h-0">
              <ElementLibrary />
              <CanvasArea />
              <PropertiesPanel />
              <LayersPanel />
            </div>
        </div>
      </TemplateProvider>
    </DndProvider>
  );
}
