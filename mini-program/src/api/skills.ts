import { apiService } from './request';
import { Skill, ApiResponse } from '../utils/types';

export const skillsAPI = {
  getCategories: () => 
    apiService.get<{ id: string; name: string; count: number }[]>('/api/skills/categories'),

  getByCategory: (categoryId: string) => 
    apiService.get<Skill[]>(`/api/skills/category/${categoryId}`),

  getDetail: (skillId: string) => 
    apiService.get<Skill>(`/api/skills/${skillId}`),

  search: (query: string) => 
    apiService.get<Skill[]>('/api/skills/search', { q: query }),

  getRecommended: () => 
    apiService.get<Skill[]>('/api/skills/recommended'),

  getTrending: () => 
    apiService.get<Skill[]>('/api/skills/trending')
};
