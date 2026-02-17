
export interface Skill {
  name: string;
  icon: string;
  category: 'technical' | 'business' | 'tools';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  metrics: string[];
}

export interface Education {
  institution: string;
  degree: string;
  gpa: string;
  details: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
