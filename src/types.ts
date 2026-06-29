export type ActiveTab = 'inicio' | 'work' | 'skills' | 'projects' | 'about';

export interface Project {
  id: string;
  title: string;
  category: string;
  categoryTag: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  icon?: string;
  featured?: boolean;
  year?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
}
