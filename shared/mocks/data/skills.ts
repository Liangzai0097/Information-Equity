// Mock skill data

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Skill {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  difficulty: '初级' | '中级' | '高级' | '专家';
  importance: number; // 1-5
  description: string;
  relatedJobs: string[];
  learningResources: LearningResource[];
  tags: string[];
}

export interface LearningResource {
  title: string;
  type: '书籍' | '课程' | '文档' | '项目';
  url?: string;
  description: string;
}

export const mockSkillCategories: SkillCategory[] = [
  {
    id: 'cat-1',
    name: '前端开发',
    description: 'Web前端技术栈，包括HTML、CSS、JavaScript及各种框架',
    icon: 'code',
  },
  {
    id: 'cat-2',
    name: '后端开发',
    description: '服务端开发技术，包括各种编程语言和框架',
    icon: 'server',
  },
  {
    id: 'cat-3',
    name: '算法与数据结构',
    description: '算法设计、数据结构及编程能力',
    icon: 'brain',
  },
  {
    id: 'cat-4',
    name: '人工智能',
    description: '机器学习、深度学习、计算机视觉等AI技术',
    icon: 'robot',
  },
  {
    id: 'cat-5',
    name: '云计算与运维',
    description: '云服务、容器化、DevOps等技术',
    icon: 'cloud',
  },
  {
    id: 'cat-6',
    name: '数据库',
    description: '关系型和非关系型数据库技术',
    icon: 'database',
  },
  {
    id: 'cat-7',
    name: '网络安全',
    description: '信息安全、渗透测试、安全架构',
    icon: 'shield',
  },
  {
    id: 'cat-8',
    name: '移动开发',
    description: 'iOS、Android及跨平台移动应用开发',
    icon: 'mobile',
  },
];

export const mockSkills: Skill[] = [
  // 前端开发
  {
    id: 'skill-1',
    name: 'HTML/CSS',
    categoryId: 'cat-1',
    categoryName: '前端开发',
    difficulty: '初级',
    importance: 5,
    description: '网页结构与样式基础，前端开发的必备技能',
    relatedJobs: ['前端开发工程师', '全栈工程师', '网页设计师'],
    learningResources: [
      {
        title: 'MDN Web Docs',
        type: '文档',
        url: 'https://developer.mozilla.org/',
        description: '最权威的Web开发文档',
      },
      {
        title: '《CSS权威指南》',
        type: '书籍',
        description: 'CSS深入理解必备',
      },
    ],
    tags: ['HTML5', 'CSS3', '响应式', '基础'],
  },
  {
    id: 'skill-2',
    name: 'JavaScript',
    categoryId: 'cat-1',
    categoryName: '前端开发',
    difficulty: '中级',
    importance: 5,
    description: 'Web前端核心语言，掌握ES6+特性',
    relatedJobs: ['前端开发工程师', '全栈工程师', 'Node.js开发'],
    learningResources: [
      {
        title: 'JavaScript高级程序设计',
        type: '书籍',
        description: '前端开发者必读经典',
      },
      {
        title: 'ES6入门教程',
        type: '文档',
        url: 'https://es6.ruanyifeng.com/',
        description: '阮一峰老师的ES6教程',
      },
    ],
    tags: ['ES6+', '异步编程', 'DOM', '核心'],
  },
  {
    id: 'skill-3',
    name: 'React',
    categoryId: 'cat-1',
    categoryName: '前端开发',
    difficulty: '中级',
    importance: 5,
    description: '最流行的前端框架之一，组件化开发',
    relatedJobs: ['前端开发工程师', 'React开发工程师'],
    learningResources: [
      {
        title: 'React官方文档',
        type: '文档',
        url: 'https://react.dev/',
        description: '最新的React官方文档',
      },
      {
        title: 'React设计模式与最佳实践',
        type: '书籍',
        description: '深入学习React架构',
      },
    ],
    tags: ['组件化', 'Hooks', '状态管理', '框架'],
  },
  {
    id: 'skill-4',
    name: 'Vue.js',
    categoryId: 'cat-1',
    categoryName: '前端开发',
    difficulty: '中级',
    importance: 4,
    description: '渐进式JavaScript框架，易学易用',
    relatedJobs: ['前端开发工程师', 'Vue开发工程师'],
    learningResources: [
      {
        title: 'Vue.js官方教程',
        type: '文档',
        url: 'https://cn.vuejs.org/',
        description: 'Vue.js官方中文文档',
      },
    ],
    tags: ['渐进式', '响应式', '组件', '框架'],
  },
  // 后端开发
  {
    id: 'skill-5',
    name: 'Java',
    categoryId: 'cat-2',
    categoryName: '后端开发',
    difficulty: '中级',
    importance: 5,
    description: '企业级应用开发首选语言，生态完善',
    relatedJobs: ['Java开发工程师', '后端开发工程师', '架构师'],
    learningResources: [
      {
        title: '《Effective Java》',
        type: '书籍',
        description: 'Java开发最佳实践',
      },
      {
        title: '《Java并发编程实战》',
        type: '书籍',
        description: '深入理解多线程编程',
      },
    ],
    tags: ['面向对象', 'JVM', '并发', '企业级'],
  },
  {
    id: 'skill-6',
    name: 'Spring Boot',
    categoryId: 'cat-2',
    categoryName: '后端开发',
    difficulty: '中级',
    importance: 5,
    description: 'Java快速开发框架，简化企业应用开发',
    relatedJobs: ['Java开发工程师', '后端开发工程师'],
    learningResources: [
      {
        title: 'Spring Boot官方文档',
        type: '文档',
        url: 'https://spring.io/projects/spring-boot',
        description: 'Spring Boot权威指南',
      },
    ],
    tags: ['微服务', '自动配置', '企业级', '框架'],
  },
  {
    id: 'skill-7',
    name: 'Python',
    categoryId: 'cat-2',
    categoryName: '后端开发',
    difficulty: '初级',
    importance: 5,
    description: '简洁优雅的编程语言，应用领域广泛',
    relatedJobs: ['后端开发工程师', '数据分析师', 'AI工程师'],
    learningResources: [
      {
        title: 'Python官方教程',
        type: '文档',
        url: 'https://docs.python.org/',
        description: 'Python入门首选',
      },
      {
        title: '《流畅的Python》',
        type: '书籍',
        description: 'Python进阶必读',
      },
    ],
    tags: ['简洁', '易学', '全栈', '数据科学'],
  },
  {
    id: 'skill-8',
    name: 'Node.js',
    categoryId: 'cat-2',
    categoryName: '后端开发',
    difficulty: '中级',
    importance: 4,
    description: 'JavaScript后端运行环境，全栈开发必备',
    relatedJobs: ['Node.js开发工程师', '全栈工程师'],
    learningResources: [
      {
        title: 'Node.js官方文档',
        type: '文档',
        url: 'https://nodejs.org/',
        description: 'Node.js API文档',
      },
    ],
    tags: ['全栈', '异步IO', '事件驱动', 'JavaScript'],
  },
  // 算法与数据结构
  {
    id: 'skill-9',
    name: '数据结构',
    categoryId: 'cat-3',
    categoryName: '算法与数据结构',
    difficulty: '中级',
    importance: 5,
    description: '编程基础，掌握常用数据结构原理和应用',
    relatedJobs: ['算法工程师', '开发工程师', '研究员'],
    learningResources: [
      {
        title: '《算法导论》',
        type: '书籍',
        description: '计算机科学经典著作',
      },
      {
        title: 'LeetCode',
        type: '项目',
        url: 'https://leetcode.cn/',
        description: '在线刷题平台',
      },
    ],
    tags: ['数组', '链表', '树', '图', '基础'],
  },
  {
    id: 'skill-10',
    name: '算法设计',
    categoryId: 'cat-3',
    categoryName: '算法与数据结构',
    difficulty: '高级',
    importance: 5,
    description: '算法思维与设计能力，解决复杂问题',
    relatedJobs: ['算法工程师', '研究员', '架构师'],
    learningResources: [
      {
        title: '《算法导论》',
        type: '书籍',
        description: '系统学习算法理论',
      },
      {
        title: 'Coursera算法课程',
        type: '课程',
        description: '斯坦福大学算法课程',
      },
    ],
    tags: ['动态规划', '贪心', '分治', '回溯'],
  },
  // 人工智能
  {
    id: 'skill-11',
    name: '机器学习',
    categoryId: 'cat-4',
    categoryName: '人工智能',
    difficulty: '高级',
    importance: 5,
    description: '从数据中学习模式，构建智能系统',
    relatedJobs: ['机器学习工程师', '算法工程师', '数据科学家'],
    learningResources: [
      {
        title: '《机器学习》周志华',
        type: '书籍',
        description: '国内最好的机器学习教材',
      },
      {
        title: 'Coursera机器学习课程',
        type: '课程',
        description: 'Andrew Ng经典课程',
      },
    ],
    tags: ['监督学习', '无监督学习', '特征工程', 'AI'],
  },
  {
    id: 'skill-12',
    name: '深度学习',
    categoryId: 'cat-4',
    categoryName: '人工智能',
    difficulty: '高级',
    importance: 5,
    description: '神经网络与深度学习技术',
    relatedJobs: ['深度学习工程师', 'AI研究员', '算法工程师'],
    learningResources: [
      {
        title: '《深度学习》Goodfellow',
        type: '书籍',
        description: '深度学习圣经',
      },
      {
        title: 'PyTorch官方教程',
        type: '文档',
        url: 'https://pytorch.org/',
        description: 'PyTorch框架学习',
      },
    ],
    tags: ['神经网络', 'CNN', 'RNN', 'AI'],
  },
  {
    id: 'skill-13',
    name: '计算机视觉',
    categoryId: 'cat-4',
    categoryName: '人工智能',
    difficulty: '高级',
    importance: 4,
    description: '图像识别、目标检测、图像生成等技术',
    relatedJobs: ['计算机视觉工程师', 'AI研究员'],
    learningResources: [
      {
        title: 'CS231n课程',
        type: '课程',
        description: '斯坦福大学CV课程',
      },
    ],
    tags: ['图像识别', '目标检测', '图像分割', 'AI'],
  },
  // 云计算与运维
  {
    id: 'skill-14',
    name: 'Docker',
    categoryId: 'cat-5',
    categoryName: '云计算与运维',
    difficulty: '中级',
    importance: 4,
    description: '容器化技术，简化部署和运维',
    relatedJobs: ['DevOps工程师', '运维工程师', '后端开发'],
    learningResources: [
      {
        title: 'Docker官方文档',
        type: '文档',
        url: 'https://docs.docker.com/',
        description: 'Docker使用指南',
      },
    ],
    tags: ['容器', '微服务', 'DevOps', '部署'],
  },
  {
    id: 'skill-15',
    name: 'Kubernetes',
    categoryId: 'cat-5',
    categoryName: '云计算与运维',
    difficulty: '高级',
    importance: 4,
    description: '容器编排平台，云原生应用管理',
    relatedJobs: ['DevOps工程师', '云架构师', '运维工程师'],
    learningResources: [
      {
        title: 'Kubernetes官方文档',
        type: '文档',
        url: 'https://kubernetes.io/',
        description: 'K8s权威指南',
      },
    ],
    tags: ['容器编排', '云原生', '微服务', 'DevOps'],
  },
  // 数据库
  {
    id: 'skill-16',
    name: 'MySQL',
    categoryId: 'cat-6',
    categoryName: '数据库',
    difficulty: '中级',
    importance: 5,
    description: '最流行的关系型数据库，企业应用必备',
    relatedJobs: ['数据库工程师', '后端开发工程师', 'DBA'],
    learningResources: [
      {
        title: '《高性能MySQL》',
        type: '书籍',
        description: 'MySQL优化圣经',
      },
    ],
    tags: ['关系型', 'SQL', '事务', '索引'],
  },
  {
    id: 'skill-17',
    name: 'Redis',
    categoryId: 'cat-6',
    categoryName: '数据库',
    difficulty: '中级',
    importance: 4,
    description: '高性能内存数据库，缓存首选',
    relatedJobs: ['后端开发工程师', '架构师', '缓存工程师'],
    learningResources: [
      {
        title: 'Redis官方文档',
        type: '文档',
        url: 'https://redis.io/',
        description: 'Redis完整文档',
      },
    ],
    tags: ['缓存', '内存数据库', 'NoSQL', '高性能'],
  },
  {
    id: 'skill-18',
    name: 'MongoDB',
    categoryId: 'cat-6',
    categoryName: '数据库',
    difficulty: '中级',
    importance: 4,
    description: '流行的文档型数据库，灵活的数据结构',
    relatedJobs: ['后端开发工程师', '数据库工程师'],
    learningResources: [
      {
        title: 'MongoDB官方教程',
        type: '文档',
        url: 'https://www.mongodb.com/',
        description: 'MongoDB学习中心',
      },
    ],
    tags: ['NoSQL', '文档型', '灵活', '大数据'],
  },
  // 网络安全
  {
    id: 'skill-19',
    name: 'Web安全',
    categoryId: 'cat-7',
    categoryName: '网络安全',
    difficulty: '中级',
    importance: 4,
    description: 'Web应用安全攻防，常见漏洞防护',
    relatedJobs: ['安全工程师', '渗透测试工程师', '安全顾问'],
    learningResources: [
      {
        title: '《Web安全深度剖析》',
        type: '书籍',
        description: 'Web安全入门必读',
      },
    ],
    tags: ['XSS', 'SQL注入', 'CSRF', '安全'],
  },
  {
    id: 'skill-20',
    name: '渗透测试',
    categoryId: 'cat-7',
    categoryName: '网络安全',
    difficulty: '高级',
    importance: 3,
    description: '模拟攻击测试系统安全性',
    relatedJobs: ['渗透测试工程师', '安全研究员'],
    learningResources: [
      {
        title: '《Metasploit渗透测试指南》',
        type: '书籍',
        description: '渗透测试实战指南',
      },
    ],
    tags: ['渗透', '漏洞挖掘', '安全测试', 'CTF'],
  },
  // 移动开发
  {
    id: 'skill-21',
    name: 'iOS开发',
    categoryId: 'cat-8',
    categoryName: '移动开发',
    difficulty: '中级',
    importance: 4,
    description: 'Swift/Objective-C开发iOS应用',
    relatedJobs: ['iOS开发工程师', '移动开发工程师'],
    learningResources: [
      {
        title: 'Swift官方文档',
        type: '文档',
        url: 'https://swift.org/',
        description: 'Swift语言指南',
      },
    ],
    tags: ['Swift', 'Objective-C', 'iOS', '移动'],
  },
  {
    id: 'skill-22',
    name: 'Android开发',
    categoryId: 'cat-8',
    categoryName: '移动开发',
    difficulty: '中级',
    importance: 4,
    description: 'Kotlin/Java开发Android应用',
    relatedJobs: ['Android开发工程师', '移动开发工程师'],
    learningResources: [
      {
        title: 'Android官方文档',
        type: '文档',
        url: 'https://developer.android.com/',
        description: 'Android开发者指南',
      },
    ],
    tags: ['Kotlin', 'Java', 'Android', '移动'],
  },
];

export const getSkillsByCategory = (categoryId: string): Skill[] => {
  return mockSkills.filter((skill) => skill.categoryId === categoryId);
};

export const getSkillById = (id: string): Skill | undefined => {
  return mockSkills.find((skill) => skill.id === id);
};
