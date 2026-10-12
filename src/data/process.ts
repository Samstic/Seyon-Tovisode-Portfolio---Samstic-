/**
 * Conceptual framework for understanding the relationship between
 * creativity, design, engineering, and artificial intelligence.
 * 
 * NOTE: These are conceptual stages for interface structure and do not
 * represent claims about documented personal working methods.
 * Reusable data structure allowing future workflow expansion.
 */

export interface ProcessStage {
  id: string;
  stepNumber: string;
  title: string;
  progressionLabel: string;
  tagline: string;
  description: string;
  operationalFocus: string;
  deliverables: string[];
  aiRelationship: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'idea',
    stepNumber: '01',
    title: 'IDEA',
    progressionLabel: 'INTENT',
    tagline: 'Problem & Direction',
    description: 'Clarifying the actual problem and deciding what deserves to be built.',
    operationalFocus:
      'Understanding real user needs, defining project scope clearly, and questioning assumptions before touching any tools.',
    deliverables: [
      'Clear problem definition',
      'Scope boundaries & core hypotheses',
      'Realistic feasibility check',
    ],
    aiRelationship:
      'Human curiosity and direct judgment setting the baseline intent.',
  },
  {
    id: 'think',
    stepNumber: '02',
    title: 'THINK',
    progressionLabel: 'STRUCTURE',
    tagline: 'Flows & Architecture',
    description: 'Mapping user journeys, edge cases, and architectural trade-offs.',
    operationalFocus:
      'Designing navigation trees, evaluating database shapes, and planning component structure so the codebase stays maintainable.',
    deliverables: [
      'User flow mapping',
      'Data model and state architecture',
      'Component hierarchy draft',
    ],
    aiRelationship:
      'Strategic reasoning balancing user clarity against technical complexity.',
  },
  {
    id: 'design',
    stepNumber: '03',
    title: 'DESIGN',
    progressionLabel: 'INTERFACE',
    tagline: 'Typography & Layout',
    description: 'Shaping visual hierarchy, typographic rhythm, and tactile feedback.',
    operationalFocus:
      'Crafting restrained dark palettes, generous spacing, high-contrast typography, and purposeful interactive feedback.',
    deliverables: [
      'Refined dark-mode interface system',
      'Responsive spatial scales & typographic hierarchy',
      'Interactive states (hover, focus, active)',
    ],
    aiRelationship:
      'Taste and editorial judgment keeping the interface calm and human.',
  },
  {
    id: 'engineer',
    stepNumber: '04',
    title: 'ENGINEER',
    progressionLabel: 'CODE',
    tagline: 'Frontend & Backend',
    description: 'Translating design and structure into clean, resilient software.',
    operationalFocus:
      'Writing type-safe TypeScript, structuring modular components, and building dependable backend logic with fast render cycles.',
    deliverables: [
      'Clean TypeScript component architecture',
      'Predictable data fetching & local state',
      'Lightweight bundle footprint',
    ],
    aiRelationship:
      'Engineering discipline translating design concepts into reliable code.',
  },
  {
    id: 'integrate',
    stepNumber: '05',
    title: 'INTEGRATE',
    progressionLabel: 'SYSTEMS',
    tagline: 'APIs & Models',
    description: 'Connecting external services, databases, and AI models where they add real value.',
    operationalFocus:
      'Integrating third-party APIs, database connectors, and model endpoints cleanly with proper error boundaries and fallbacks.',
    deliverables: [
      'Direct API and service integration',
      'Sensible error handling & fallback states',
      'Secure credential and data hygiene',
    ],
    aiRelationship:
      'AI treated as a capable utility in the toolkit, never a replacement for thinking.',
  },
  {
    id: 'refine',
    stepNumber: '06',
    title: 'REFINE',
    progressionLabel: 'POLISH',
    tagline: 'Testing & Craft',
    description: 'Testing on real devices, fixing small quirks, and polishing interaction feel.',
    operationalFocus:
      'Checking keyboard accessibility, measuring render times, fixing mobile viewports, and smoothing transition curves.',
    deliverables: [
      'Cross-device responsive verification',
      'Accessible keyboard & screen reader states',
      'Tuned micro-interactions and smooth scroll',
    ],
    aiRelationship:
      'Careful human review ensuring the finished work feels deliberate and durable.',
  },
];

export const METHODOLOGY_SYNTHESIS = {
  equation: 'INTENT + DESIGN + ENGINEERING + REFINEMENT',
  caption:
    'A deliberate craft process: human intent sets the direction, engineering delivers the stability, and meticulous refinement makes the product feel alive.',
};
