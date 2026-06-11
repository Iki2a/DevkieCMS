export type BlockType = 'Hero' | 'About' | 'TechStack' | 'Projects' | 'Contact' | 'Navbar' | 'Blank';

export interface CMSBlock {
  id: string; // Unique identifier (e.g., UUID)
  type: BlockType;
  content: Record<string, any>; // Flexible payload based on the block type
  settings?: Record<string, any>; // Optional styling/config (e.g., { theme: 'dark' })
}

export interface PageLayout {
  blocks: CMSBlock[];
}
