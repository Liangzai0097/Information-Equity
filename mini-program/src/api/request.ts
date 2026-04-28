import Taro from '@tarojs/taro';
import { STORAGE_KEYS, API_BASE_URL } from '../utils/constants';
import { ApiResponse } from '../utils/types';

class ApiService {
  private baseURL: string;
  
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async getToken(): Promise<string | null> {
    try {
      const res = await Taro.getStorage({ key: STORAGE_KEYS.AUTH_TOKEN });
      return res.data;
    } catch {
      return null;
    }
  }

  private async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    data?: any,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponse<T>> {
    const token = await this.getToken();
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...customHeaders
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await Taro.request({
        url: `${this.baseURL}${url}`,
        method,
        data,
        header: headers,
        timeout: 10000
      });

      if (response.statusCode >= 200 && response.statusCode < 300) {
        return response.data as ApiResponse<T>;
      }

      if (response.statusCode === 401) {
        await Taro.removeStorage({ key: STORAGE_KEYS.AUTH_TOKEN });
        await Taro.removeStorage({ key: STORAGE_KEYS.USER_PROFILE });
        Taro.reLaunch({ url: '/pages/index/index' });
        throw new Error('登录已过期，请重新登录');
      }

      throw new Error(response.data.message || '请求失败');
    } catch (error: any) {
      if (error.errMsg?.includes('timeout')) {
        throw new Error('网络请求超时，请检查网络连接');
      }
      if (error.errMsg?.includes('fail')) {
        throw new Error('网络连接失败，请检查网络设置');
      }
      throw error;
    }
  }

  async get<T>(url: string, params?: any): Promise<ApiResponse<T>> {
    const queryString = params
      ? '?' + Object.keys(params)
          .map(key => `${key}=${encodeURIComponent(params[key])}`)
          .join('&')
      : '';
    return this.request<T>('GET', `${url}${queryString}`);
  }

  async post<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>('POST', url, data);
  }

  async put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', url, data);
  }

  async delete<T>(url: string): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', url);
  }
}

export const apiService = new ApiService();
