"use client";

interface ProjectsProps {
  content: {
    title?: string;
    projects?: { title: string; description: string; tags: string[]; link?: string }[];
  };
  index?: number;
}

export function ProjectsBlock({ content, index }: ProjectsProps) {
  const projects = content.projects || [];
  const sectionNum = index !== undefined ? String(index).padStart(2, '0') : '03';

  return (
    <section id="projects" className="py-24 px-6 relative z-10 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12 flex items-center gap-4">
          <span className="text-indigo-500 font-mono text-xl">{sectionNum}.</span> 
          {content.title || "Featured Projects"}
          <div className="h-px bg-slate-800 flex-1 ml-4" />
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="group relative glass-card p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full">
               {project.link ? (
                 <a href={project.link} target="_blank" rel="noopener noreferrer" className="absolute top-0 right-0 p-6 opacity-50 hover:opacity-100 text-slate-400 hover:text-indigo-400 transition-colors z-20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                 </a>
               ) : (
                 <div className="absolute top-0 right-0 p-6 opacity-50 group-hover:opacity-100 transition-colors pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                 </div>
               )}
               <h3 className="text-2xl font-bold text-slate-200 mb-4 group-hover:text-indigo-400 transition-colors z-10 relative">
                 {project.link ? (
                   <a href={project.link} target="_blank" rel="noopener noreferrer" className="before:absolute before:inset-0 before:-m-8">
                     {project.title}
                   </a>
                 ) : (
                   project.title
                 )}
               </h3>
               <p className="text-slate-400 mb-8 line-clamp-3">{project.description}</p>
               <div className="flex flex-wrap gap-3 mt-auto relative z-10">
                 {(project.tags || []).map((tag: string) => (
                   <span key={tag} className="text-xs font-mono text-indigo-400">{tag}</span>
                 ))}
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
