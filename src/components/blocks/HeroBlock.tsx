"use client";

interface HeroProps {
  content: {
    greeting?: string;
    name?: string;
    role?: string;
    roleTextColor?: string;
    description?: string;
    primaryButtonText?: string;
    primaryButtonLink?: string;
    secondaryButtonText?: string;
    secondaryButtonLink?: string;
  };
}

export function HeroBlock({ content }: HeroProps) {
  const getRoleColorClass = (colorStyle?: string) => {
    switch (colorStyle) {
      case "gradient-purple-pink": return "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500";
      case "gradient-emerald-cyan": return "text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500";
      case "solid-white": return "text-white";
      case "solid-indigo": return "text-indigo-400";
      case "gradient-indigo-blue":
      default:
        return "text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500";
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 py-24">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-600/20 blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen pointer-events-none" />
      
      <div className="max-w-4xl mx-auto z-10 text-center md:text-left flex flex-col md:items-start items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          {content.greeting || "Welcome"}
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-100 mb-4">
          {content.name || "John Doe"}.<br />
          <span className={getRoleColorClass(content.roleTextColor)}>
            {content.role || "Developer"}
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed text-center md:text-left">
          {content.description || "Building digital products."}
        </p>
        
        <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
          <a href={content.primaryButtonLink || "#"} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all active:scale-95 inline-block">
            {content.primaryButtonText || "Get Started"}
          </a>
          <a href={content.secondaryButtonLink || "#"} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-slate-300 font-semibold transition-all active:scale-95 inline-block">
            {content.secondaryButtonText || "Learn More"}
          </a>
        </div>
      </div>
    </section>
  );
}
