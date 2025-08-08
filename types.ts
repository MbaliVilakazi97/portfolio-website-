export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl: string;
}

export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
}

export interface Skill {
  name:string;
  icon: React.ReactNode;
}

export interface Certification {
  name: string;
  issuer: string;
  icon: React.ReactNode;
  url?: string;
}