"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2, Edit3, Settings } from "lucide-react";
import { CMSBlock } from "@/types/blocks";
import { HeroBlock } from "@/components/blocks/HeroBlock";
import { AboutBlock } from "@/components/blocks/AboutBlock";
import { TechStackBlock } from "@/components/blocks/TechStackBlock";
import { ProjectsBlock } from "@/components/blocks/ProjectsBlock";
import { ContactBlock } from "@/components/blocks/ContactBlock";
import { BlankBlock } from "@/components/blocks/BlankBlock";

interface SortableItemProps {
  id: string;
  block: CMSBlock;
  index: number;
  isEditing?: boolean;
  onRemove: () => void;
  onEdit: () => void;
}

export function SortableItem({ id, block, index, isEditing, onRemove, onEdit }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
  };

  const renderPreview = () => {
    switch (block.type) {
      case "Hero": return <HeroBlock content={block.content} />;
      case "About": return <AboutBlock content={block.content} index={index} />;
      case "TechStack": return <TechStackBlock content={block.content} index={index} />;
      case "Projects": return <ProjectsBlock content={block.content} index={index} />;
      case "Contact": return <ContactBlock content={block.content} index={index} />;
      case "Blank": return <BlankBlock content={block.content} />;
      default: return null;
    }
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`group relative flex flex-col rounded-2xl border transition-all duration-300 ${
        isDragging 
          ? 'bg-slate-800/90 border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-[1.02] rotate-1 backdrop-blur-xl' 
          : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/60 shadow-lg'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-900/30 rounded-t-2xl">
        <div className="flex items-center gap-4">
          <div 
            className="cursor-grab active:cursor-grabbing p-1.5 rounded-md hover:bg-slate-700/50 text-slate-500 hover:text-slate-300 transition-colors"
            {...attributes} 
            {...listeners}
          >
            <GripVertical size={18} />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
            <span className="font-semibold text-slate-200 tracking-wide">{block.type}</span>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button 
            onClick={onEdit}
            className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all" 
            title="Edit Content"
          >
            <Edit3 size={16} />
          </button>
          <div className="w-px h-4 bg-slate-700 mx-1" />
          <button 
            onClick={onRemove} 
            className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            title="Delete Block"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Body / Live Preview */}
      <div className="border-t border-slate-700/50 overflow-hidden rounded-b-2xl bg-[#0f172a]">
        <div 
          className="w-full relative transition-colors cursor-pointer"
          onClick={onEdit}
        >
          {/* 1:1 Full Size Preview */}
          <div className="w-full pointer-events-none select-none">
            {renderPreview()}
          </div>
          
          {/* Overlay to catch clicks and show edit prompt */}
          {!isEditing && (
            <div className="absolute inset-0 bg-slate-900/0 hover:bg-slate-900/30 transition-colors flex items-center justify-center opacity-0 hover:opacity-100 z-10">
              <div className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold shadow-2xl backdrop-blur-md flex items-center gap-3 transform hover:scale-105 transition-transform">
                <Edit3 size={20} /> Edit {block.type} Content
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
