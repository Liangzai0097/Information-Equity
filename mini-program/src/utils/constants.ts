export const API_BASE_URL = 'https://api.infoequity.com';

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PROFILE: 'user_profile',
  LAST_VISITED: 'last_visited'
};

export const SKILL_CATEGORIES = [
  { id: 'programming', name: '编程技能', icon: 'code' },
  { id: 'product', name: '产品设计', icon: 'product' },
  { id: 'data', name: '数据分析', icon: 'chart' },
  { id: 'management', name: '项目管理', icon: 'manage' },
  { id: 'design', name: 'UI/UX设计', icon: 'design' },
  { id: 'soft', name: '软技能', icon: 'soft' }
] as const;

export const EXPERIENCE_TYPES = {
  internship: '实习经历',
  job: '工作经历',
  interview: '面试经验',
  study: '学习经验'
} as const;

export const GRADE_LABELS = {
  1: '大一',
  2: '大二',
  3: '大三',
  4: '大四'
} as const;

export const COLORS = {
  primary: '#00d4aa',
  secondary: '#1a1a2e',
  accent: '#ff6b6b',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  text: {
    primary: '#1a1a2e',
    secondary: '#7a7a8c',
    light: '#b8b8c8'
  },
  background: {
    primary: '#ffffff',
    secondary: '#f8f9fa',
    dark: '#1a1a2e'
  }
} as const;

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500
} as const;
