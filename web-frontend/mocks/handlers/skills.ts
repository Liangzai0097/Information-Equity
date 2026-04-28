import { http, HttpResponse } from 'msw';
import { mockSkills, mockSkillCategories, getSkillsByCategory, getSkillById } from '../../../shared/mocks/data/skills';

export const skillHandlers = [
  http.get('/api/skills', ({ request }) => {
    const url = new URL(request.url);
    const categoryId = url.searchParams.get('categoryId');
    
    let skills = mockSkills;
    if (categoryId) {
      skills = getSkillsByCategory(categoryId);
    }

    return HttpResponse.json({
      success: true,
      data: {
        skills,
        total: skills.length,
      },
    });
  }),

  http.get('/api/skills/categories', () => {
    return HttpResponse.json({
      success: true,
      data: mockSkillCategories,
    });
  }),

  http.get('/api/skills/:id', ({ params }) => {
    const { id } = params;
    const skill = getSkillById(id as string);

    if (!skill) {
      return HttpResponse.json({
        success: false,
        message: '技能不存在',
      }, { status: 404 });
    }

    return HttpResponse.json({
      success: true,
      data: skill,
    });
  }),

  http.get('/api/skills/search', ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get('q');
    
    if (!query) {
      return HttpResponse.json({
        success: true,
        data: [],
      });
    }

    const results = mockSkills.filter(skill => 
      skill.name.toLowerCase().includes(query.toLowerCase()) ||
      skill.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );

    return HttpResponse.json({
      success: true,
      data: results,
    });
  }),
];
