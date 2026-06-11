import { CMSBlock } from "@/types/blocks";

interface BlankProps {
  content: {
    htmlContent?: string;
  };
}

export function BlankBlock({ content }: BlankProps) {
  if (!content.htmlContent) {
    return (
      <section className="py-24 px-6 border-2 border-dashed border-slate-700/50 rounded-2xl bg-slate-800/10 flex items-center justify-center text-slate-500 min-h-[200px]">
        Blank Custom Component (Edit to add HTML)
      </section>
    );
  }

  return (
    <section 
      className="py-12 px-6"
      dangerouslySetInnerHTML={{ __html: content.htmlContent }} 
    />
  );
}
