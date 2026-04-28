import { http, HttpResponse } from 'msw';
import { mockUsers, mockUserProfile, currentUser } from '../../../shared/mocks/data/users';

export const authHandlers = [
  http.post('/api/auth/register', async ({ request }) => {
    const body = await request.json();
    
    return HttpResponse.json({
      success: true,
      message: '注册成功',
      data: {
        user: mockUsers[0],
        token: 'mock-jwt-token-' + Date.now(),
      },
    }, { status: 201 });
  }),

  http.post('/api/auth/login', async ({ request }) => {
    const body = await request.json();
    
    return HttpResponse.json({
      success: true,
      message: '登录成功',
      data: {
        user: mockUsers[0],
        token: 'mock-jwt-token-' + Date.now(),
      },
    });
  }),

  http.post('/api/auth/logout', () => {
    return HttpResponse.json({
      success: true,
      message: '登出成功',
    });
  }),

  http.get('/api/auth/profile', () => {
    return HttpResponse.json({
      success: true,
      data: mockUserProfile,
    });
  }),

  http.put('/api/auth/profile', async ({ request }) => {
    const updates = await request.json();
    
    const updatedProfile = {
      ...mockUserProfile,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json({
      success: true,
      message: '更新成功',
      data: updatedProfile,
    });
  }),

  http.get('/api/auth/current-user', () => {
    return HttpResponse.json({
      success: true,
      data: currentUser,
    });
  }),
];
