/**
 * Participant interface representing a trainee in the system
 */
export interface Participant {
  id: string;
  name: string;
  whatsapp: string;
  whatsapp_country: string; // Country code for WhatsApp validation
  email: string;
  linkedin: string;
  github_id: string;
  python_skill: number; // 1-10 scale
  angular_skill: number; // 1-10 scale
  javascript_skill: number; // 1-10 scale
  html_skill: number; // 1-10 scale
  css_skill: number; // 1-10 scale
  java_skill: number; // 1-10 scale
  outcome: string;
  created_at: Date;
  updated_at: Date;
}

/**
 * DTO for creating a new participant (without id, created_at, updated_at)
 */
export interface CreateParticipantDto {
  name: string;
  whatsapp: string;
  whatsapp_country: string; // Country code for WhatsApp validation
  email: string;
  linkedin: string;
  github_id: string;
  python_skill: number;
  angular_skill: number;
  javascript_skill: number;
  html_skill: number;
  css_skill: number;
  java_skill: number;
  outcome: string;
}

/**
 * DTO for updating a participant (all fields optional except id)
 */
export interface UpdateParticipantDto {
  name?: string;
  whatsapp?: string;
  whatsapp_country?: string; // Country code for WhatsApp validation
  email?: string;
  linkedin?: string;
  github_id?: string;
  python_skill?: number;
  angular_skill?: number;
  javascript_skill?: number;
  html_skill?: number;
  css_skill?: number;
  java_skill?: number;
  outcome?: string;
}

/**
 * Skill levels enumeration for validation
 */
export enum SkillLevel {
  MIN = 1,
  MAX = 10
}

/**
 * Skill distribution categories for dashboard charts
 */
export interface SkillDistribution {
  low: number; // 1-3
  medium: number; // 4-6
  high: number; // 7-10
}

/**
 * Dashboard statistics interface
 */
export interface DashboardStats {
  totalParticipants: number;
  avgPythonSkill: number;
  avgAngularSkill: number;
  avgJavascriptSkill: number;
  avgHtmlSkill: number;
  avgCssSkill: number;
  avgJavaSkill: number;
  skillDistributions: {
    [key: string]: SkillDistribution;
  };
}
