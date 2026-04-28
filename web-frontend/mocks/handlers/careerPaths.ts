import { http, HttpResponse } from 'msw';
import { mockCareerPaths, getCareerPathById, getCareerPathsByTag } from '../../../shared/mocks/data/careerPaths';

export const careerPathHandlers = [
  http.get('/api/career-paths', ({ request }) => {
    const url = new URL(request.url);
    const tag = url.searchParams.get('tag');
    
    let paths = mockCareerPaths;
    if (tag) {
      paths = getCareerPathsByTag(tag);
    }

    return HttpResponse.json({
      success: true,
      data: paths,
    });
  }),

  http.get('/api/career-paths/:id', ({ params }) => {
    const { id } = params;
    const path = getCareerPathById(id as string);

    if (!path) {
      return HttpResponse.json({
        success: false,
        message: '职业路径不存在',
      }, { status: 404 });
    }

    return HttpResponse.json({
      success: true,
      data: path,
    });
  }),

  http.get('/api/career-paths/:id/stages', ({ params }) => {
    const { id } = params;
    const path = getCareerPathById(id as string);

    if (!path) {
      return HttpResponse.json({
        success: false,
        message: '职业路径不存在',
      }, { status: 404 });
    }

    return HttpResponse.json({
      success: true,
      data: path.stages,
    });
  }),
];
