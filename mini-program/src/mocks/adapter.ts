import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { mockUsers, mockUserProfile, currentUser } from '../../../shared/mocks/data/users';
import {
  mockSkills,
  mockSkillCategories,
  getSkillsByCategory,
  getSkillById,
} from '../../../shared/mocks/data/skills';
import {
  mockExperiences,
  mockComments,
  getExperienceById,
  getExperiencesByType,
  getCommentsByExperienceId,
} from '../../../shared/mocks/data/experiences';
import {
  mockCareerPaths,
  getCareerPathById,
  getCareerPathsByTag,
} from '../../../shared/mocks/data/careerPaths';

const mock = new MockAdapter(axios);

export const setupMockAdapter = () => {
  mock.onPost('/api/auth/register').reply(201, {
    success: true,
    message: '注册成功',
    data: {
      user: mockUsers[0],
      token: 'mock-jwt-token-' + Date.now(),
    },
  });

  mock.onPost('/api/auth/login').reply(200, {
    success: true,
    message: '登录成功',
    data: {
      user: mockUsers[0],
      token: 'mock-jwt-token-' + Date.now(),
    },
  });

  mock.onPost('/api/auth/logout').reply(200, {
    success: true,
    message: '登出成功',
  });

  mock.onGet('/api/auth/profile').reply(200, {
    success: true,
    data: mockUserProfile,
  });

  mock.onPut('/api/auth/profile').reply((config) => {
    const updates = JSON.parse(config.data);
    const updatedProfile = {
      ...mockUserProfile,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return [
      200,
      {
        success: true,
        message: '更新成功',
        data: updatedProfile,
      },
    ];
  });

  mock.onGet('/api/auth/current-user').reply(200, {
    success: true,
    data: currentUser,
  });

  mock.onGet(/\/api\/skills\?.*/).reply((config) => {
    const url = new URL(config.url || '', 'http://localhost');
    const categoryId = url.searchParams.get('categoryId');

    let skills = mockSkills;
    if (categoryId) {
      skills = getSkillsByCategory(categoryId);
    }

    return [
      200,
      {
        success: true,
        data: {
          skills,
          total: skills.length,
        },
      },
    ];
  });

  mock.onGet('/api/skills').reply(200, {
    success: true,
    data: {
      skills: mockSkills,
      total: mockSkills.length,
    },
  });

  mock.onGet('/api/skills/categories').reply(200, {
    success: true,
    data: mockSkillCategories,
  });

  mock.onGet(/\/api\/skills\/[^/]+$/).reply((config) => {
    const id = config.url?.split('/').pop();
    const skill = getSkillById(id || '');

    if (!skill) {
      return [
        404,
        {
          success: false,
          message: '技能不存在',
        },
      ];
    }

    return [
      200,
      {
        success: true,
        data: skill,
      },
    ];
  });

  mock.onGet(/\/api\/skills\/search\?.*/).reply((config) => {
    const url = new URL(config.url || '', 'http://localhost');
    const query = url.searchParams.get('q');

    if (!query) {
      return [
        200,
        {
          success: true,
          data: [],
        },
      ];
    }

    const results = mockSkills.filter(
      (skill) =>
        skill.name.toLowerCase().includes(query.toLowerCase()) ||
        skill.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
    );

    return [
      200,
      {
        success: true,
        data: results,
      },
    ];
  });

  mock.onGet(/\/api\/experiences\?.*/).reply((config) => {
    const url = new URL(config.url || '', 'http://localhost');
    const type = url.searchParams.get('type') as any;
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');

    let experiences = mockExperiences;
    if (type) {
      experiences = getExperiencesByType(type);
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedExperiences = experiences.slice(start, end);

    return [
      200,
      {
        success: true,
        data: {
          experiences: paginatedExperiences,
          total: experiences.length,
          page,
          limit,
          hasMore: end < experiences.length,
        },
      },
    ];
  });

  mock.onGet('/api/experiences').reply(200, {
    success: true,
    data: {
      experiences: mockExperiences,
      total: mockExperiences.length,
      page: 1,
      limit: 10,
      hasMore: false,
    },
  });

  mock.onGet(/\/api\/experiences\/[^/]+$/).reply((config) => {
    const id = config.url?.split('/').pop();
    const experience = getExperienceById(id || '');

    if (!experience) {
      return [
        404,
        {
          success: false,
          message: '经验分享不存在',
        },
      ];
    }

    return [
      200,
      {
        success: true,
        data: experience,
      },
    ];
  });

  mock.onPost('/api/experiences').reply((config) => {
    const body = JSON.parse(config.data);

    const newExperience = {
      id: 'exp-' + Date.now(),
      ...body,
      likes: 0,
      comments: 0,
      views: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return [
      201,
      {
        success: true,
        message: '创建成功',
        data: newExperience,
      },
    ];
  });

  mock.onPut(/\/api\/experiences\/[^/]+$/).reply((config) => {
    const id = config.url?.split('/').pop();
    const body = JSON.parse(config.data);

    const experience = getExperienceById(id || '');
    if (!experience) {
      return [
        404,
        {
          success: false,
          message: '经验分享不存在',
        },
      ];
    }

    const updatedExperience = {
      ...experience,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return [
      200,
      {
        success: true,
        message: '更新成功',
        data: updatedExperience,
      },
    ];
  });

  mock.onDelete(/\/api\/experiences\/[^/]+$/).reply(200, {
    success: true,
    message: '删除成功',
  });

  mock.onPost(/\/api\/experiences\/[^/]+\/like/).reply((config) => {
    const parts = config.url?.split('/');
    const id = parts?.[parts.length - 2];
    const experience = getExperienceById(id || '');

    if (!experience) {
      return [
        404,
        {
          success: false,
          message: '经验分享不存在',
        },
      ];
    }

    return [
      200,
      {
        success: true,
        message: '点赞成功',
        data: {
          likes: experience.likes + 1,
        },
      },
    ];
  });

  mock.onGet(/\/api\/experiences\/[^/]+\/comments/).reply((config) => {
    const parts = config.url?.split('/');
    const id = parts?.[parts.length - 2];
    const comments = getCommentsByExperienceId(id || '');

    return [
      200,
      {
        success: true,
        data: comments,
      },
    ];
  });

  mock.onPost(/\/api\/experiences\/[^/]+\/comments/).reply((config) => {
    const parts = config.url?.split('/');
    const id = parts?.[parts.length - 2];
    const body = JSON.parse(config.data);

    const newComment = {
      id: 'comment-' + Date.now(),
      experienceId: id,
      ...body,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    return [
      201,
      {
        success: true,
        message: '评论成功',
        data: newComment,
      },
    ];
  });

  mock.onGet(/\/api\/career-paths\?.*/).reply((config) => {
    const url = new URL(config.url || '', 'http://localhost');
    const tag = url.searchParams.get('tag');

    let paths = mockCareerPaths;
    if (tag) {
      paths = getCareerPathsByTag(tag);
    }

    return [
      200,
      {
        success: true,
        data: paths,
      },
    ];
  });

  mock.onGet('/api/career-paths').reply(200, {
    success: true,
    data: mockCareerPaths,
  });

  mock.onGet(/\/api\/career-paths\/[^/]+$/).reply((config) => {
    const id = config.url?.split('/').pop();
    const path = getCareerPathById(id || '');

    if (!path) {
      return [
        404,
        {
          success: false,
          message: '职业路径不存在',
        },
      ];
    }

    return [
      200,
      {
        success: true,
        data: path,
      },
    ];
  });

  mock.onGet(/\/api\/career-paths\/[^/]+\/stages/).reply((config) => {
    const parts = config.url?.split('/');
    const id = parts?.[parts.length - 2];
    const path = getCareerPathById(id || '');

    if (!path) {
      return [
        404,
        {
          success: false,
          message: '职业路径不存在',
        },
      ];
    }

    return [
      200,
      {
        success: true,
        data: path.stages,
      },
    ];
  });
};

export default mock;
