"use client";

import { CMSBlock } from "@/types/blocks";
import { DndContext, closestCenter, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, horizontalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState, useEffect } from "react";
import { GripHorizontal } from "lucide-react";

// Inline GitHub icon
const GithubIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.4 5.4 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.4 5 1.8 5 1.8a5.4 5.4 0 0 0-.1 3.8A5.4 5.4 0 0 0 3.4 9.4c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
    <path d="M9 18c-4.5 1.5-5-2.5-7-3" />
  </svg>
);

// Inline LinkedIn icon since it's missing in some lucide-react versions
const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface NavbarProps {
  content: {
    brandName?: string;
    brandLogo?: string;
    ctaText?: string;
    ctaLink?: string;
    githubLink?: string;
    linkedinLink?: string;
    layoutOrder?: string[];
  };
  allBlocks?: CMSBlock[];
  isPreview?: boolean;
  isStaticPreview?: boolean;
  onLayoutOrderChange?: (newOrder: string[]) => void;
}

const SortableNavbarItem = ({ id, children, isPreview }: { id: string, children: React.ReactNode, isPreview?: boolean }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : "auto",
    opacity: isDragging ? 0.8 : 1,
  };

  if (!isPreview) {
    return <div id={id}>{children}</div>;
  }

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`relative group flex items-center ${isDragging ? 'scale-105' : ''} transition-transform`}
    >
      <div 
        {...attributes} 
        {...listeners}
        className="absolute -top-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-1.5 bg-indigo-600 rounded-md shadow-lg border border-indigo-500 z-10"
      >
        <GripHorizontal size={14} className="text-white" />
      </div>
      <div className="hover:ring-2 hover:ring-indigo-500/50 rounded-xl p-2 transition-all">
        {children}
      </div>
    </div>
  );
};

export function NavbarBlock({ content, allBlocks = [], isPreview, isStaticPreview, onLayoutOrderChange }: NavbarProps) {
  const [layoutOrder, setLayoutOrder] = useState<string[]>(content.layoutOrder || ['branding', 'links', 'cta']);
  
  useEffect(() => {
    if (content.layoutOrder) {
      setLayoutOrder(content.layoutOrder);
    }
  }, [content.layoutOrder]);

  const navLinks = allBlocks.filter(b => b.type !== 'Hero' && b.type !== 'Navbar');

  const formatLabel = (type: string) => {
    if (type === 'TechStack') return 'Skills';
    return type;
  };

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = layoutOrder.indexOf(String(active.id));
      const newIndex = layoutOrder.indexOf(String(over.id));
      const newOrder = arrayMove(layoutOrder, oldIndex, newIndex);
      setLayoutOrder(newOrder);
      if (onLayoutOrderChange) {
        onLayoutOrderChange(newOrder);
      }
    }
  };

  const sections = {
    branding: (
      <SortableNavbarItem id="branding" isPreview={isPreview} key="branding">
        <div className="text-xl font-bold tracking-tight text-white flex items-center gap-3">
          {content.brandLogo ? (
            <img src={content.brandLogo} alt="Logo" className={`w-10 h-10 rounded-xl object-cover shadow-lg shadow-indigo-500/25 ${isPreview || isStaticPreview ? 'pointer-events-none' : ''}`} />
          ) : null}
          
          {content.brandName !== "" && (
            <span className={`tracking-widest ${isPreview || isStaticPreview ? 'pointer-events-none' : ''}`}>{content.brandName ?? "DevKie."}</span>
          )}
        </div>
      </SortableNavbarItem>
    ),
    links: (
      <SortableNavbarItem id="links" isPreview={isPreview} key="links">
        {navLinks.length > 0 ? (
          <div className={`items-center gap-4 lg:gap-8 ${isPreview || isStaticPreview ? 'flex flex-wrap justify-center pointer-events-none' : 'hidden lg:flex'}`}>
            {navLinks.map((block) => (
              <a 
                key={block.id}
                href={`#${block.type.toLowerCase()}`}
                className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition-colors"
                onClick={(e) => {
                  if (isPreview || isStaticPreview) e.preventDefault();
                }}
              >
                {formatLabel(block.type)}
              </a>
            ))}
          </div>
        ) : (
          <div className={`text-sm text-slate-500 italic hidden lg:block ${isPreview || isStaticPreview ? 'pointer-events-none' : ''}`}>No components added</div>
        )}
      </SortableNavbarItem>
    ),
    cta: (
      <SortableNavbarItem id="cta" isPreview={isPreview} key="cta">
        <div className="flex items-center gap-3">
          {content.githubLink && (
            <a 
              href={content.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 rounded-xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors ${isPreview || isStaticPreview ? 'pointer-events-none' : ''}`}
              onClick={(e) => { if (isPreview || isStaticPreview) e.preventDefault(); }}
            >
              <GithubIcon size={18} />
            </a>
          )}
          {content.linkedinLink && (
            <a 
              href={content.linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 rounded-xl bg-slate-800/50 text-slate-400 hover:text-[#0a66c2] hover:bg-slate-700 transition-colors ${isPreview || isStaticPreview ? 'pointer-events-none' : ''}`}
              onClick={(e) => { if (isPreview || isStaticPreview) e.preventDefault(); }}
            >
              <LinkedinIcon size={18} />
            </a>
          )}
          {content.ctaText !== "" && (
            <a 
              href={content.ctaLink || "#"} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`px-6 py-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-semibold hover:bg-indigo-500 hover:text-white transition-all text-sm active:scale-95 ${isPreview || isStaticPreview ? 'pointer-events-none' : ''}`}
              onClick={(e) => {
                if (isPreview || isStaticPreview) e.preventDefault();
              }}
            >
              {content.ctaText || "Let's Talk"}
            </a>
          )}
        </div>
      </SortableNavbarItem>
    )
  };

  const navContent = (
    <div className="w-full flex items-center justify-between px-8 md:px-16 py-4">
      {layoutOrder.map(id => sections[id as keyof typeof sections])}
    </div>
  );

  return (
    <nav className={isPreview || isStaticPreview ? "sticky top-0 w-full glass-panel border-b border-slate-700/50 z-50" : "fixed top-0 inset-x-0 z-50 glass-panel border-b border-slate-700/50 shadow-2xl shadow-black/20"}>
      {isPreview ? (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={layoutOrder} strategy={horizontalListSortingStrategy}>
            {navContent}
          </SortableContext>
        </DndContext>
      ) : (
        navContent
      )}
    </nav>
  );
}
