import { CMSBlock } from "@/types/blocks";
import { X, Upload, Loader2, Image as ImageIcon, Plus, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";
import { storage } from "@/lib/firebase/client";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

interface BlockEditorProps {
  block: CMSBlock;
  onClose: () => void;
  onUpdate: (updatedBlock: CMSBlock) => void;
}

export function BlockEditor({ block, onClose, onUpdate }: BlockEditorProps) {
  const handleChange = (key: string, value: string | string[]) => {
    onUpdate({
      ...block,
      content: {
        ...block.content,
        [key]: value
      }
    });
  };

  const renderFields = () => {
    switch (block.type) {
      case "Navbar":
        return (
          <>
            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Branding</h4>
              <ImageUploadField 
                label="Brand Logo" 
                value={block.content.brandLogo === undefined ? "" : block.content.brandLogo} 
                onChange={(v) => handleChange("brandLogo", v)} 
              />
              <InputField label="Brand Name (Empty to hide)" value={block.content.brandName ?? "DevKie."} onChange={(v) => handleChange("brandName", v)} />
            </div>

            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Call to Action (CTA)</h4>
              <InputField label="Primary CTA Text (Empty to hide)" value={block.content.ctaText ?? "Let's Talk"} onChange={(v) => handleChange("ctaText", v)} />
              <InputField label="Primary CTA Link" value={block.content.ctaLink ?? "#"} onChange={(v) => handleChange("ctaLink", v)} />
            </div>

            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Social Links</h4>
              <InputField label="GitHub URL" value={block.content.githubLink || ""} onChange={(v) => handleChange("githubLink", v)} />
              <InputField label="LinkedIn URL" value={block.content.linkedinLink || ""} onChange={(v) => handleChange("linkedinLink", v)} />
            </div>
          </>
        );
      case "Hero":
        return (
          <>
            <InputField label="Greeting" value={block.content.greeting || ""} onChange={(v) => handleChange("greeting", v)} />
            <InputField label="Name" value={block.content.name || ""} onChange={(v) => handleChange("name", v)} />
            <InputField label="Role" value={block.content.role || ""} onChange={(v) => handleChange("role", v)} />
            <SelectField 
              label="Role Text Color Style"
              value={block.content.roleTextColor || "gradient-indigo-blue"}
              onChange={(v) => handleChange("roleTextColor", v)}
              options={[
                { label: "Indigo to Blue Gradient", value: "gradient-indigo-blue" },
                { label: "Purple to Pink Gradient", value: "gradient-purple-pink" },
                { label: "Emerald to Cyan Gradient", value: "gradient-emerald-cyan" },
                { label: "Solid White", value: "solid-white" },
                { label: "Solid Indigo", value: "solid-indigo" }
              ]}
            />
            <TextAreaField label="Description" value={block.content.description || ""} onChange={(v) => handleChange("description", v)} />
            
            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Primary Button</h4>
              <InputField label="Text" value={block.content.primaryButtonText || ""} onChange={(v) => handleChange("primaryButtonText", v)} />
              <InputField label="Link (URL)" value={block.content.primaryButtonLink || ""} onChange={(v) => handleChange("primaryButtonLink", v)} />
            </div>

            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Secondary Button</h4>
              <InputField label="Text" value={block.content.secondaryButtonText || ""} onChange={(v) => handleChange("secondaryButtonText", v)} />
              <InputField label="Link (URL)" value={block.content.secondaryButtonLink || ""} onChange={(v) => handleChange("secondaryButtonLink", v)} />
            </div>
          </>
        );
      case "About":
        return (
          <>
            <InputField label="Title" value={block.content.title || ""} onChange={(v) => handleChange("title", v)} />
            <TextAreaField label="Text" value={block.content.text || ""} onChange={(v) => handleChange("text", v)} />
            <ImageUploadField 
              label="Profile Picture / Image" 
              value={block.content.imageUrl || ""} 
              onChange={(url) => handleChange("imageUrl", url)} 
            />
          </>
        );
      case "TechStack":
        return (
          <>
            <InputField label="Title" value={block.content.title || ""} onChange={(v) => handleChange("title", v)} />
            <TechStackEditor 
              selectedTechs={block.content.technologies || []} 
              onChange={(techs) => handleChange("technologies", techs)} 
            />
          </>
        );
      case "Projects":
        return (
          <>
            <InputField label="Section Title" value={block.content.title || ""} onChange={(v) => handleChange("title", v)} />
            <ProjectListEditor 
              projects={block.content.projects || []} 
              onChange={(projects) => handleChange("projects", projects)} 
            />
          </>
        );
      case "Contact":
        return (
          <>
            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Contact Section Text</h4>
              <InputField label="Title" value={block.content.title || ""} onChange={(v) => handleChange("title", v)} />
              <TextAreaField label="Description" value={block.content.description || ""} onChange={(v) => handleChange("description", v)} />
            </div>

            <div className="p-4 border border-slate-700/50 rounded-xl bg-slate-800/30 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Social Links</h4>
              <InputField label="Discord URL" value={block.content.socials?.discord || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, discord: v })} />
              <InputField label="Instagram URL" value={block.content.socials?.instagram || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, instagram: v })} />
              <InputField label="YouTube URL" value={block.content.socials?.youtube || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, youtube: v })} />
              <InputField label="TikTok URL" value={block.content.socials?.tiktok || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, tiktok: v })} />
              <InputField label="GitHub URL" value={block.content.socials?.github || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, github: v })} />
              <InputField label="LinkedIn URL" value={block.content.socials?.linkedin || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, linkedin: v })} />
              <InputField label="WhatsApp URL" value={block.content.socials?.whatsapp || ""} onChange={(v) => handleChange("socials", { ...block.content.socials, whatsapp: v })} />
            </div>
          </>
        );
      case "Blank":
        return (
          <>
            <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl mb-4">
              <p className="text-sm text-indigo-300">
                You can write raw HTML or standard text here. Tailwind CSS classes are supported!
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">Custom HTML Content</label>
              <textarea 
                value={block.content.htmlContent || ""}
                onChange={(e) => handleChange("htmlContent", e.target.value)}
                rows={12}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700/50 rounded-lg text-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-y"
                placeholder={`<div className="text-center p-8">\n  <h2 className="text-2xl font-bold">Hello World</h2>\n</div>`}
              />
            </div>
          </>
        );
      default:
        return <div className="text-slate-500 text-sm">No editor fields defined for this block type.</div>;
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[500px] bg-[#0f172a] border-l border-slate-700/50 shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
      <div className="flex items-center justify-between p-6 border-b border-slate-800/50 bg-slate-900/50">
        <div>
          <h3 className="text-lg font-bold text-slate-100">Edit {block.type}</h3>
          <p className="text-xs text-slate-500 font-mono mt-1">ID: {block.id.split('-')[0]}</p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {renderFields()}
      </div>

      <div className="p-6 border-t border-slate-800/50 bg-slate-900/50">
        <button 
          onClick={onClose}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}

// Helper UI Components
function InputField({ label, value, onChange, type = "text" }: { label: string, value: string, onChange: (v: string) => void, type?: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">{label}</label>
      <input 
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">{label}</label>
      <textarea 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm resize-y"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string, value: string, onChange: (v: string) => void, options: {label: string, value: string}[] }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">{label}</label>
      <div className="relative">
        <select 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm appearance-none cursor-pointer"
        >
          {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
    </div>
  );
}

export function ImageUploadField({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setProgress(0);
    const storageRef = ref(storage, `portfolio-images/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const prog = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setProgress(prog);
      },
      (error) => {
        console.error("Upload failed", error);
        setIsUploading(false);
        alert("Failed to upload image.");
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        onChange(downloadURL);
        setIsUploading(false);
      }
    );
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase">{label}</label>
      
      {value ? (
        <div className="relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-800 aspect-video flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Uploaded preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <button 
               onClick={() => onChange("")}
               className="px-4 py-2 bg-red-500/80 hover:bg-red-500 text-white text-sm font-medium rounded-lg"
             >
               Remove Image
             </button>
          </div>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-xl cursor-pointer bg-slate-800/30 hover:bg-slate-800/50 hover:border-indigo-500/50 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {isUploading ? (
              <>
                <Loader2 className="w-8 h-8 text-indigo-500 mb-3 animate-spin" />
                <p className="text-sm text-slate-400">Uploading {progress}%...</p>
              </>
            ) : (
              <>
                <Upload className="w-8 h-8 text-slate-500 mb-3" />
                <p className="text-sm text-slate-400"><span className="font-semibold text-indigo-400">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG or WEBP (Max. 5MB)</p>
              </>
            )}
          </div>
          <input 
            type="file" 
            className="hidden" 
            accept="image/*" 
            onChange={handleUpload}
            disabled={isUploading}
          />
        </label>
      )}

      {!value && (
        <div className="pt-3">
          <div className="relative mb-3">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-700/50"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#0f172a] px-2 text-xs text-slate-500 uppercase tracking-wider font-semibold">Or paste url</span>
            </div>
          </div>
          <div className="flex gap-2">
            <input 
              id="image-url-input"
              type="text" 
              placeholder="https://..."
              className="flex-1 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const val = e.currentTarget.value;
                  if (val) onChange(val);
                }
              }}
            />
            <button 
              type="button"
              onClick={(e) => {
                e.preventDefault();
                const el = e.currentTarget.previousElementSibling as HTMLInputElement;
                if (el && el.value) onChange(el.value);
              }}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const POPULAR_TECHS = [
  "React", "Next.js", "Vue", "Angular", "Svelte", 
  "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS",
  "Node.js", "Express.js", "Python", "Go", "Rust", "Java", "C++", "C#", "PHP", "Ruby",
  "PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase",
  "AWS", "GCP", "Docker", "Kubernetes", "Git", "Figma", "Framer Motion"
];

function TechStackEditor({ selectedTechs, onChange }: { selectedTechs: string[], onChange: (v: string[]) => void }) {
  const [customTech, setCustomTech] = useState("");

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

  const handleAdd = (tech: string) => {
    if (!selectedTechs.includes(tech)) {
      onChange([...selectedTechs, tech]);
    }
  };

  const handleRemove = (tech: string) => {
    onChange(selectedTechs.filter(t => t !== tech));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTech.trim() && !selectedTechs.includes(customTech.trim())) {
      onChange([...selectedTechs, customTech.trim()]);
      setCustomTech("");
    }
  };

  const availableTechs = POPULAR_TECHS.filter(t => !selectedTechs.includes(t));

  return (
    <div className="space-y-6 border-t border-slate-700/50 pt-6">
      {/* Selected Techs */}
      <div>
        <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-3">Your Stack</label>
        {selectedTechs.length === 0 ? (
          <p className="text-sm text-slate-500 italic mb-2">No technologies selected yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2 mb-2">
            {selectedTechs.map(tech => {
              const iconClass = getIconClass(tech);
              return (
                <div key={tech} className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-lg text-sm font-medium">
                  {iconClass && <i className={`${iconClass} text-base`} />}
                  {tech}
                  <button onClick={() => handleRemove(tech)} className="hover:text-white transition-colors p-0.5 rounded-md hover:bg-indigo-500/40 ml-1">
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Popular Presets */}
      <div>
        <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-3">Quick Add</label>
        <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-3 bg-slate-800/30 border border-slate-700/50 rounded-xl">
          {availableTechs.map(tech => {
            const iconClass = getIconClass(tech);
            return (
              <button 
                key={tech}
                onClick={() => handleAdd(tech)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:border-slate-500 rounded-lg text-sm transition-colors active:scale-95"
              >
                {iconClass ? <i className={`${iconClass} text-indigo-400`} /> : <span className="text-indigo-400 font-bold">+</span>}
                {tech}
              </button>
            );
          })}
          {availableTechs.length === 0 && <span className="text-sm text-slate-500 p-2">You've selected all popular presets!</span>}
        </div>
      </div>

      {/* Custom Add */}
      <div>
        <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">Add Custom Tech</label>
        <form onSubmit={handleAddCustom} className="flex gap-2">
          <input 
            type="text" 
            value={customTech}
            onChange={(e) => setCustomTech(e.target.value)}
            placeholder="e.g. Bun, Drizzle..."
            className="flex-1 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
          />
          <button type="submit" className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-colors">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}

function ProjectListEditor({ projects, onChange }: { projects: any[], onChange: (v: any[]) => void }) {
  const [githubUrl, setGithubUrl] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  
  const handleAddEmpty = () => {
    onChange([...projects, { title: "New Project", description: "", link: "", tags: [] }]);
  };
  
  const handleRemove = (index: number) => {
    const newProjects = [...projects];
    newProjects.splice(index, 1);
    onChange(newProjects);
  };
  
  const handleUpdate = (index: number, key: string, value: any) => {
    const newProjects = [...projects];
    newProjects[index] = { ...newProjects[index], [key]: value };
    onChange(newProjects);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newProjects = [...projects];
    const temp = newProjects[index];
    newProjects[index] = newProjects[index - 1];
    newProjects[index - 1] = temp;
    onChange(newProjects);
  };

  const handleMoveDown = (index: number) => {
    if (index === projects.length - 1) return;
    const newProjects = [...projects];
    const temp = newProjects[index];
    newProjects[index] = newProjects[index + 1];
    newProjects[index + 1] = temp;
    onChange(newProjects);
  };

  const handleGithubImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl) return;

    let repoPath = githubUrl;
    if (githubUrl.includes("github.com/")) {
      repoPath = githubUrl.split("github.com/")[1];
    }
    repoPath = repoPath.trim().replace(/\/$/, "");

    if (!repoPath.includes("/")) {
      alert("Invalid format. Please use 'username/repo' or full GitHub URL.");
      return;
    }

    setIsImporting(true);
    try {
      const repoRes = await fetch(`https://api.github.com/repos/${repoPath}`);
      if (!repoRes.ok) throw new Error("Repository not found or API rate limited.");
      const repoData = await repoRes.json();

      let tags: string[] = [];
      try {
        const langRes = await fetch(repoData.languages_url);
        if (langRes.ok) {
          const langData = await langRes.json();
          tags = Object.keys(langData).slice(0, 4); // Top 4 languages
        }
      } catch (e) {
        console.error("Failed to fetch languages");
      }

      const newProject = {
        title: repoData.name.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()),
        description: repoData.description || "",
        link: repoData.html_url,
        tags: tags
      };

      onChange([...projects, newProject]);
      setGithubUrl("");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="space-y-6 pt-4 border-t border-slate-700/50">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-slate-200">Projects</h4>
        <button 
          onClick={handleAddEmpty}
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
        >
          <Plus size={14} /> Add Manual
        </button>
      </div>

      {/* GitHub Import */}
      <div className="p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl">
        <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">Import from GitHub</label>
        <form onSubmit={handleGithubImport} className="flex gap-2">
          <input 
            type="text" 
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="username/repo or URL"
            className="flex-1 px-4 py-2 bg-slate-900 border border-slate-700/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
          />
          <button 
            type="submit" 
            disabled={isImporting || !githubUrl}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
          >
            {isImporting ? <Loader2 size={16} className="animate-spin" /> : "Import"}
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {projects.length === 0 ? (
          <p className="text-sm text-slate-500 italic text-center py-4">No projects added yet.</p>
        ) : (
          projects.map((proj, idx) => (
            <div key={idx} className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl relative group">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Project {idx + 1}</span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleMoveUp(idx)}
                    disabled={idx === 0}
                    className="p-1.5 bg-slate-700/50 text-slate-300 hover:bg-slate-600 disabled:opacity-30 disabled:hover:bg-slate-700/50 rounded-md transition-colors"
                  >
                    <ChevronUp size={14} />
                  </button>
                  <button 
                    onClick={() => handleMoveDown(idx)}
                    disabled={idx === projects.length - 1}
                    className="p-1.5 bg-slate-700/50 text-slate-300 hover:bg-slate-600 disabled:opacity-30 disabled:hover:bg-slate-700/50 rounded-md transition-colors"
                  >
                    <ChevronDown size={14} />
                  </button>
                  <button 
                    onClick={() => handleRemove(idx)}
                    className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-md transition-colors ml-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                <InputField 
                  label="Project Name" 
                  value={proj.title || ""} 
                  onChange={(v) => handleUpdate(idx, "title", v)} 
                />
                <InputField 
                  label="Project URL / Link" 
                  value={proj.link || ""} 
                  onChange={(v) => handleUpdate(idx, "link", v)} 
                />
                <TextAreaField 
                  label="Description" 
                  value={proj.description || ""} 
                  onChange={(v) => handleUpdate(idx, "description", v)} 
                />
                
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase mb-2">Tech Stack (comma separated)</label>
                  <input 
                    type="text" 
                    value={(proj.tags || []).join(", ")}
                    onChange={(e) => {
                      const tags = e.target.value.split(",").map(t => t.trim()).filter(Boolean);
                      handleUpdate(idx, "tags", tags);
                    }}
                    placeholder="React, Tailwind, Node.js"
                    className="w-full px-4 py-2 border border-slate-700/50 rounded-lg text-white bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


