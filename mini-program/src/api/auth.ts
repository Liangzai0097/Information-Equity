import { apiService } from './request';
import { User, ApiResponse } from '../utils/types';

export const authAPI = {
  wechatLogin: (code: string) => 
    apiService.post<{ token: string; user: User }>('/api/auth/wechat-login', { code }),

  getProfile: () => 
    apiService.get<User>('/api/users/profile'),

  updateProfile: (userId: string, data: Partial<User>) => 
    apiService.put<User>(`/api/users/${userId}`, data),

  updateInterests: (interests: string[]) => 
    apiService.put<User>('/api/users/interests', { interests }),

  updateSkills: (skills: string[]) => 
    apiService.put<User>('/api/users/skills', { skills })
};
