import { DEFAULT_BLOCKS } from "@/lib/defaultLayout";
import { HeroBlock } from "@/components/blocks/HeroBlock";
import { AboutBlock } from "@/components/blocks/AboutBlock";
import { TechStackBlock } from "@/components/blocks/TechStackBlock";
import { ProjectsBlock } from "@/components/blocks/ProjectsBlock";
import { ContactBlock } from "@/components/blocks/ContactBlock";
import { NavbarBlock } from "@/components/blocks/NavbarBlock";
import { BlankBlock } from "@/components/blocks/BlankBlock";
import { CMSBlock } from "@/types/blocks";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";

export const revalidate = 0; // Force dynamic fetching so it updates immediately when published

export default async function PublicPortfolio() {
  let blocks = DEFAULT_BLOCKS;
  let navbarBlock = null;

  try {
    const snapshot = await getDoc(doc(db, "layouts", "main"));
    if (snapshot.exists()) {
      const data = snapshot.data();
      if (data?.blocks?.length > 0) {
        blocks = data.blocks as CMSBlock[];
      }
      if (data?.navbarBlock) {
        navbarBlock = data.navbarBlock as CMSBlock;
      }
    }
  } catch (error) {
    console.error("Failed to fetch layout from Firestore:", error);
    // Fallback to DEFAULT_BLOCKS if there is an error
  }

  return (
    <main className="bg-[#0f172a] min-h-screen text-slate-200 pt-16 overflow-x-hidden">
      {navbarBlock && <NavbarBlock content={navbarBlock.content} allBlocks={blocks} />}
      <div className="max-w-screen-xl mx-auto">
        {blocks.map((block, index) => {
          switch (block.type) {
            case "Hero":
              return <HeroBlock key={block.id} content={block.content} />;
            case "About":
              return <AboutBlock key={block.id} content={block.content} index={index} />;
            case "TechStack":
              return <TechStackBlock key={block.id} content={block.content} index={index} />;
            case "Projects":
              return <ProjectsBlock key={block.id} content={block.content} index={index} />;
            case "Contact":
              return <ContactBlock key={block.id} content={block.content} index={index} />;
            case "Blank":
              return <BlankBlock key={block.id} content={block.content} />;
            default:
              return null;
          }
        })}
      </div>
    </main>
  );
}
