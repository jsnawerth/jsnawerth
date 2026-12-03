export const expertiseDisciplines = [
  { id: "frontend", projects: ["ritmo-academy", "il-glicine", "buzzoni", "ecommerce"] },
  { id: "backend", projects: ["ritmo-academy"] },
  { id: "creative", projects: ["ritmo-academy", "il-glicine"] },
  { id: "deployment", projects: ["ritmo-academy", "il-glicine", "buzzoni"] },
  { id: "problemSolving", projects: [] },
] as const;

export type ExpertiseId = (typeof expertiseDisciplines)[number]["id"];

export type ExpertiseCopy = {
  title: string;
  description: string;
  technologies: string[];
};
