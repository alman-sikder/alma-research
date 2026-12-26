export interface FlowchartNode {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  checklist: string[];
  paperExample: string;
  dos: string[];
  donts: string[];
}

export interface TimelineMilestone {
  phase: string;
  title: string;
  deliverable: string;
}

export interface MethodologyConfig {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  bestFor: string;
  sampleTools: string[];
  flowchart: FlowchartNode[];
  timelines: {
    "4w": TimelineMilestone[];
    "8w": TimelineMilestone[];
    "12w": TimelineMilestone[];
  };
  aiPrompts: {
    label: string;
    prompt: string;
  }[];
  budgetNotes: {
    low: string;
    mid: string;
    high: string;
  };
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  badge: string;
  methodology: string;
  summary: string;
  impact: string;
  problem?: string;
  solution?: string;
  visualType?: "solar-still" | "cern-detector" | "luffa-bio";
}

export interface StudentProject {
  id: string;
  title: string;
  category: string;
  outcomeBadge: string;
  isSampleCase: boolean;
  budget: string;
  duration: string;
  summary: string;
  problem?: string;
  solution?: string;
  visualType?: "flood-node" | "lidar-bot" | "printer-3d" | "water-kit";
  tools: string[];
}

export interface SpecialistField {
  id: string;
  name: string;
  type: "core" | "network";
  topics: string[];
  description: string;
}

export interface SiteContent {
  announcement: {
    active: boolean;
    text: string;
    ctaLabel: string;
  };
  mentor: {
    name: string;
    title: string;
    whatsappNumber: string;
    heroHeadline: string;
    heroSubheadline: string;
    philosophy: string;
    credentials: {
      label: string;
      detail: string;
    }[];
  };
  methodologies: MethodologyConfig[];
  publications: Publication[];
  studentProjects: StudentProject[];
  specialistNetwork: SpecialistField[];
}
