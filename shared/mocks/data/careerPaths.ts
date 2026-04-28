export interface CareerPath {
  id: string;
  title: string;
  description: string;
  targetRole: string;
  duration: string;
  difficulty: '入门' | '中级' | '高级';
  stages: CareerStage[];
  skills: string[];
  averageSalary: string;
  jobProspects: string;
  tags: string[];
}

export interface CareerStage {
  id: string;
  title: string;
  description: string;
  duration: string;
  tasks: string[];
  skills: string[];
  milestones: string[];
  resources: string[];
}

export const mockCareerPaths: CareerPath[] = [
  {
    id: 'path-1',
    title: '前端开发工程师成长路径',
    description: '从零基础到高级前端工程师的系统化成长路径',
    targetRole: '高级前端开发工程师',
    duration: '2-3年',
    difficulty: '入门',
    stages: [
      {
        id: 'stage-1-1',
        title: '基础阶段（0-6个月）',
        description: '掌握前端三件套，能独立完成静态页面',
        duration: '6个月',
        tasks: [
          '系统学习HTML5语义化标签',
          '掌握CSS布局（Flexbox、Grid）',
          '学习JavaScript基础语法和ES6+特性',
          '完成10个以上静态页面练习',
          '学习响应式设计和移动端适配',
        ],
        skills: ['HTML5', 'CSS3', 'JavaScript基础', 'Git'],
        milestones: [
          '能独立完成简单的静态网站',
          '理解盒模型和常见布局方式',
          '掌握基本的JavaScript编程',
        ],
        resources: ['MDN Web Docs', '《JavaScript高级程序设计》', 'FreeCodeCamp'],
      },
      {
        id: 'stage-1-2',
        title: '进阶阶段（6-12个月）',
        description: '掌握主流框架，具备项目开发能力',
        duration: '6个月',
        tasks: [
          '深入学习JavaScript高级特性',
          '学习React或Vue框架',
          '掌握状态管理（Redux/Vuex）',
          '了解构建工具（Webpack/Vite）',
          '完成3-5个完整项目',
        ],
        skills: ['React/Vue', 'TypeScript', 'Webpack', '状态管理', 'CSS预处理器'],
        milestones: ['能独立开发单页应用', '理解组件化开发思想', '掌握前端工程化工具'],
        resources: ['React官方文档', 'Vue官方教程', '《深入浅出React和Redux》'],
      },
      {
        id: 'stage-1-3',
        title: '高级阶段（12-24个月）',
        description: '深入性能优化，具备架构设计能力',
        duration: '12个月',
        tasks: [
          '学习性能优化技巧',
          '掌握前端安全知识',
          '了解微前端架构',
          '参与开源项目',
          '培养代码review能力',
        ],
        skills: ['性能优化', '前端安全', '微前端', 'Node.js基础', '测试'],
        milestones: ['能优化大型项目性能', '具备架构设计能力', '能指导初中级开发'],
        resources: ['《前端性能优化》', 'Web.dev', '各大厂技术博客'],
      },
      {
        id: 'stage-1-4',
        title: '专家阶段（24个月+）',
        description: '技术专家，能解决复杂技术问题',
        duration: '持续',
        tasks: [
          '深入研究浏览器原理',
          '掌握跨端开发技术',
          '参与技术规划',
          '输出技术方案',
          '建设前端基础设施',
        ],
        skills: ['浏览器原理', '跨端开发', '架构设计', '团队管理', '技术规划'],
        milestones: ['成为团队技术负责人', '主导重大项目', '在技术社区有影响力'],
        resources: ['《浏览器工作原理》', '技术大会分享', '顶级开源项目源码'],
      },
    ],
    skills: ['HTML/CSS', 'JavaScript', 'React/Vue', 'TypeScript', 'Node.js', 'Webpack', '性能优化'],
    averageSalary: '15-40K',
    jobProspects: '前端开发岗位需求大，发展路径清晰，可向全栈或架构师方向发展',
    tags: ['前端', 'Web开发', 'JavaScript', 'React', 'Vue'],
  },
  {
    id: 'path-2',
    title: 'Java后端开发工程师成长路径',
    description: '从Java基础到架构师的后端技术成长路径',
    targetRole: '高级后端开发工程师',
    duration: '3-5年',
    difficulty: '中级',
    stages: [
      {
        id: 'stage-2-1',
        title: '基础阶段（0-6个月）',
        description: '掌握Java基础和常用框架',
        duration: '6个月',
        tasks: [
          '系统学习Java语法和OOP',
          '掌握数据结构和算法基础',
          '学习数据库和SQL',
          '了解计算机网络',
          '完成基础项目练习',
        ],
        skills: ['Java基础', 'MySQL', '数据结构', '算法基础', 'Git'],
        milestones: ['能编写规范的Java代码', '掌握常用数据结构', '会使用MySQL进行CRUD操作'],
        resources: ['《Java核心技术》', '《算法导论》', 'MySQL官方文档'],
      },
      {
        id: 'stage-2-2',
        title: '进阶阶段（6-18个月）',
        description: '掌握企业级框架和分布式基础',
        duration: '12个月',
        tasks: [
          '深入学习Spring生态',
          '掌握MyBatis/JPA',
          '学习Redis缓存',
          '了解分布式系统基础',
          '完成企业级项目',
        ],
        skills: ['Spring Boot', 'MyBatis', 'Redis', 'Maven', 'Linux'],
        milestones: ['能独立开发企业级应用', '理解IoC和AOP原理', '掌握分布式缓存使用'],
        resources: ['《Spring实战》', '《Redis实战》', '官方文档'],
      },
      {
        id: 'stage-2-3',
        title: '高级阶段（18-36个月）',
        description: '深入微服务架构和性能调优',
        duration: '18个月',
        tasks: [
          '学习微服务架构',
          '掌握消息队列',
          '学习性能调优',
          '了解容器化技术',
          '参与系统架构设计',
        ],
        skills: ['Spring Cloud', 'Dubbo', '消息队列', 'Docker', 'JVM调优'],
        milestones: ['能设计微服务架构', '掌握系统性能优化', '理解高并发设计'],
        resources: ['《微服务设计》', '《深入理解Java虚拟机》', '各大厂技术博客'],
      },
      {
        id: 'stage-2-4',
        title: '架构师阶段（36个月+）',
        description: '具备架构设计和技术规划能力',
        duration: '持续',
        tasks: [
          '主导系统架构设计',
          '建设技术基础设施',
          '制定技术规范',
          '培养技术团队',
          '技术创新和探索',
        ],
        skills: ['架构设计', '技术规划', '团队管理', '技术选型', '高可用设计'],
        milestones: ['成为团队架构师', '主导核心系统建设', '在技术社区有影响力'],
        resources: ['《大型网站技术架构》', '《架构整洁之道》', '技术大会'],
      },
    ],
    skills: ['Java', 'Spring Boot', 'MySQL', 'Redis', '微服务', '消息队列', 'Docker'],
    averageSalary: '20-50K',
    jobProspects: 'Java后端需求稳定，大厂众多，发展空间大',
    tags: ['后端', 'Java', 'Spring', '微服务', '分布式'],
  },
  {
    id: 'path-3',
    title: 'AI算法工程师成长路径',
    description: '从机器学习基础到深度学习专家的成长路径',
    targetRole: 'AI算法工程师',
    duration: '2-4年',
    difficulty: '高级',
    stages: [
      {
        id: 'stage-3-1',
        title: '基础阶段（0-6个月）',
        description: '打好数学和编程基础',
        duration: '6个月',
        tasks: [
          '复习线性代数和概率论',
          '学习Python编程',
          '掌握NumPy和Pandas',
          '了解统计学基础',
          '完成数据分析项目',
        ],
        skills: ['Python', 'NumPy', 'Pandas', '线性代数', '概率统计'],
        milestones: ['熟练使用Python', '掌握数据分析基础', '理解数学原理'],
        resources: ['《线性代数应该这样学》', 'Python官方教程', 'Kaggle Learn'],
      },
      {
        id: 'stage-3-2',
        title: '机器学习阶段（6-18个月）',
        description: '掌握机器学习算法和工具',
        duration: '12个月',
        tasks: [
          '系统学习机器学习算法',
          '掌握Scikit-learn',
          '参加Kaggle竞赛',
          '阅读经典论文',
          '完成机器学习项目',
        ],
        skills: ['Scikit-learn', '机器学习算法', '特征工程', '模型评估', '论文阅读'],
        milestones: ['理解常用ML算法原理', '能独立完成ML项目', '在Kaggle取得好成绩'],
        resources: ['《机器学习》周志华', 'Coursera机器学习课程', 'Kaggle'],
      },
      {
        id: 'stage-3-3',
        title: '深度学习阶段（18-36个月）',
        description: '深入神经网络和深度学习',
        duration: '18个月',
        tasks: [
          '学习深度学习理论',
          '掌握PyTorch/TensorFlow',
          '选择专业方向（CV/NLP/推荐）',
          '复现顶会论文',
          '参加算法竞赛',
        ],
        skills: ['PyTorch', '深度学习', 'CV/NLP', '模型优化', '论文复现'],
        milestones: ['深入理解DL原理', '能复现最新论文', '在竞赛中获奖'],
        resources: ['《深度学习》Goodfellow', 'CS231n/CS224n课程', '顶会论文'],
      },
      {
        id: 'stage-3-4',
        title: '专家阶段（36个月+）',
        description: '成为AI领域专家',
        duration: '持续',
        tasks: ['主导AI项目研发', '跟进前沿技术', '发表学术论文', '建设AI基础设施', '培养算法团队'],
        skills: ['研究方向', '学术创新', '工程落地', '团队建设', '技术规划'],
        milestones: ['成为领域专家', '发表高质量论文', '在业界有影响力'],
        resources: ['顶会论文', '顶级实验室资源', '技术社区'],
      },
    ],
    skills: ['Python', '机器学习', '深度学习', 'PyTorch', '计算机视觉', '自然语言处理'],
    averageSalary: '25-60K',
    jobProspects: 'AI行业高速发展，人才需求旺盛，薪资待遇优厚',
    tags: ['AI', '机器学习', '深度学习', '算法', '计算机视觉'],
  },
  {
    id: 'path-4',
    title: '网络安全工程师成长路径',
    description: '从安全入门到安全专家的成长路径',
    targetRole: '网络安全工程师',
    duration: '2-4年',
    difficulty: '中级',
    stages: [
      {
        id: 'stage-4-1',
        title: '基础阶段（0-6个月）',
        description: '学习网络和系统基础',
        duration: '6个月',
        tasks: [
          '学习计算机网络',
          '掌握Linux系统',
          '学习基础编程（Python/Bash）',
          '了解Web开发基础',
          '完成CTF入门题目',
        ],
        skills: ['网络协议', 'Linux', 'Python', 'Web基础', 'CTF入门'],
        milestones: ['理解网络协议原理', '熟练使用Linux', '能完成CTF基础题'],
        resources: ['《计算机网络》', 'Linux官方文档', 'Bugku CTF'],
      },
      {
        id: 'stage-4-2',
        title: '进阶阶段（6-18个月）',
        description: '掌握渗透测试和安全工具',
        duration: '12个月',
        tasks: [
          '学习Web安全漏洞',
          '掌握渗透测试工具',
          '参加CTF竞赛',
          '学习密码学基础',
          '完成漏洞挖掘项目',
        ],
        skills: ['渗透测试', 'Burp Suite', 'OWASP Top 10', '密码学', '漏洞挖掘'],
        milestones: ['能独立进行渗透测试', '在CTF中取得好成绩', '掌握常见漏洞利用'],
        resources: ['《Web安全深度剖析》', 'OWASP官方文档', 'CTF竞赛平台'],
      },
      {
        id: 'stage-4-3',
        title: '高级阶段（18-36个月）',
        description: '深入安全架构和应急响应',
        duration: '18个月',
        tasks: [
          '学习安全架构设计',
          '掌握应急响应流程',
          '了解安全合规',
          '学习逆向工程',
          '参与安全项目',
        ],
        skills: ['安全架构', '应急响应', '逆向工程', '安全合规', '威胁情报'],
        milestones: ['能设计安全架构', '掌握应急响应能力', '理解安全合规要求'],
        resources: ['《企业安全建设指南》', '安全会议资料', '行业最佳实践'],
      },
      {
        id: 'stage-4-4',
        title: '专家阶段（36个月+）',
        description: '成为安全领域专家',
        duration: '持续',
        tasks: [
          '主导企业安全建设',
          '研究新型安全威胁',
          '制定安全策略',
          '培养安全团队',
          '参与安全社区',
        ],
        skills: ['安全战略', '团队建设', '技术研究', '安全咨询', '风险管理'],
        milestones: ['成为安全负责人', '在安全社区有影响力', '主导重大安全项目'],
        resources: ['顶级安全会议', '安全研究报告', '行业交流活动'],
      },
    ],
    skills: ['渗透测试', 'Web安全', '网络安全', '应急响应', '安全架构', '逆向工程'],
    averageSalary: '20-45K',
    jobProspects: '网络安全需求持续增长，各行各业都需要安全人才',
    tags: ['网络安全', '渗透测试', 'CTF', '安全架构', '应急响应'],
  },
];

export const getCareerPathById = (id: string): CareerPath | undefined => {
  return mockCareerPaths.find((path) => path.id === id);
};

export const getCareerPathsByTag = (tag: string): CareerPath[] => {
  return mockCareerPaths.filter((path) => path.tags.includes(tag));
};
