export type SkillCategory = "technical" | "soft";
export type SkillImportance = "required" | "nice_to_have";
export type SkillLevel = 0 | 1 | 2 | 3 | 4;
export type RequiredSkillLevel = 1 | 2 | 3 | 4;

export interface CanonicalSkill {
  name: string;
  category: SkillCategory;
  has_roadmap: boolean;
  tip?: string;
}

export interface ExtractedSkill {
  name: string;
  category: SkillCategory;
  importance: SkillImportance;
  minLevel: RequiredSkillLevel;
}

export interface ExtractionResult {
  jobTitle: string;
  skills: ExtractedSkill[];
}

export interface SkillMatchItem {
  name: string;
  category: SkillCategory;
  importance: SkillImportance;
  minLevel: RequiredSkillLevel;
  userLevel: SkillLevel;
  ratio: number;
  hasRoadmap: boolean;
}

export interface MatchResult {
  score: number;
  matched: SkillMatchItem[];
  gaps: SkillMatchItem[];
}

export interface CvExtractedSkill {
  name: string;
  level: RequiredSkillLevel;
}

export interface RoadmapResource {
  label: string;
  url: string;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  resources: RoadmapResource[];
}

export interface RoadmapData {
  title: string;
  summary: string;
  steps: RoadmapStep[];
}

export type ApiErrorCode =
  | "INVALID_INPUT"
  | "UNAUTHORIZED"
  | "NO_SKILLS_FOUND"
  | "RATE_LIMITED"
  | "LLM_ERROR"
  | "INTERNAL_ERROR";

export interface ApiErrorResponse {
  error: {
    code: ApiErrorCode;
    message: string;
  };
}

export interface AnalysisRecord {
  id: string;
  user_id: string;
  job_title: string;
  job_text: string;
  score: number;
  explanation: string | null;
  created_at: string;
}

export interface AnalysisSkillRecord {
  id: string;
  analysis_id: string;
  skill_name: string;
  category: SkillCategory;
  importance: SkillImportance;
  min_level: RequiredSkillLevel;
  user_level: SkillLevel;
}
