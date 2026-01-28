
export interface Education {
  examination: string;
  university: string;
  institute: string;
  year: string;
  score: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  category: string;
  items: string[];
}
