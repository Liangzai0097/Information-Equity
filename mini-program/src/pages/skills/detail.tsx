import { View } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { useState, useEffect } from 'react';
import DifficultyStars from '../../components/skills/DifficultyStars';
import ResourceItem from '../../components/skills/ResourceItem';
import './detail.scss';

interface Resource {
  type: 'course' | 'book' | 'article' | 'video';
  title: string;
  url: string;
}

interface Skill {
  id: string;
  category: string;
  title: string;
  description: string;
  importance: number;
  difficulty: number;
  prerequisites: string[];
  resources: Resource[];
  relatedSkills: string[];
}

const mockSkills: Skill[] = [
  {
    id: '1',
    category: '编程技能',
    title: 'Python编程',
    description:
      '掌握Python基础语法和常用库，包括数据处理、Web开发等领域。Python是一种高级编程语言，以其简洁易读的语法而闻名，广泛应用于数据分析、人工智能、Web开发、自动化脚本等多个领域。',
    importance: 9,
    difficulty: 3,
    prerequisites: ['编程基础', '计算机基础'],
    resources: [
      { type: 'course', title: 'Python入门教程', url: '#' },
      { type: 'book', title: 'Python编程从入门到实践', url: '#' },
      { type: 'video', title: 'Python零基础教程', url: '#' },
    ],
    relatedSkills: ['数据分析', 'Web开发'],
  },
  {
    id: '2',
    category: '编程技能',
    title: 'JavaScript编程',
    description:
      '前端开发核心语言，掌握ES6+语法和常用框架。JavaScript是Web开发的基础，也是目前最流行的编程语言之一。',
    importance: 9,
    difficulty: 3,
    prerequisites: ['HTML/CSS基础', '编程基础'],
    resources: [
      { type: 'course', title: 'JavaScript高级教程', url: '#' },
      { type: 'article', title: 'ES6完全指南', url: '#' },
      { type: 'book', title: 'JavaScript高级程序设计', url: '#' },
    ],
    relatedSkills: ['React', 'Node.js', 'TypeScript'],
  },
  {
    id: '3',
    category: '编程技能',
    title: 'Java开发',
    description:
      '企业级开发首选语言，掌握Spring框架和微服务架构。Java具有跨平台、面向对象、安全性高等特点。',
    importance: 8,
    difficulty: 4,
    prerequisites: ['面向对象编程', '数据结构'],
    resources: [
      { type: 'course', title: 'Java核心编程', url: '#' },
      { type: 'book', title: 'Effective Java', url: '#' },
    ],
    relatedSkills: ['Spring Boot', '微服务架构'],
  },
  {
    id: '4',
    category: '数据分析',
    title: '数据可视化',
    description: '使用Python和JavaScript进行数据可视化，掌握主流图表库和可视化设计原则。',
    importance: 7,
    difficulty: 3,
    prerequisites: ['Python基础', '统计学基础'],
    resources: [
      { type: 'video', title: '数据可视化实战', url: '#' },
      { type: 'article', title: 'Matplotlib教程', url: '#' },
      { type: 'course', title: 'D3.js数据可视化', url: '#' },
    ],
    relatedSkills: ['Python', '数据分析'],
  },
  {
    id: '5',
    category: '数据分析',
    title: 'SQL数据库',
    description: '关系型数据库基础，SQL查询优化和数据库设计。掌握数据建模和性能调优技巧。',
    importance: 8,
    difficulty: 2,
    prerequisites: ['数据库原理'],
    resources: [
      { type: 'course', title: 'SQL必知必会', url: '#' },
      { type: 'book', title: '高性能MySQL', url: '#' },
    ],
    relatedSkills: ['数据库管理', '数据分析'],
  },
  {
    id: '6',
    category: '产品设计',
    title: 'UI设计基础',
    description: '掌握设计原则、配色理论和排版技巧，熟悉主流设计工具如Figma、Sketch等。',
    importance: 6,
    difficulty: 3,
    prerequisites: ['审美基础'],
    resources: [
      { type: 'video', title: 'UI设计入门', url: '#' },
      { type: 'course', title: 'Figma实战', url: '#' },
      { type: 'book', title: '设计原则', url: '#' },
    ],
    relatedSkills: ['UX设计', '前端开发'],
  },
  {
    id: '7',
    category: '产品设计',
    title: '用户体验设计',
    description: '用户研究方法、交互设计原则和可用性测试。打造以用户为中心的产品体验。',
    importance: 7,
    difficulty: 4,
    prerequisites: ['心理学基础', 'UI设计基础'],
    resources: [
      { type: 'book', title: '设计心理学', url: '#' },
      { type: 'article', title: 'UX设计指南', url: '#' },
    ],
    relatedSkills: ['UI设计', '产品经理'],
  },
  {
    id: '8',
    category: '项目管理',
    title: '敏捷开发',
    description: 'Scrum和Kanban方法论，项目迭代和团队协作。提高项目交付效率和质量。',
    importance: 6,
    difficulty: 2,
    prerequisites: ['项目管理基础'],
    resources: [
      { type: 'course', title: '敏捷项目管理', url: '#' },
      { type: 'book', title: 'Scrum实战', url: '#' },
    ],
    relatedSkills: ['项目管理', '团队协作'],
  },
  {
    id: '9',
    category: '项目管理',
    title: '需求分析',
    description: '需求收集、分析和文档编写，掌握需求管理工具和方法。',
    importance: 7,
    difficulty: 3,
    prerequisites: ['业务分析基础'],
    resources: [
      { type: 'article', title: '需求分析方法论', url: '#' },
      { type: 'course', title: '产品需求文档编写', url: '#' },
    ],
    relatedSkills: ['产品经理', '项目管理'],
  },
  {
    id: '10',
    category: '软技能',
    title: '沟通表达',
    description: '职场沟通技巧、演讲能力和技术文档写作。提升职业影响力和团队协作能力。',
    importance: 8,
    difficulty: 2,
    prerequisites: [],
    resources: [
      { type: 'book', title: '非暴力沟通', url: '#' },
      { type: 'video', title: '技术演讲技巧', url: '#' },
      { type: 'course', title: '商务写作', url: '#' },
    ],
    relatedSkills: ['团队协作', '领导力'],
  },
  {
    id: '11',
    category: '软技能',
    title: '团队协作',
    description: '跨团队协作、冲突解决和团队建设。打造高效协作的团队文化。',
    importance: 7,
    difficulty: 2,
    prerequisites: [],
    resources: [
      { type: 'course', title: '团队协作与领导力', url: '#' },
      { type: 'article', title: '高效团队协作指南', url: '#' },
    ],
    relatedSkills: ['沟通表达', '项目管理'],
  },
  {
    id: '12',
    category: '编程技能',
    title: 'Git版本控制',
    description: '代码版本管理、分支策略和团队协作流程。掌握Git高级技巧和最佳实践。',
    importance: 8,
    difficulty: 2,
    prerequisites: ['命令行基础'],
    resources: [
      { type: 'course', title: 'Git与GitHub实战', url: '#' },
      { type: 'article', title: 'Git工作流程最佳实践', url: '#' },
    ],
    relatedSkills: ['编程基础', '团队协作'],
  },
];

const categoryColors: Record<string, string> = {
  编程技能: '#2196f3',
  产品设计: '#9c27b0',
  数据分析: '#4caf50',
  项目管理: '#ff9800',
  软技能: '#f44336',
};

export default function SkillDetail() {
  const router = useRouter();
  const [skill, setSkill] = useState<Skill | null>(null);

  useEffect(() => {
    const skillId = router.params.id;
    if (skillId) {
      const foundSkill = mockSkills.find((s) => s.id === skillId);
      if (foundSkill) {
        setSkill(foundSkill);
      }
    }
  }, [router.params.id]);

  const handleMarkLearned = () => {
    Taro.showToast({
      title: '功能开发中',
      icon: 'none',
    });
  };

  const handleSkillClick = (skillName: string) => {
    const foundSkill = mockSkills.find((s) => s.title === skillName);
    if (foundSkill) {
      Taro.navigateTo({
        url: `/pages/skills/detail?id=${foundSkill.id}`,
      });
    }
  };

  if (!skill) {
    return (
      <View className="skill-detail-page">
        <View className="loading">加载中...</View>
      </View>
    );
  }

  const categoryColor = categoryColors[skill.category] || '#607d8b';

  return (
    <View className="skill-detail-page">
      <View className="skill-header" style={{ backgroundColor: categoryColor }}>
        <View className="skill-meta">
          <View className="skill-category">{skill.category}</View>
          <View className="skill-importance-badge">
            <View className="importance-value">{skill.importance}</View>
            <View className="importance-label">重要度</View>
          </View>
        </View>
        <View className="skill-title">{skill.title}</View>
        <View className="skill-difficulty">
          <View className="difficulty-label">难度</View>
          <DifficultyStars difficulty={skill.difficulty} size="lg" />
        </View>
      </View>

      <View className="skill-body">
        <View className="section">
          <View className="section-title">技能描述</View>
          <View className="skill-description">{skill.description}</View>
        </View>

        {skill.prerequisites.length > 0 && (
          <View className="section">
            <View className="section-title">前置技能</View>
            <View className="prerequisites-list">
              {skill.prerequisites.map((prereq, index) => (
                <View
                  key={index}
                  className="prerequisite-item"
                  onClick={() => handleSkillClick(prereq)}
                >
                  <View className="prerequisite-icon">📌</View>
                  <View className="prerequisite-name">{prereq}</View>
                </View>
              ))}
            </View>
          </View>
        )}

        {skill.resources.length > 0 && (
          <View className="section">
            <View className="section-title">学习资源</View>
            <View className="resources-list">
              {skill.resources.map((resource, index) => (
                <ResourceItem key={index} resource={resource} />
              ))}
            </View>
          </View>
        )}

        {skill.relatedSkills.length > 0 && (
          <View className="section">
            <View className="section-title">相关技能</View>
            <View className="related-skills-list">
              {skill.relatedSkills.map((relatedSkill, index) => (
                <View
                  key={index}
                  className="related-skill-item"
                  onClick={() => handleSkillClick(relatedSkill)}
                >
                  {relatedSkill}
                </View>
              ))}
            </View>
          </View>
        )}

        <View className="action-section">
          <View className="mark-learned-button" onClick={handleMarkLearned}>
            <View className="button-icon">✓</View>
            <View className="button-text">标记为已掌握</View>
          </View>
        </View>
      </View>
    </View>
  );
}
