export interface PersonalData {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  objective: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ResumeData {
  id: string;
  personalData: PersonalData;
  education: Education[];
  experience: Experience[];
  skills: string[];
  languages: string[];
  courses: string[];
  createdAt: string;
}

export type User = {
  id: number;
  email: string;
  name: string;
  photoUrl?: string;
};

export type AppView = 'home' | 'form' | 'preview' | 'history' | 'payment' | 'login' | 'register' | 'plans' | 'profile';