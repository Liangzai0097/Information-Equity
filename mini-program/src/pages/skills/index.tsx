import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import SkillCard from '../../components/skills/SkillCard';
import './index.scss';

const mockSkills = [
  {
    id: '1',
    category: '编程技能',
    title: 'Python编程',
    description: '掌握Python基础语法和常用库，包括数据处理、Web开发等领域',
    importance: 9,
    difficulty: 3,
    resources: [
      { type: 'course' as const, title: 'Python入门教程', url: '#' },
      { type: 'book' as const, title: 'Python编程从入门到实践', url: '#' },
    ],
  },
  {
    id: '2',
    category: '编程技能',
    title: 'JavaScript编程',
    description: '前端开发核心语言，掌握ES6+语法和常用框架',
    importance: 9,
    difficulty: 3,
    resources: [
      { type: 'course' as const, title: 'JavaScript高级教程', url: '#' },
      { type: 'article' as const, title: 'ES6完全指南', url: '#' },
    ],
  },
  {
    id: '3',
    category: '编程技能',
    title: 'Java开发',
    description: '企业级开发首选语言，掌握Spring框架和微服务架构',
    importance: 8,
    difficulty: 4,
    resources: [
      { type: 'course' as const, title: 'Java核心编程', url: '#' },
      { type: 'book' as const, title: 'Effective Java', url: '#' },
    ],
  },
  {
    id: '4',
    category: '数据分析',
    title: '数据可视化',
    description: '使用Python和JavaScript进行数据可视化，掌握主流图表库',
    importance: 7,
    difficulty: 3,
    resources: [
      { type: 'video' as const, title: '数据可视化实战', url: '#' },
      { type: 'article' as const, title: 'Matplotlib教程', url: '#' },
    ],
  },
  {
    id: '5',
    category: '数据分析',
    title: 'SQL数据库',
    description: '关系型数据库基础，SQL查询优化和数据库设计',
    importance: 8,
    difficulty: 2,
    resources: [
      { type: 'course' as const, title: 'SQL必知必会', url: '#' },
      { type: 'book' as const, title: '高性能MySQL', url: '#' },
    ],
  },
  {
    id: '6',
    category: '产品设计',
    title: 'UI设计基础',
    description: '掌握设计原则、配色理论和排版技巧，熟悉主流设计工具',
    importance: 6,
    difficulty: 3,
    resources: [
      { type: 'video' as const, title: 'UI设计入门', url: '#' },
      { type: 'course' as const, title: 'Figma实战', url: '#' },
    ],
  },
  {
    id: '7',
    category: '产品设计',
    title: '用户体验设计',
    description: '用户研究方法、交互设计原则和可用性测试',
    importance: 7,
    difficulty: 4,
    resources: [
      { type: 'book' as const, title: '设计心理学', url: '#' },
      { type: 'article' as const, title: 'UX设计指南', url: '#' },
    ],
  },
  {
    id: '8',
    category: '项目管理',
    title: '敏捷开发',
    description: 'Scrum和Kanban方法论，项目迭代和团队协作',
    importance: 6,
    difficulty: 2,
    resources: [
      { type: 'course' as const, title: '敏捷项目管理', url: '#' },
      { type: 'book' as const, title: 'Scrum实战', url: '#' },
    ],
  },
  {
    id: '9',
    category: '项目管理',
    title: '需求分析',
    description: '需求收集、分析和文档编写，掌握需求管理工具',
    importance: 7,
    difficulty: 3,
    resources: [
      { type: 'article' as const, title: '需求分析方法论', url: '#' },
      { type: 'course' as const, title: '产品需求文档编写', url: '#' },
    ],
  },
  {
    id: '10',
    category: '软技能',
    title: '沟通表达',
    description: '职场沟通技巧、演讲能力和技术文档写作',
    importance: 8,
    difficulty: 2,
    resources: [
      { type: 'book' as const, title: '非暴力沟通', url: '#' },
      { type: 'video' as const, title: '技术演讲技巧', url: '#' },
    ],
  },
  {
    id: '11',
    category: '软技能',
    title: '团队协作',
    description: '跨团队协作、冲突解决和团队建设',
    importance: 7,
    difficulty: 2,
    resources: [
      { type: 'course' as const, title: '团队协作与领导力', url: '#' },
      { type: 'article' as const, title: '高效团队协作指南', url: '#' },
    ],
  },
  {
    id: '12',
    category: '编程技能',
    title: 'Git版本控制',
    description: '代码版本管理、分支策略和团队协作流程',
    importance: 8,
    difficulty: 2,
    resources: [
      { type: 'course' as const, title: 'Git与GitHub实战', url: '#' },
      { type: 'article' as const, title: 'Git工作流程最佳实践', url: '#' },
    ],
  },
];

const categories = [
  { id: 'all', name: '全部' },
  { id: '编程技能', name: '编程技能' },
  { id: '产品设计', name: '产品设计' },
  { id: '数据分析', name: '数据分析' },
  { id: '项目管理', name: '项目管理' },
  { id: '软技能', name: '软技能' },
];

export default function SkillsIndex() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredSkills =
    activeCategory === 'all'
      ? mockSkills
      : mockSkills.filter((skill) => skill.category === activeCategory);

  const handleSkillClick = (skillId: string) => {
    Taro.navigateTo({
      url: `/pages/skills/detail?id=${skillId}`,
    });
  };

  return (
    <View className="skills-page">
      <View className="search-section">
        <View className="search-bar">
          <View className="search-icon">🔍</View>
          <View className="search-input" onClick={() => setSearchKeyword(searchKeyword)}>
            搜索技能...
          </View>
        </View>
      </View>

      <View className="filter-section">
        <View className="category-tabs">
          {categories.map((category) => (
            <View
              key={category.id}
              className={`category-tab ${activeCategory === category.id ? 'category-tab--active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </View>
          ))}
        </View>
      </View>

      <View className="skills-section">
        <View className="section-header">
          <View className="section-title">技能列表</View>
          <View className="section-count">{filteredSkills.length} 个技能</View>
        </View>

        <View className="skills-grid">
          {filteredSkills.map((skill) => (
            <View key={skill.id} className="skill-card-wrapper">
              <SkillCard skill={skill} onClick={() => handleSkillClick(skill.id)} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
