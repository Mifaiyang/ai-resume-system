export interface ContactInfo {
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface Education {
  school: string;
  degree: string;
  major?: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[]; // List of achievements/responsibilities
}

export interface Project {
  name: string;
  role: string;
  startDate?: string;
  endDate?: string;
  description: string[];
  link?: string;
}

export interface ResumeData {
  name: string;
  title: string; // e.g., "Frontend Developer"
  summary: string;
  contact: ContactInfo;
  education: Education[];
  experience: WorkExperience[];
  projects?: Project[];
  skills: string[]; // List of skills
}
