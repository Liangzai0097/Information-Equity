export interface User {
  _id: string;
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

export interface Skill {
  _id: string;
  category: string;
  title: string;
  description: string;
  importance: number;
  difficulty: number;
  prerequisites: string[];
  resources: Resource[];
  relatedSkills: string[];
}

export interface Resource {
  type: 'course' | 'book' | 'article' | 'video';
  title: string;
  url: string;
  description?: string;
}

export interface Experience {
  _id: string;
  authorId: string;
  author: {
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
  isLiked?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  total: number;
  page: number;
  limit: number;
  data: T[];
}

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface UserState extends AuthState {
  profile: User | null;
}

export interface SkillsState {
  categories: { id: string; name: string; count: number }[];
  skills: Skill[];
  selectedSkill: Skill | null;
  loading: boolean;
  error: string | null;
}

export interface ExperiencesState {
  experiences: Experience[];
  selectedExperience: Experience | null;
  filters: {
    type?: string;
    company?: string;
    tag?: string;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  loading: boolean;
  error: string | null;
}
