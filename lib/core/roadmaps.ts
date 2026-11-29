import roadmapsJson from "./roadmaps.json";
import type { RoadmapData } from "./types";

const ROADMAPS = roadmapsJson as Record<string, RoadmapData>;

export function getRoadmap(skillName: string): RoadmapData | null {
  return ROADMAPS[skillName] ?? null;
}

export function getAllRoadmapSkills(): string[] {
  return Object.keys(ROADMAPS);
}
