export type ModuleId = 'profile' | 'projects' | 'tech-stack' | 'about' | 'assistant';

export type ProjectFilter = 'all' | 'ai' | 'product' | 'web' | 'creative';

export type SkillLevel =
  | 'Production'
  | 'Core foundation'
  | 'Project experience'
  | 'Theory' | 'Working knowledge'
  | 'In progress'
  | 'Learning';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillDomain {
  id: string;
  code: string;
  name: string;
  skills: SkillItem[];
  concepts: string[];
  evidence: [string, string][];
}

export interface KnowledgeTrack {
  name: string;
  items: string[];
}

export interface ProjectRecord {
  id: string;
  title: string;
  category: string;
  filterKey: Exclude<ProjectFilter, 'all'>;
  status?: string;
  description: string;
  contribution: string;
  technologies: string[];
  coverImage: string;
  gallery: string[];
  highlights: [string, string][];
  links: {
    live?: string;
    source?: string;
    sourceComingSoon?: boolean;
  };
  showHannibalCallout?: boolean;
}

export interface ExperienceItem {
  kicker: string;
  role: string;
  summary?: string;
  bullets?: string[];
  wide?: boolean;
}

export interface SocialChannel {
  id: 'github' | 'linkedin' | 'behance' | 'pinterest' | 'telegram' | 'email' | 'phone';
  label: string;
  kind: 'social' | 'direct';
  value: string;
  href: string;
}

export interface InterestArea {
  title: string;
  descriptor: string;
}

export interface ProfileData {
  fullName: string;
  firstName: string;
  lastName: string;
  handle: string;
  title: string;
  motto: string;
  specialization: string;
  introduction: string;
  education: string;
  portraitUrl: string;
  cvUrl: string;
  focusAreas: string[];
  interests: InterestArea[];
  experience: ExperienceItem[];
  channels: SocialChannel[];
}

export interface AssistantAction {
  label: string;
  moduleId: ModuleId;
  projectId?: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  actions?: AssistantAction[];
  streaming?: boolean;
}
