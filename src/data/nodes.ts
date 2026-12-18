export interface Project {
  id: string;
  index: string;
  title: string;
  description: string;
  href: string;
  tags: string;
  role: string;
  hasArchitecture?: boolean;
  previewLabel?: string;
}

export interface SkillNode {
  id: string;
  x: number;
  y: number;
  label: string;
  desc: string;
  tags: string;
  href: string;
}

// Coordinates use the 480 × 480 hero viewBox.
export const NODE_POSITIONS = [
  { id: "phantom-trace", x: 150, y: 150 },
  { id: "ai-security-agent", x: 330, y: 150 },
  { id: "attendance", x: 110, y: 300 },
  { id: "rolesense-ai", x: 370, y: 300 },
  { id: "ghostwriter", x: 240, y: 420 },
] as const;

export const FEATURED_PROJECT_IDS = [
  "phantom-trace", "ai-security-agent", "attendance",
] as const;

export const SHOWCASE_PROJECT_IDS = [
  ...FEATURED_PROJECT_IDS,
  "rolesense-ai", "ghostwriter", "orgspace", "sos", "docker-dashboard",
  "csmju2030", "security-command-center",
] as const;

export const LINKS: [string, string][] = [
  ["phantom-trace", "ai-security-agent"],
  ["phantom-trace", "attendance"],
  ["ai-security-agent", "rolesense-ai"],
  ["ai-security-agent", "ghostwriter"],
  ["attendance", "rolesense-ai"],
  ["attendance", "ghostwriter"],
  ["rolesense-ai", "ghostwriter"],
];
