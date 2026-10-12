/**
 * Authoritative Projects Data Architecture.
 * Strictly adheres to verified projects and real URLs.
 * Designed for real visual previews: Live Website -> Real Screenshot -> Preview Asset.
 * No fabricated UI screenshots, statistics, or fake video assets.
 */

export type PreviewType = 'image' | 'video' | 'browser' | 'mobile' | 'gallery' | 'interactive';

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  url: string;
  domain: string;
  platform: string;
  previewType: PreviewType;
  previewImage?: string;
  previewVideo?: string;
  details?: {
    overview: string;
    focus: string;
  };
  technologies?: string[];
  role?: string;
  featured?: boolean;
}

export const VERIFIED_PROJECTS: Project[] = [
  {
    id: 'phynies-kitchen',
    number: '01',
    title: "Phynie's Kitchen",
    category: 'Culinary Menu & Ordering Web App',
    shortDescription:
      'A clean, mobile-optimized web app featuring curated menu exploration, dish presentations, and a direct customer ordering flow.',
    url: 'https://phynieskitchen.netlify.app/',
    domain: 'phynieskitchen.netlify.app',
    platform: 'Netlify',
    previewType: 'browser',
    details: {
      overview:
        'Built for a culinary service to replace static menus with an interactive, responsive ordering flow that works reliably on any mobile device.',
      focus: 'Interactive UI, Mobile-First Layout, Responsive Architecture',
    },
    featured: true,
  },
  {
    id: 'art-gallery',
    number: '02',
    title: 'Art Gallery / Art Luxe',
    category: 'Digital Art Exhibition & Gallery Viewer',
    shortDescription:
      'An editorial virtual exhibition space designed for tactile browsing, smooth transitions, and high-resolution visual art presentation.',
    url: 'https://artgalleryviewer.lovable.app',
    domain: 'artgalleryviewer.lovable.app',
    platform: 'Lovable',
    previewType: 'browser',
    details: {
      overview:
        'A digital exhibition interface that puts visual art front and center with quiet spatial framing, generous margins, and distraction-free viewing.',
      focus: 'Editorial Spatial Layout, Visual Presentation, Fluid Navigation',
    },
    featured: true,
  },
  {
    id: 'vision-context-ai',
    number: '03',
    title: 'VisionContext AI',
    category: 'Computer Vision & Image Analysis Tool',
    shortDescription:
      'An experimental computer vision interface exploring automated image feature detection, object labeling, and structured findings.',
    url: 'https://vision-detective-engine.lovable.app',
    domain: 'vision-detective-engine.lovable.app',
    platform: 'Lovable',
    previewType: 'browser',
    details: {
      overview:
        'An interactive analysis tool that runs vision model detection workflows and presents identified image attributes in structured, readable cards.',
      focus: 'Visual Detection Workflows, Intelligent UI, Contextual Analysis',
    },
    featured: true,
  },
  {
    id: 'eden-bible',
    number: '04',
    title: 'Eden Bible',
    category: 'Distraction-Free Scripture Reading App',
    shortDescription:
      'A calm, reader-centric web application with meticulous typographic pacing, quick passage navigation, and comfortable dark mode reading.',
    url: 'https://eden-bible.lovable.app',
    domain: 'eden-bible.lovable.app',
    platform: 'Lovable',
    previewType: 'browser',
    details: {
      overview:
        'Constructed around editorial typography and serene reading principles to provide a focused, distraction-free study environment.',
      focus: 'Typography-First Layout, Distraction-Free Reading, Fast Navigation',
    },
    featured: true,
  },
];
