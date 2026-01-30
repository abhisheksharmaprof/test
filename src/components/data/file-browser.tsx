'use client';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  File as FileIcon,
  Folder,
  FolderOpen,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";

const driveStructure = {
  name: "TemplateGeneratorApp",
  type: "folder",
  children: [
    {
      name: "Templates",
      type: "folder",
      children: [
        { name: "Certificates", type: "folder", children: [] },
        { name: "Marksheets", type: "folder", children: [] },
      ],
    },
    {
      name: "DataFiles",
      type: "folder",
      children: [
        { name: "Grade 10 Results.xlsx", type: "file" },
        { name: "Student Roster.csv", type: "file" },
        { name: "2023", type: "folder", children: [
          { name: "Archive.xlsx", type: "file" }
        ]},
      ],
    },
    {
      name: "GeneratedDocuments",
      type: "folder",
      children: [],
    },
    {
      name: "Assets",
      type: "folder",
      children: [
        { name: "logos", type: "folder", children: [] },
        { name: "signatures", type: "folder", children: [] },
      ],
    },
  ],
};

type DriveItem = {
  name: string;
  type: "folder" | "file";
  children?: DriveItem[];
};

const FileTree = ({ item, level = 0, selectedFile, onSelectFile }: { item: DriveItem, level?: number, selectedFile: string, onSelectFile: (name: string) => void }) => {
  const [isOpen, setIsOpen] = useState(level < 2);

  if (item.type === "folder") {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
        <CollapsibleTrigger asChild>
          <div className="flex items-center gap-1 cursor-pointer hover:bg-muted p-1 rounded-md">
            <ChevronRight className={cn("h-4 w-4 transition-transform", isOpen && "rotate-90")} />
            {isOpen ? <FolderOpen className="h-4 w-4 text-primary" /> : <Folder className="h-4 w-4 text-primary" />}
            <span className="text-sm flex-1">{item.name}</span>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent className="pl-6">
          {item.children?.map((child, i) => (
            <FileTree key={i} item={child} level={level + 1} selectedFile={selectedFile} onSelectFile={onSelectFile} />
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <div
      className={cn("flex items-center gap-2 cursor-pointer p-1 rounded-md ml-4",
        selectedFile === item.name && "bg-primary/20"
      )}
      onClick={() => onSelectFile(item.name)}
    >
      <FileIcon className="h-4 w-4 text-muted-foreground" />
      <span className="text-sm">{item.name}</span>
    </div>
  );
};

export function FileBrowser() {
    const [selectedFile, setSelectedFile] = useState("Grade 10 Results.xlsx")
  return (
    <ScrollArea className="h-96">
        <FileTree item={driveStructure} selectedFile={selectedFile} onSelectFile={setSelectedFile} />
    </ScrollArea>
  );
}
