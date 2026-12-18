export interface Project {
  id: string;
  index: string;
  title: string;
  description: string;
  href: string;
  tags: string;
  role: string;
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
  { id: "orgspace", x: 150, y: 150 },
  { id: "sos", x: 330, y: 150 },
  { id: "attendance", x: 110, y: 300 },
  { id: "docker-dashboard", x: 370, y: 300 },
  { id: "security-command-center", x: 240, y: 420 },
] as const;

export const FEATURED_PROJECT_IDS = [
  "orgspace", "sos", "attendance", "docker-dashboard", "security-command-center", "csmju2030",
] as const;

export const LINKS: [string, string][] = [
  ["orgspace", "sos"],
  ["orgspace", "attendance"],
  ["sos", "docker-dashboard"],
  ["sos", "security-command-center"],
  ["attendance", "docker-dashboard"],
  ["attendance", "security-command-center"],
  ["docker-dashboard", "security-command-center"],
];
