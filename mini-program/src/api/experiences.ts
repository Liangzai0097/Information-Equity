import { apiService } from './request';
import { Experience, PaginatedResponse, ApiResponse } from '../utils/types';

export const experiencesAPI = {
  getList: (params: { page?: number; limit?: number; type?: string; tag?: string }) => 
    apiService.get<PaginatedResponse<Experience>>('/api/experiences', params),

  getDetail: (experienceId: string) => 
    apiService.get<Experience>(`/api/experiences/${experienceId}`),

  create: (data: Partial<Experience>) => 
    apiService.post<Experience>('/api/experiences', data),

  update: (experienceId: string, data: Partial<Experience>) => 
    apiService.put<Experience>(`/api/experiences/${experienceId}`, data),

  delete: (experienceId: string) => 
    apiService.delete<void>(`/api/experiences/${experienceId}`),

  like: (experienceId: string) => 
    apiService.post<Experience>(`/api/experiences/${experienceId}/like`),

  unlike: (experienceId: string) => 
    apiService.delete<Experience>(`/api/experiences/${experienceId}/like`),

  search: (query: string) => 
    apiService.get<PaginatedResponse<Experience>>('/api/experiences/search', { q: query }),

  getByUser: (userId: string) => 
    apiService.get<Experience[]>(`/api/experiences/user/${userId}`),

  getTrending: () => 
    apiService.get<Experience[]>('/api/experiences/trending')
};
