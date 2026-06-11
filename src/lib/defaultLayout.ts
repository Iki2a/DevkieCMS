import { CMSBlock } from "@/types/blocks";

export const DEFAULT_BLOCKS: CMSBlock[] = [
  {
    id: "block-hero-1",
    type: "Hero",
    content: {
      greeting: "Hello, I'm",
      name: "DevKie",
      role: "Full-Stack Developer & Designer",
      description: "I build exceptional and accessible digital experiences for the web, focusing on clean code and premium aesthetics.",
      primaryButtonText: "View My Work",
      secondaryButtonText: "Contact Me"
    }
  },
  {
    id: "block-about-1",
    type: "About",
    content: {
      title: "About Me",
      text: "I am a passionate software engineer with a strong background in web technologies. Over the years, I've had the privilege of working on diverse projects, from small business websites to complex enterprise applications. My goal is always to deliver scalable, performant, and visually stunning solutions."
    }
  },
  {
    id: "block-tech-1",
    type: "TechStack",
    content: {
      title: "My Tech Stack",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Firebase", "PostgreSQL", "Figma"]
    }
  },
  {
    id: "block-projects-1",
    type: "Projects",
    content: {
      title: "Featured Projects",
      projects: [
        {
          title: "DevKie CMS",
          description: "A drag-and-drop portfolio builder built with Next.js and Firebase.",
          tags: ["Next.js", "Tailwind", "dnd-kit"]
        },
        {
          title: "E-Commerce Platform",
          description: "A high-performance modern storefront with seamless checkout.",
          tags: ["React", "Stripe", "Supabase"]
        }
      ]
    }
  },
  {
    id: "block-contact-1",
    type: "Contact",
    content: {
      title: "Let's work together",
      description: "Have a project in mind or just want to say hi? Drop me a message below.",
      submitText: "Send Message",
      emailAddress: "hello@example.com",
      socials: {
        discord: "#",
        instagram: "#",
        youtube: "#",
        tiktok: "#",
        github: "#",
        linkedin: "#",
        whatsapp: "#"
      }
    }
  }
];
