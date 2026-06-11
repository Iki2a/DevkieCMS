"use client";

interface TechStackProps {
  content: {
    title?: string;
    technologies?: string[];
  };
  index?: number;
}

export function TechStackBlock({ content, index }: TechStackProps) {
  const techs = content.technologies || ["React", "JavaScript", "CSS"];
  const sectionNum = index !== undefined ? String(index).padStart(2, '0') : '02';

  const getIconClass = (tech: string) => {
    const map: Record<string, string> = {
      "React": "devicon-react-original",
      "Next.js": "devicon-nextjs-plain",
      "Vue": "devicon-vuejs-plain",
      "Angular": "devicon-angularjs-plain",
      "Svelte": "devicon-svelte-plain",
      "TypeScript": "devicon-typescript-plain",
      "JavaScript": "devicon-javascript-plain",
      "HTML5": "devicon-html5-plain",
      "CSS3": "devicon-css3-plain",
      "Tailwind CSS": "devicon-tailwindcss-original",
      "Node.js": "devicon-nodejs-plain",
      "Python": "devicon-python-plain",
      "Go": "devicon-go-original-wordmark",
      "Rust": "devicon-rust-plain",
      "Java": "devicon-java-plain",
      "C++": "devicon-cplusplus-plain",
      "C#": "devicon-csharp-plain",
      "PHP": "devicon-php-plain",
      "Ruby": "devicon-ruby-plain",
      "PostgreSQL": "devicon-postgresql-plain",
      "MySQL": "devicon-mysql-plain",
      "MongoDB": "devicon-mongodb-plain",
      "Redis": "devicon-redis-plain",
      "Firebase": "devicon-firebase-plain",
      "Supabase": "devicon-supabase-plain",
      "Express.js": "devicon-express-original",
      "AWS": "devicon-amazonwebservices-original",
      "GCP": "devicon-googlecloud-plain",
      "Docker": "devicon-docker-plain",
      "Kubernetes": "devicon-kubernetes-plain",
      "Git": "devicon-git-plain",
      "Figma": "devicon-figma-plain",
      "Framer Motion": "devicon-framer-original"
    };
    return map[tech] || null;
  };

  return (
    <section id="techstack" className="py-24 px-6 relative z-10 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12 flex items-center gap-4">
          <span className="text-indigo-500 font-mono text-xl">{sectionNum}.</span> 
          {content.title || "My Tech Stack"}
          <div className="h-px bg-slate-800 flex-1 ml-4" />
        </h2>
        
        <div className="flex flex-wrap gap-4">
          {techs.map((tech, index) => {
            const iconClass = getIconClass(tech);
            return (
              <div 
                key={index}
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-slate-300 font-medium hover:bg-indigo-500/10 hover:border-indigo-500/30 hover:text-indigo-400 transition-all cursor-default shadow-sm group"
              >
                {iconClass && <i className={`${iconClass} text-xl group-hover:scale-110 transition-transform`} />}
                {tech}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
