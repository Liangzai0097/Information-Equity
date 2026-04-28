export interface User {
  id: string;
  studentId: string;
  email: string;
  school: string;
  major: string;
  grade: number;
  interests: string[];
  skills: string[];
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  authorId: string;
  author?: {
    id: string;
    name: string;
    school: string;
    avatar?: string;
  };
  type: 'internship' | 'job' | 'interview' | 'study';
  company: string;
  position: string;
  content: string;
  tags: string[];
  verificationStatus: 'pending' | 'approved' | 'rejected';
  likesCount: number;
  commentsCount: number;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  id: string;
  category: string;
  title: string;
  description: string;
  importance: number;
  difficulty: number;
  prerequisites: string[];
  resources: Resource[];
  relatedSkills: string[];
  createdAt: string;
}

export interface Resource {
  id: string;
  type: 'course' | 'book' | 'article' | 'video' | 'project';
  title: string;
  url: string;
  description?: string;
  duration?: string;
  difficulty?: number;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  timeline: CareerStage[];
  targetIndustry: string;
  targetPosition: string;
  createdBy?: string;
  createdAt: string;
}

export interface CareerStage {
  stage: string;
  time: string;
  goals: string[];
  resources: string[];
  milestones: string[];
}

export interface Comment {
  id: string;
  experienceId: string;
  authorId: string;
  author?: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  likesCount: number;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  total: number;
  page: number;
  limit: number;
  data: T[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  studentId: string;
  email: string;
  password: string;
  school: string;
  major: string;
  grade: number;
  interests?: string[];
}

export interface ExperienceFilter {
  type?: Experience['type'];
  company?: string;
  tag?: string;
  page?: number;
  limit?: number;
}

export interface SkillFilter {
  category?: string;
  difficulty?: number;
  search?: string;
}
