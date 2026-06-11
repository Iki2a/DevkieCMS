"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import { LogOut, Plus, LayoutDashboard, Save, LayoutTemplate, Settings2, Navigation, Edit3, Trash2 } from "lucide-react";
import { CMSBlock, BlockType } from "@/types/blocks";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { SortableItem } from "./components/SortableItem";
import { BlockEditor, ImageUploadField } from "./components/BlockEditor";
import { DEFAULT_BLOCKS } from "@/lib/defaultLayout";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { NavbarBlock } from "@/components/blocks/NavbarBlock";
import { HeroBlock } from "@/components/blocks/HeroBlock";
import { AboutBlock } from "@/components/blocks/AboutBlock";
import { TechStackBlock } from "@/components/blocks/TechStackBlock";
import { ProjectsBlock } from "@/components/blocks/ProjectsBlock";
import { ContactBlock } from "@/components/blocks/ContactBlock";
import { BlankBlock } from "@/components/blocks/BlankBlock";

const renderLiveBlock = (block: CMSBlock, index: number) => {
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

export default function AdminDashboard() {
  const { user, signOut } = useAuth();
  const [blocks, setBlocks] = useState<CMSBlock[]>([]);
  const [navbarBlock, setNavbarBlock] = useState<CMSBlock | null>(null);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
  const [seoSettings, setSeoSettings] = useState({ title: "DevkieCMS Portfolio", description: "A custom CMS portfolio built with Next.js and Firebase", faviconUrl: "" });
  
  type ConfirmAction = {
    message: string;
    onConfirm: () => void;
  } | null;
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);

  useEffect(() => {
    const fetchLayout = async () => {
      try {
        const snapshot = await getDoc(doc(db, "layouts", "main"));
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (data?.blocks?.length > 0) {
            setBlocks(data.blocks);
          }
          if (data?.navbarBlock) {
            setNavbarBlock(data.navbarBlock);
          }
          if (data?.seoSettings) {
            setSeoSettings(data.seoSettings);
          }
        }
      } catch (error) {
        console.error("Error fetching initial layout:", error);
      } finally {
        setIsLoadingInitial(false);
      }
    };
    fetchLayout();
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const addBlock = (type: BlockType) => {
    setConfirmAction({
      message: `Proceed to add the ${type} component?`,
      onConfirm: () => {
        const newBlock: CMSBlock = {
          id: crypto.randomUUID(),
          type,
          content: {},
          settings: {}
        };
        setBlocks(prev => [...prev, newBlock]);
        setConfirmAction(null);
      }
    });
  };

  const [isPublishing, setIsPublishing] = useState(false);

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
    if (editingBlockId === id) setEditingBlockId(null);
  };

  const updateBlock = (updatedBlock: CMSBlock) => {
    if (updatedBlock.type === "Navbar") {
      setNavbarBlock(updatedBlock);
    } else {
      setBlocks(blocks.map(b => b.id === updatedBlock.id ? updatedBlock : b));
    }
  };

  const handlePublish = async () => {
    try {
      setIsPublishing(true);
      const { doc, setDoc } = await import("firebase/firestore");
      const { db } = await import("@/lib/firebase/client");

      await setDoc(doc(db, "layouts", "main"), { blocks, navbarBlock, seoSettings });
      alert("Layout published successfully!");
    } catch (error) {
      console.error("Error publishing layout:", error);
      alert("Failed to publish layout. Check console.");
    } finally {
      setIsPublishing(false);
    }
  };

  const editingBlock = editingBlockId === "navbar" ? navbarBlock : blocks.find(b => b.id === editingBlockId);

  const BLOCK_TYPES: { type: BlockType; desc: string; icon: any }[] = [
    { type: 'Hero', desc: 'Main landing section', icon: LayoutTemplate },
    { type: 'About', desc: 'Personal background', icon: LayoutDashboard },
    { type: 'TechStack', desc: 'Skills & tools', icon: Settings2 },
    { type: 'Projects', desc: 'Portfolio gallery', icon: LayoutDashboard },
    { type: 'Contact', desc: 'Contact form & socials', icon: LayoutTemplate },
    { type: 'Blank', desc: 'Custom HTML component', icon: Edit3 },
  ];

  return (
    <div className="h-screen flex flex-col bg-[#0f172a] text-white overflow-hidden selection:bg-indigo-500">

      {/* Top Navigation */}
      <header className="glass-panel sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            DevkieCMS
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-300">{user?.email}</span>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden relative">
        {/* Background glow effects */}
        <div className="absolute top-[-20%] left-[50%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[120px] mix-blend-screen pointer-events-none" />

        {/* Sidebar */}
        <aside className="w-80 glass-panel border-r border-slate-700/50 flex flex-col z-10">
          <div className="p-6 pb-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Global</h2>
            <div className="group relative flex items-center justify-between p-4 rounded-xl border border-slate-800/50 bg-slate-800/20 hover:bg-slate-800/80 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-700/50 group-hover:border-indigo-500/30 transition-colors">
                  <Navigation size={18} className="text-slate-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <span className="block font-semibold text-sm text-slate-200 group-hover:text-white">Top Navbar</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (navbarBlock) {
                      setConfirmAction({
                        message: "Proceed to remove the Navbar component?",
                        onConfirm: () => {
                          setNavbarBlock(null);
                          if (editingBlockId === "navbar") setEditingBlockId(null);
                          setConfirmAction(null);
                        }
                      });
                    } else {
                      setConfirmAction({
                        message: "Proceed to add the Navbar component?",
                        onConfirm: () => {
                          setNavbarBlock({
                            id: "navbar",
                            type: "Navbar",
                            content: { brandName: "DevKie.", ctaText: "Let's Talk", ctaLink: "#" }
                          });
                          setConfirmAction(null);
                        }
                      });
                    }
                  }}
                  className={`w-10 h-6 rounded-full transition-colors relative flex items-center ${navbarBlock ? 'bg-indigo-500' : 'bg-slate-700'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white absolute transition-transform ${navbarBlock ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6 mt-4 flex-1 overflow-y-auto">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Components</h2>
            <div className="space-y-3">
              {BLOCK_TYPES.map(({ type, desc, icon: Icon }) => (
                <button
                  key={type}
                  onClick={() => addBlock(type)}
                  className="w-full group relative flex items-center gap-4 p-4 rounded-xl border border-slate-800/50 bg-slate-800/20 hover:bg-slate-800/80 hover:border-indigo-500/50 transition-all duration-300 text-left overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-700/50 group-hover:border-indigo-500/30 transition-colors">
                    <Icon size={18} className="text-slate-400 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <div>
                    <span className="block font-semibold text-sm text-slate-200 group-hover:text-white">{type}</span>
                    <span className="block text-xs text-slate-500 mt-0.5">{desc}</span>
                  </div>
                  <Plus size={16} className="absolute right-4 text-slate-600 opacity-0 group-hover:opacity-100 group-hover:text-indigo-400 transition-all transform translate-x-2 group-hover:translate-x-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto p-6 bg-slate-900/50 border-t border-slate-800/50">
            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white rounded-xl py-3 px-4 font-semibold shadow-lg shadow-indigo-500/25 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {isPublishing ? (
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
              ) : (
                <Save size={18} />
              )}
              {isPublishing ? "Publishing..." : "Publish Layout"}
            </button>
          </div>
        </aside>

        {/* Canvas */}
        <section className={`flex-1 overflow-y-auto p-8 lg:p-12 scroll-smooth transition-all duration-300 ${editingBlock ? 'pr-[520px] lg:pr-[540px]' : ''}`}>
          <div className="max-w-4xl mx-auto">
            {isLoadingInitial ? (
              <div className="h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-700/50 rounded-3xl bg-slate-800/10">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mb-4"></div>
                <h3 className="text-lg font-medium text-slate-300">Loading Layout...</h3>
              </div>
            ) : blocks.length === 0 ? (
              <div className="h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-700/50 rounded-3xl bg-slate-800/10">
                <div className="w-16 h-16 mb-4 rounded-full bg-slate-800 flex items-center justify-center">
                  <LayoutTemplate className="text-slate-500" size={24} />
                </div>
                <h3 className="text-xl font-medium text-slate-300 mb-2">Canvas is empty</h3>
                <p className="text-slate-500 text-sm max-w-sm text-center mb-6">
                  Select components from the sidebar to start building your portfolio layout.
                </p>
                <button
                  onClick={() => setBlocks(DEFAULT_BLOCKS)}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-indigo-400 font-medium rounded-xl border border-slate-700/50 transition-colors"
                >
                  Load Default Template
                </button>
              </div>
            ) : (
              <>
                {/* Full Website Miniature Preview */}
                {!editingBlock && blocks.length > 0 && (
                  <div className="mb-10 relative group animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center justify-between p-3 border border-slate-700/50 bg-[#0f172a]/80 rounded-t-2xl border-b-0 backdrop-blur-md">
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-md bg-indigo-500/20 text-indigo-400">
                          <LayoutTemplate size={16} />
                        </div>
                        <span className="font-semibold text-sm text-slate-200">Full Website Live Preview</span>
                      </div>
                      <span className="text-xs text-indigo-400 font-medium">Read-only view</span>
                    </div>
                    
                    <div className="border border-slate-700/50 rounded-b-2xl bg-[#0f172a] overflow-hidden h-[500px] relative shadow-2xl shadow-black/50">
                       <div 
                         className="absolute inset-0 overflow-y-auto overflow-x-hidden custom-scrollbar"
                         onClickCapture={(e) => {
                           e.preventDefault();
                           e.stopPropagation();
                         }}
                       >
                         {/* We use zoom to scale the content without breaking scroll height */}
                         <div style={{ zoom: 0.6 }}>
                            {navbarBlock && (
                              <NavbarBlock content={navbarBlock.content} allBlocks={blocks} isStaticPreview={true} />
                            )}
                            
                            {blocks.map((block, i) => (
                               <div key={block.id}>
                                 {renderLiveBlock(block, i)}
                               </div>
                            ))}
                         </div>
                       </div>
                    </div>
                  </div>
                )}

                {/* Navbar Static Preview */}
                {navbarBlock && (!editingBlock || editingBlockId === "navbar") && (
                  <div
                    className={`relative group rounded-2xl border ${editingBlockId === "navbar" ? 'border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.2)]' : 'border-slate-800/50 hover:border-slate-600/50'
                      } bg-[#1e293b]/50 backdrop-blur-sm transition-all duration-300 overflow-hidden mb-6`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between p-3 border-b border-slate-700/50 bg-[#0f172a]/80">
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-md bg-indigo-500/20 text-indigo-400">
                          <Navigation size={16} />
                        </div>
                        <span className="font-semibold text-sm text-slate-200">Global Navbar</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingBlockId("navbar")}
                          className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded transition-colors"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setNavbarBlock(null);
                            if (editingBlockId === "navbar") setEditingBlockId(null);
                          }}
                          className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Preview */}
                    <div className="border-t border-slate-700/50 overflow-hidden rounded-b-2xl bg-[#0f172a]">
                      <div 
                        className="w-full relative transition-colors cursor-pointer"
                        onClick={() => setEditingBlockId("navbar")}
                      >
                        <NavbarBlock 
                          content={navbarBlock.content} 
                          allBlocks={blocks} 
                          isPreview={true} 
                          onLayoutOrderChange={(newOrder) => {
                            setNavbarBlock({
                              ...navbarBlock,
                              content: { ...navbarBlock.content, layoutOrder: newOrder }
                            });
                          }}
                        />
                        {editingBlockId !== "navbar" && (
                          <div className="absolute inset-0 bg-slate-900/0 hover:bg-slate-900/30 transition-colors flex items-center justify-center opacity-0 hover:opacity-100 z-10">
                            <div className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold shadow-2xl backdrop-blur-md flex items-center gap-3 transform hover:scale-105 transition-transform">
                              <Edit3 size={20} /> Edit Navbar Content
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={blocks.map(b => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="flex flex-col gap-6 pb-32">
                      {editingBlock && editingBlockId !== "navbar" ? (
                        <div className="animate-in fade-in zoom-in-95 duration-300">
                          <SortableItem
                            id={editingBlock.id}
                            block={editingBlock}
                            index={blocks.findIndex(b => b.id === editingBlock.id)}
                            isEditing={true}
                            onRemove={() => removeBlock(editingBlock.id)}
                            onEdit={() => { }}
                          />
                        </div>
                      ) : !editingBlock ? (
                        blocks.map((block, index) => (
                          <SortableItem
                            key={block.id}
                            id={block.id}
                            block={block}
                            index={index}
                            onRemove={() => removeBlock(block.id)}
                            onEdit={() => setEditingBlockId(block.id)}
                          />
                        ))
                      ) : null}
                    </div>
                  </SortableContext>
                </DndContext>
              </>
            )}
          </div>
        </section>

        {/* SEO Right Sidebar */}
        {!editingBlock && (
          <aside className="w-80 glass-panel border-l border-slate-700/50 flex flex-col z-10 hidden xl:flex overflow-y-auto">
            <div className="p-6 border-b border-slate-800/50 bg-slate-900/50">
              <h2 className="text-sm font-bold text-slate-200">SEO Settings</h2>
              <p className="text-xs text-slate-500 mt-1">Configure your public portfolio metadata.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase">Meta Title</label>
                <input 
                  type="text" 
                  value={seoSettings.title}
                  onChange={(e) => setSeoSettings({ ...seoSettings, title: e.target.value })}
                  placeholder="DevKie CMS Portfolio"
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase">Meta Description</label>
                <textarea 
                  value={seoSettings.description}
                  onChange={(e) => setSeoSettings({ ...seoSettings, description: e.target.value })}
                  placeholder="A custom CMS portfolio built with Next.js and Firebase"
                  rows={4}
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm resize-none"
                />
              </div>
              <ImageUploadField
                label="Favicon (Icon)"
                value={seoSettings.faviconUrl}
                onChange={(url) => setSeoSettings({ ...seoSettings, faviconUrl: url })}
              />
            </div>
          </aside>
        )}

        {/* Editor Panel Slide-over */}
        {editingBlock && (
          <BlockEditor
            block={editingBlock}
            onClose={() => setEditingBlockId(null)}
            onUpdate={updateBlock}
          />
        )}

        {/* Custom Confirmation Modal */}
        {confirmAction && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-2xl shadow-black/50 max-w-md w-full animate-in zoom-in-95 duration-200 mx-4">
              <h3 className="text-xl font-bold text-white mb-3">Confirmation</h3>
              <p className="text-slate-300 mb-8">{confirmAction.message}</p>
              <div className="flex justify-end gap-3">
                <button 
                  onClick={() => setConfirmAction(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors font-medium"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmAction.onConfirm}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 font-medium shadow-lg shadow-indigo-500/25 transition-all active:scale-95"
                >
                  Proceed
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
