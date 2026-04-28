import { http, HttpResponse } from 'msw';
import { mockExperiences, mockComments, getExperienceById, getExperiencesByType, getCommentsByExperienceId } from '../../../shared/mocks/data/experiences';

export const experienceHandlers = [
  http.get('/api/experiences', ({ request }) => {
    const url = new URL(request.url);
    const type = url.searchParams.get('type') as '面试经历' | '实习经历' | '项目经验' | '职场感悟' | '学习心得' | null;
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    
    let experiences = mockExperiences;
    if (type) {
      experiences = getExperiencesByType(type);
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedExperiences = experiences.slice(start, end);

    return HttpResponse.json({
      success: true,
      data: {
        experiences: paginatedExperiences,
        total: experiences.length,
        page,
        limit,
        hasMore: end < experiences.length,
      },
    });
  }),

  http.get('/api/experiences/:id', ({ params }) => {
    const { id } = params;
    const experience = getExperienceById(id as string);

    if (!experience) {
      return HttpResponse.json({
        success: false,
        message: '经验分享不存在',
      }, { status: 404 });
    }

    return HttpResponse.json({
      success: true,
      data: experience,
    });
  }),

  http.post('/api/experiences', async ({ request }) => {
    const body = await request.json();
    
    const newExperience = {
      id: 'exp-' + Date.now(),
      ...body,
      likes: 0,
      comments: 0,
      views: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json({
      success: true,
      message: '创建成功',
      data: newExperience,
    }, { status: 201 });
  }),

  http.put('/api/experiences/:id', async ({ params, request }) => {
    const { id } = params;
    const body = await request.json();
    
    const experience = getExperienceById(id as string);
    if (!experience) {
      return HttpResponse.json({
        success: false,
        message: '经验分享不存在',
      }, { status: 404 });
    }

    const updatedExperience = {
      ...experience,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json({
      success: true,
      message: '更新成功',
      data: updatedExperience,
    });
  }),

  http.delete('/api/experiences/:id', ({ params }) => {
    const { id } = params;
    
    return HttpResponse.json({
      success: true,
      message: '删除成功',
    });
  }),

  http.post('/api/experiences/:id/like', ({ params }) => {
    const { id } = params;
    const experience = getExperienceById(id as string);

    if (!experience) {
      return HttpResponse.json({
        success: false,
        message: '经验分享不存在',
      }, { status: 404 });
    }

    return HttpResponse.json({
      success: true,
      message: '点赞成功',
      data: {
        likes: experience.likes + 1,
      },
    });
  }),

  http.get('/api/experiences/:id/comments', ({ params, request }) => {
    const { id } = params;
    const comments = getCommentsByExperienceId(id as string);

    return HttpResponse.json({
      success: true,
      data: comments,
    });
  }),

  http.post('/api/experiences/:id/comments', async ({ params, request }) => {
    const { id } = params;
    const body = await request.json();
    
    const newComment = {
      id: 'comment-' + Date.now(),
      experienceId: id,
      ...body,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    return HttpResponse.json({
      success: true,
      message: '评论成功',
      data: newComment,
    }, { status: 201 });
  }),
];
