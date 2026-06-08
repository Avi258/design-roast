export type DesignType =
  | "website"
  | "mobile-app"
  | "poster"
  | "branding"
  | "social-media"
  | "presentation"
  | "packaging"
  | "other";

export type RoastMode = "mentor" | "creative-director" | "roast";

export interface AnalysisRequest {
  designType: DesignType;
  roastMode: RoastMode;
  imageDataUrl: string;
}

export interface CategoryScore {
  name: string;
  score: number;
  observation: string;
  recommendation: string;
}

export interface Strength {
  title: string;
  description: string;
}

export interface Issue {
  title: string;
  problem: string;
  whyItMatters: string;
  impact: string;
  fix: string;
}

export interface DesignPrincipleAudit {
  principle: string;
  score: number;
  observation: string;
  recommendation: string;
}

export interface RoastResult {
  id: string;
  overallScore: number;
  designType: DesignType;
  roastMode: RoastMode;
  summary: string;
  bestCompliment: string;
  bestRoast: string;
  categoryScores: CategoryScore[];
  strengths: Strength[];
  issues: Issue[];
  principlesAudit: DesignPrincipleAudit[];
  createdAt: string;
}

export interface UploadState {
  file: File | null;
  preview: string | null;
  designType: DesignType;
  roastMode: RoastMode;
  error: string | null;
}

export const DESIGN_TYPES: { value: DesignType; label: string }[] = [
  { value: "website", label: "Website" },
  { value: "mobile-app", label: "Mobile App" },
  { value: "poster", label: "Poster" },
  { value: "branding", label: "Branding" },
  { value: "social-media", label: "Social Media" },
  { value: "presentation", label: "Presentation" },
  { value: "packaging", label: "Packaging" },
  { value: "other", label: "Other" },
];

export const ROAST_MODES: {
  value: RoastMode;
  label: string;
  description: string;
}[] = [
  {
    value: "mentor",
    label: "Mentor",
    description: "Supportive & constructive",
  },
  {
    value: "creative-director",
    label: "Creative Director",
    description: "Direct & high standards",
  },
  {
    value: "roast",
    label: "Roast Mode",
    description: "Witty & shareable",
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  visualHierarchy: "Visual Hierarchy",
  typography: "Typography",
  color: "Color",
  layout: "Layout",
  accessibility: "Accessibility",
  consistency: "Consistency",
  usability: "Usability",
  brandExpression: "Brand Expression",
};
