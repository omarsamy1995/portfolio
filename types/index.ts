export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
}

export interface PersonalInfo {
  firstname: string;
  lastname: string;
  fullName: string;
  role: string;
  summary: string;
  about: string;
  location: string;
  cvUrl: string;
  avatarUrl: string;
  socials: SocialLinks;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  highlights?: string[];
  skills?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  sourceCode?: string;
  liveDemo?: string;
  imageUrl: string;
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  url?: string;
  credentialId?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
