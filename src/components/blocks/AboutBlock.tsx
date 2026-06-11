"use client";

interface AboutProps {
  content: {
    title?: string;
    text?: string;
    imageUrl?: string;
  };
  index?: number;
}

export function AboutBlock({ content, index }: AboutProps) {
  const sectionNum = index !== undefined ? String(index).padStart(2, '0') : '01';

  return (
    <section id="about" className="py-24 px-6 relative z-10 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-8 flex items-center gap-4">
          <span className="text-indigo-500 font-mono text-xl">{sectionNum}.</span> 
          {content.title || "About Me"}
          <div className="h-px bg-slate-800 flex-1 ml-4" />
        </h2>
        
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-3 text-lg text-slate-400 leading-relaxed space-y-6">
            <p>{content.text || "I am a developer..."}</p>
          </div>
          <div className="md:col-span-2 relative group">
            <div className="absolute inset-0 bg-indigo-500 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            <div className="relative aspect-square rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden group-hover:border-indigo-500/50 transition-colors">
               {content.imageUrl ? (
                 <img 
                   src={content.imageUrl} 
                   alt="Profile" 
                   className="w-full h-full object-cover" 
                 />
               ) : (
                 <>
                   <div className="absolute inset-0 bg-indigo-500/10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-300" />
                   <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-2">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                     <span className="text-sm font-medium">No Image Uploaded</span>
                   </div>
                 </>
               )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
