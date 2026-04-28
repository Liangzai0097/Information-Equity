// Shared domain types for both mini-program and web app

export interface User {
  id: string;
  studentId: string;
  email: string;
  school: string;
  major: string;
  grade: number; // 1-4
  interests: string[];
  skills: string[];
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  id: string;
  category: string;
  title: string;
  description: string;
  importance: number; // 1-10
  difficulty: number; // 1-10
  prerequisites?: string[];
  resources: Resource[];
  relatedSkills?: string[];
}

export interface Resource {
  type: 'course' | 'book' | 'article' | 'video';
  title: string;
  url: string;
  description?: string;
}

export interface Experience {
  id: string;
  authorId: string;
  author?: {
    name: string;
    school: string;
    avatar?: string;
  };
  type: 'internship' | 'job' | 'interview' | 'study';
  company: string;
  position: string;
  content: string;
  tags: string[];
  images?: string[];
  verificationStatus: 'pending' | 'approved' | 'rejected';
  likesCount: number;
  commentsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  experienceId: string;
  authorId: string;
  author?: {
    name: string;
    avatar?: string;
  };
  content: string;
  likesCount: number;
  createdAt: Date;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  targetIndustry: string;
  targetPosition: string;
  timeline: CareerStage[];
  createdBy?: string;
}

export interface CareerStage {
  stage: string; // e.g., "大一", "大二", "大三", "大四"
  time: string; // e.g., "第1-2学期"
  goals: string[];
  resources?: string[];
  milestones: string[];
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  total: number;
  page: number;
  limit: number;
  data: T[];
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  studentId: string;
  email: string;
  password: string;
  school: string;
  major: string;
  grade: number;
  interests?: string[];
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Filter types
export interface SkillFilters {
  category?: string;
  difficulty?: number;
  importance?: number;
  search?: string;
}

export interface ExperienceFilters {
  type?: string;
  company?: string;
  tag?: string;
  search?: string;
}
