import { mockUsers } from './users';

export interface Experience {
  id: string;
  authorId: string;
  authorName: string;
  authorUniversity: string;
  authorMajor: string;
  authorCompany?: string;
  type: '面试经历' | '实习经历' | '项目经验' | '职场感悟' | '学习心得';
  title: string;
  content: string;
  tags: string[];
  likes: number;
  comments: number;
  views: number;
  isAnonymous: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  experienceId: string;
  authorId: string;
  authorName: string;
  content: string;
  likes: number;
  createdAt: string;
}

export const mockExperiences: Experience[] = [
  {
    id: 'exp-1',
    authorId: '1',
    authorName: '张伟',
    authorUniversity: '北京航空航天大学',
    authorMajor: '计算机科学与技术',
    authorCompany: '字节跳动',
    type: '面试经历',
    title: '字节跳动后端开发实习面试全流程分享',
    content: `刚结束字节跳动的后端开发实习面试，分享下我的面试经历。

一面（技术面）：
1. 自我介绍
2. 项目介绍：问了我在学校做的分布式系统项目
3. 基础知识：
   - HashMap底层实现
   - MySQL索引优化
   - Redis缓存穿透、击穿、雪崩
   - Spring AOP原理
4. 算法题：LeetCode中等题，二叉树层次遍历

二面（技术面）：
1. 项目深挖：系统的架构设计、遇到的问题、解决方案
2. 场景题：设计一个秒杀系统
3. 基础知识：
   - TCP三次握手四次挥手
   - HTTPS加密过程
   - 数据库事务隔离级别
4. 算法题：动态规划题，最长公共子序列

三面（HR面）：
主要聊学习情况、职业规划、为什么选择字节

最终成功拿到offer！总结一下：
1. 基础知识一定要扎实
2. 项目要有深度，能经得起深挖
3. 算法题要天天刷，保持手感
4. 面试时保持自信，不懂就说不懂`,
    tags: ['字节跳动', 'Java后端', '实习面试', '面试经验'],
    likes: 156,
    comments: 42,
    views: 1250,
    isAnonymous: false,
    createdAt: '2024-03-15T10:30:00Z',
    updatedAt: '2024-03-15T10:30:00Z',
  },
  {
    id: 'exp-2',
    authorId: '2',
    authorName: '李明',
    authorUniversity: '清华大学',
    authorMajor: '软件工程',
    authorCompany: '腾讯',
    type: '实习经历',
    title: '在腾讯AI Lab实习的半年时光',
    content: `在腾讯AI Lab实习了半年，分享下这段经历。

工作内容：
主要参与了一个自然语言处理项目，做情感分析相关的研究。导师非常nice，给了我很多指导。

技术栈：
- Python + PyTorch
- BERT、GPT等预训练模型
- 内部自研框架

收获：
1. 接触到了前沿的AI技术
2. 学会了如何读论文、复现论文
3. 提升了工程能力，从学术到工程的转变
4. 结识了很多优秀的小伙伴

工作氛围：
- 弹性工作制，不强制加班
- 团队氛围很好，定期有技术分享
- 食堂伙食不错，福利待遇好

建议：
1. 研究生阶段最好能去大厂实习，积累经验
2. 重视基础，算法和数据结构是核心
3. 多读论文，保持对前沿技术的敏感度
4. 多和导师沟通，虚心学习`,
    tags: ['腾讯', 'AI实习', '自然语言处理', '实习感悟'],
    likes: 234,
    comments: 58,
    views: 1890,
    isAnonymous: false,
    createdAt: '2024-03-18T14:20:00Z',
    updatedAt: '2024-03-18T14:20:00Z',
  },
  {
    id: 'exp-3',
    authorId: '3',
    authorName: '王芳',
    authorUniversity: '北京大学',
    authorMajor: '电子信息工程',
    authorCompany: '阿里巴巴',
    type: '项目经验',
    title: '从零到一：个人博客系统开发经验',
    content: `大二开始做的一个个人博客系统，记录下开发过程。

技术选型：
- 前端：React + TypeScript + Tailwind CSS
- 后端：Node.js + Express
- 数据库：MongoDB
- 部署：Vercel + MongoDB Atlas

开发历程：
1. 需求分析：确定功能模块（文章、评论、标签、用户）
2. 数据库设计：设计Schema，考虑扩展性
3. API设计：RESTful API，编写文档
4. 前端开发：组件化开发，响应式设计
5. 后端开发：实现接口，处理业务逻辑
6. 测试部署：单元测试，CI/CD

遇到的坑：
1. MongoDB的ObjectId处理
2. JWT认证的安全问题
3. 图片上传和CDN配置
4. SEO优化

收获：
这个项目让我对全栈开发有了全面的认识，从需求到上线，每个环节都亲力亲为。建议大家都做一个完整的项目，不要只做前端或后端。`,
    tags: ['React', 'Node.js', '全栈开发', '项目经验'],
    likes: 189,
    comments: 35,
    views: 1560,
    isAnonymous: false,
    createdAt: '2024-03-20T09:15:00Z',
    updatedAt: '2024-03-20T09:15:00Z',
  },
  {
    id: 'exp-4',
    authorId: '4',
    authorName: '赵磊',
    authorUniversity: '哈尔滨工业大学',
    authorMajor: '机械工程',
    type: '学习心得',
    title: '机械专业转CS的心路历程',
    content: `我是机械工程专业的，大二决定转计算机，分享一下我的心路历程。

为什么转专业：
1. 对编程产生了浓厚兴趣
2. 看到CS方向的发展前景
3. 不喜欢传统的机械行业

转专业的准备：
1. 自学编程：
   - 先学Python入门
   - 再学C++深入
   - 然后是数据结构和算法
   - 最后是计算机网络、操作系统

2. 刷题：
   - LeetCode刷了300+题
   - 先易后难，分类刷题
   - 总结题型和解题套路

3. 做项目：
   - 做了几个练手项目
   - GitHub上有自己的仓库
   - 参加了开源项目

遇到的困难：
1. 基础薄弱，需要补很多课
2. 时间管理，本专业课程和CS学习
3. 心理压力，不知道能不能成功

最终结果：
拿到了字节跳动的实习offer，证明我的选择是对的。

建议：
1. 转专业要趁早，大二开始最好
2. 制定清晰的学习计划
3. 多动手做项目
4. 保持信心，坚持就是胜利`,
    tags: ['转专业', '自学编程', '机械转CS', '学习经验'],
    likes: 312,
    comments: 78,
    views: 2340,
    isAnonymous: false,
    createdAt: '2024-03-22T11:45:00Z',
    updatedAt: '2024-03-22T11:45:00Z',
  },
  {
    id: 'exp-5',
    authorId: '5',
    authorName: '陈欣',
    authorUniversity: '浙江大学',
    authorMajor: '自动化',
    authorCompany: '华为',
    type: '面试经历',
    title: '华为嵌入式开发面试复盘',
    content: `刚结束华为的面试，来复盘一下。

一面：
1. 自我介绍（3分钟）
2. 项目介绍：
   - 介绍了一个RTOS项目
   - 问了任务调度机制
   - 中断处理流程
3. C语言基础：
   - 指针和引用的区别
   - 内存管理
   - 位操作
4. 编程题：实现一个简单的内存池

二面：
1. 项目深挖：
   - 系统架构设计
   - 遇到的问题和解决方案
   - 性能优化方法
2. 嵌入式基础：
   - ARM体系结构
   - 启动流程
   - 外设驱动开发
3. 编程题：链表反转

三面（主管面）：
1. 职业规划
2. 对华为的了解
3. 为什么选择嵌入式
4. 工作地点意向

最终拿到offer！

总结：
1. 嵌入式基础要扎实（C语言、操作系统、硬件知识）
2. 项目要有深度
3. 对华为文化要有了解
4. 保持谦虚学习的态度`,
    tags: ['华为', '嵌入式开发', '面试经验', 'C语言'],
    likes: 145,
    comments: 31,
    views: 1120,
    isAnonymous: false,
    createdAt: '2024-03-24T15:30:00Z',
    updatedAt: '2024-03-24T15:30:00Z',
  },
  {
    id: 'exp-6',
    authorId: '6',
    authorName: '刘洋',
    authorUniversity: '上海交通大学',
    authorMajor: '电气工程及其自动化',
    authorCompany: '国家电网',
    type: '职场感悟',
    title: '国企vs互联网，我的选择和思考',
    content: `作为电气专业的学生，我面临过国企和互联网的选择。

我的背景：
- 985电气专业
- 拿到了国家电网和一家互联网公司的offer

国家电网：
优点：
- 工作稳定，铁饭碗
- 福利待遇好
- 工作压力相对小
- 对专业对口

缺点：
- 薪资相对较低
- 技术成长慢
- 晋升路径单一
- 地域限制大

互联网公司：
优点：
- 薪资高
- 技术成长快
- 氛围年轻
- 发展空间大

缺点：
- 工作强度大
- 不稳定
- 年龄焦虑
- 竞争激烈

我的选择：
最终选择了国家电网，原因：
1. 考虑到家庭因素，希望稳定
2. 对电气专业有感情
3. 不想承受太大的工作压力
4. 工作生活平衡更重要

建议：
没有最好的选择，只有最适合的选择。要根据自己的价值观、家庭情况、职业规划来做决定。`,
    tags: ['职业选择', '国企', '互联网', '职场感悟'],
    likes: 287,
    comments: 93,
    views: 3210,
    isAnonymous: false,
    createdAt: '2024-03-26T10:20:00Z',
    updatedAt: '2024-03-26T10:20:00Z',
  },
  {
    id: 'exp-7',
    authorId: '7',
    authorName: '孙浩',
    authorUniversity: '中国科学技术大学',
    authorMajor: '通信工程',
    type: '学习心得',
    title: '5G技术学习路线分享',
    content: `作为通信工程专业的学生，分享下我学习5G技术的路线。

基础知识：
1. 信号与系统
2. 数字信号处理
3. 通信原理
4. 移动通信

5G核心技术：
1. 大规模MIMO
   - 理论基础：天线阵列
   - 实践：波束赋形算法
   
2. 毫米波通信
   - 频谱特性
   - 传播模型
   - 覆盖规划

3. 网络切片
   - 虚拟化技术
   - SDN/NFV
   - 切片管理

4. 边缘计算
   - MEC架构
   - 低延迟应用
   - 计算卸载

学习资源：
1. 书籍：
   - 《5G移动通信系统》
   - 《大规模MIMO技术》
   
2. 在线课程：
   - Coursera上的移动通信课程
   - 华为5G在线培训
   
3. 论文：
   - IEEE Transaction on Communications
   - 3GPP标准文档

实践项目：
1. 仿真大规模MIMO系统
2. 实现简单的波束赋形算法
3. 搭建5G测试床

建议：
通信领域需要扎实的基础，同时要关注最新的技术发展。多动手实践，理论结合实际。`,
    tags: ['5G', '通信工程', '技术学习', '学习路线'],
    likes: 178,
    comments: 42,
    views: 1450,
    isAnonymous: false,
    createdAt: '2024-03-28T14:10:00Z',
    updatedAt: '2024-03-28T14:10:00Z',
  },
  {
    id: 'exp-8',
    authorId: '8',
    authorName: '周杰',
    authorUniversity: '南京大学',
    authorMajor: '人工智能',
    authorCompany: '商汤科技',
    type: '实习经历',
    title: '商汤科技CV算法实习初体验',
    content: `在商汤科技做了半年的CV算法实习，分享下这段经历。

项目介绍：
参与了一个人脸识别项目，主要做活体检测算法的优化。

工作内容：
1. 算法研究：
   - 调研最新论文
   - 复现SOTA方法
   - 设计改进方案

2. 数据处理：
   - 数据清洗和标注
   - 数据增强策略
   - 构建测试集

3. 模型训练：
   - 使用PyTorch框架
   - 调参和优化
   - 模型压缩和加速

4. 工程落地：
   - C++部署
   - 性能优化
   - 边缘设备适配

技术收获：
1. 深入理解了CNN原理
2. 掌握了模型优化技巧
3. 学会了从研究到工程的转化
4. 提升了工程能力

团队氛围：
- 技术氛围浓厚
- 定期技术分享
- 导师很负责
- 工作时间弹性

建议：
1. CV领域需要扎实的数学基础
2. 多读论文，保持敏感度
3. 重视工程能力，不只是调包
4. 多和前辈交流学习`,
    tags: ['商汤科技', '计算机视觉', '算法实习', 'AI'],
    likes: 245,
    comments: 56,
    views: 1780,
    isAnonymous: false,
    createdAt: '2024-03-30T09:50:00Z',
    updatedAt: '2024-03-30T09:50:00Z',
  },
  {
    id: 'exp-9',
    authorId: '9',
    authorName: '吴静',
    authorUniversity: '武汉大学',
    authorMajor: '数据科学',
    type: '学习心得',
    title: '数据科学入门：从Python到机器学习',
    content: `作为数据科学专业的大二学生，分享下我的学习路线。

第一阶段：Python基础（2个月）
1. 基本语法
2. 数据结构
3. 函数和模块
4. 面向对象编程

第二阶段：数据分析（3个月）
1. NumPy
   - 数组操作
   - 矩阵运算
   
2. Pandas
   - 数据清洗
   - 数据分析
   
3. Matplotlib/Seaborn
   - 数据可视化
   - 图表制作

第三阶段：机器学习（4个月）
1. 基础理论
   - 统计学基础
   - 线性代数
   - 机器学习原理

2. Scikit-learn
   - 分类算法
   - 回归算法
   - 聚类算法
   - 模型评估

3. 实战项目
   - Kaggle竞赛
   - 数据分析项目

第四阶段：进阶学习（持续）
1. 深度学习
2. 大数据技术
3. SQL数据库
4. 实际业务场景

学习资源推荐：
1. 书籍：
   - 《Python数据科学手册》
   - 《机器学习实战》
   
2. 在线课程：
   - Coursera的机器学习课程
   - Kaggle Learn

建议：
1. 循序渐进，打好基础
2. 多动手实践
3. 参加Kaggle竞赛
4. 关注业界动态`,
    tags: ['数据科学', 'Python', '机器学习', '学习路线'],
    likes: 198,
    comments: 47,
    views: 1620,
    isAnonymous: false,
    createdAt: '2024-04-01T11:25:00Z',
    updatedAt: '2024-04-01T11:25:00Z',
  },
  {
    id: 'exp-10',
    authorId: '10',
    authorName: '郑宇',
    authorUniversity: '华中科技大学',
    authorMajor: '网络安全',
    authorCompany: '奇安信',
    type: '项目经验',
    title: 'CTF竞赛经历分享：从入门到获奖',
    content: `分享下我参加CTF竞赛的经历，从零基础到获得省赛一等奖。

入门阶段：
1. 学习基础知识：
   - 计算机网络
   - 操作系统
   - Web开发
   - 逆向工程
   
2. 选择方向：
   我选择了Web安全方向，因为入门相对容易

3. 练习平台：
   - Bugku
   - CTFHub
   - 攻防世界

进阶阶段：
1. 系统学习：
   - OWASP Top 10漏洞
   - SQL注入
   - XSS攻击
   - CSRF攻击
   - 文件上传漏洞
   
2. 参加比赛：
   - 校内赛
   - 省赛
   - 一些线上赛

获奖经历：
今年参加了某省级CTF竞赛，获得一等奖。

比赛心得：
1. 团队协作很重要，每个人的专长不同
2. 时间管理，合理分配解题顺序
3. 心态要好，遇到难题不要慌
4. 多总结，建立自己的题库

建议：
1. 从一个方向入手，不要贪多
2. 多参加实战比赛
3. 关注安全社区的动态
4. 保持学习，技术更新很快`,
    tags: ['CTF', '网络安全', '竞赛经历', 'Web安全'],
    likes: 267,
    comments: 61,
    views: 2130,
    isAnonymous: false,
    createdAt: '2024-04-03T16:40:00Z',
    updatedAt: '2024-04-03T16:40:00Z',
  },
  {
    id: 'exp-11',
    authorId: '1',
    authorName: '张伟',
    authorUniversity: '北京航空航天大学',
    authorMajor: '计算机科学与技术',
    authorCompany: '字节跳动',
    type: '职场感悟',
    title: '在大厂实习的work-life balance',
    content: `在字节实习了三个月，说说对work-life balance的感受。

工作强度：
- 早上10点到公司
- 晚上9-10点下班
- 周末基本不加班
- 有时候项目上线会忙一些

优点：
1. 技术氛围好，成长快
2. 福利待遇不错
3. 同事都很nice
4. 弹性工作制

缺点：
1. 工作时间较长
2. 压力比较大
3. 竞争激烈

我的看法：
对于实习生来说，大厂的高强度工作可以接受，能学到很多东西。但长期来看，还是要考虑自己的身体和生活。

建议：
1. 学会时间管理，提高效率
2. 适度加班，不要透支身体
3. 保持学习，提升自己
4. 有自己的生活和爱好`,
    tags: ['字节跳动', '实习生活', 'work-life balance', '职场感悟'],
    likes: 189,
    comments: 52,
    views: 1890,
    isAnonymous: true,
    createdAt: '2024-04-05T13:15:00Z',
    updatedAt: '2024-04-05T13:15:00Z',
  },
  {
    id: 'exp-12',
    authorId: '2',
    authorName: '李明',
    authorUniversity: '清华大学',
    authorMajor: '软件工程',
    authorCompany: '腾讯',
    type: '面试经历',
    title: '腾讯TEG后端开发校招面经',
    content: `腾讯TEG（技术工程事业群）校招面试经验分享。

一面：
1. 自我介绍
2. 项目介绍（研究生项目）
3. Java基础：
   - HashMap实现原理
   - ConcurrentHashMap
   - JVM内存模型
   - 垃圾回收算法
4. 数据库：
   - MySQL索引原理
   - 事务隔离级别
   - MVCC机制
5. 网络：
   - TCP三次握手
   - HTTP/HTTPS区别
6. 算法：二叉树的序列化和反序列化

二面：
1. 项目深挖
2. 系统设计：设计一个短链接系统
3. 场景题：高并发场景下的缓存策略
4. 算法：LFU缓存实现

三面（总监面）：
1. 聊研究方向
2. 职业规划
3. 对腾讯的了解
4. 为什么选择TEG

HR面：
1. 薪资期望
2. 工作地点
3. 其他offer情况

最终拿到SP offer！

总结：
腾讯面试注重基础，一定要扎实。系统设计题要有清晰的思路，算法题中等难度。`,
    tags: ['腾讯', '校招', '后端开发', '面试经验'],
    likes: 223,
    comments: 48,
    views: 1980,
    isAnonymous: false,
    createdAt: '2024-04-07T10:30:00Z',
    updatedAt: '2024-04-07T10:30:00Z',
  },
  {
    id: 'exp-13',
    authorId: '3',
    authorName: '王芳',
    authorUniversity: '北京大学',
    authorMajor: '电子信息工程',
    authorCompany: '阿里巴巴',
    type: '实习经历',
    title: '阿里前端实习：从学校到职场的转变',
    content: `在阿里前端实习了三个月，分享下从学生到职场人的转变。

技术栈：
- React + TypeScript
- Ant Design
- 内部工具链

工作内容：
1. 业务开发：
   - 参与了几个业务模块的开发
   - 学会了大型项目的代码组织
   - 理解了业务价值

2. 技术提升：
   - 学会了性能优化
   - 掌握了代码review流程
   - 熟悉了CI/CD流程

3. 团队协作：
   - 参与需求评审
   - 与后端、UI协作
   - 学会了有效沟通

成长收获：
1. 技术能力大幅提升
2. 理解了工程化思维
3. 学会了团队协作
4. 对前端有了更深的认识

遇到的挑战：
1. 代码质量要求高
2. 业务理解需要时间
3. 与人沟通很重要

建议：
1. 在学校多做项目，积累经验
2. 学会提问，不懂就问
3. 注重代码质量，养成好习惯
4. 多和前辈交流学习`,
    tags: ['阿里巴巴', '前端开发', '实习经历', '职场成长'],
    likes: 201,
    comments: 44,
    views: 1670,
    isAnonymous: false,
    createdAt: '2024-04-09T15:20:00Z',
    updatedAt: '2024-04-09T15:20:00Z',
  },
  {
    id: 'exp-14',
    authorId: '5',
    authorName: '陈欣',
    authorUniversity: '浙江大学',
    authorMajor: '自动化',
    authorCompany: '华为',
    type: '项目经验',
    title: '物联网项目：智能家居系统设计',
    content: `分享一个我做的智能家居系统项目，从设计到实现。

项目背景：
作为课程设计，设计并实现了一个简易的智能家居系统。

系统架构：
1. 硬件层：
   - STM32单片机
   - 各种传感器（温湿度、光照、烟雾）
   - 执行器（继电器、LED）
   
2. 通信层：
   - ESP8266 WiFi模块
   - MQTT协议
   - 阿里云IoT平台
   
3. 软件层：
   - 后端：Node.js + Express
   - 前端：React + Ant Design
   - 数据库：MySQL + Redis

功能实现：
1. 环境监测
2. 远程控制
3. 自动化场景
4. 历史数据查询
5. 报警推送

技术难点：
1. 嵌入式开发
2. 实时数据传输
3. 前后端通信
4. 数据库设计

收获：
1. 系统性思维
2. 全栈开发能力
3. 硬件编程经验
4. 项目管理能力

代码开源在GitHub上，欢迎交流。`,
    tags: ['物联网', '智能家居', 'STM32', '项目经验'],
    likes: 176,
    comments: 38,
    views: 1340,
    isAnonymous: false,
    createdAt: '2024-04-11T11:45:00Z',
    updatedAt: '2024-04-11T11:45:00Z',
  },
  {
    id: 'exp-15',
    authorId: '8',
    authorName: '周杰',
    authorUniversity: '南京大学',
    authorMajor: '人工智能',
    authorCompany: '商汤科技',
    type: '面试经历',
    title: 'AI算法岗面试：论文、代码、数学全考察',
    content: `AI算法岗面试经历分享，强度真的很大。

一面：
1. 自我介绍
2. 论文介绍（研究生论文）
3. 深度学习基础：
   - CNN原理
   - RNN/LSTM
   - Attention机制
   - Transformer架构
4. 数学推导：
   - 反向传播推导
   - 梯度下降公式
   - Softmax推导
5. 编程：实现一个简单的CNN

二面：
1. 论文深挖：
   - 创新点在哪里
   - 和SOTA方法对比
   - 实验设计
   - 局限性讨论
2. 算法题：LeetCode困难题，字符串匹配
3. 系统设计：设计一个图像检索系统

三面（总监面）：
1. 研究方向讨论
2. 业界最新进展
3. 职业规划
4. 对公司的了解

HR面：
常规问题

最终拿到offer！

总结：
AI算法岗面试非常注重基础，论文要讲清楚，数学推导要熟练，编程能力要强。建议多准备，打好基础。`,
    tags: ['AI算法', '面试经验', '深度学习', '商汤科技'],
    likes: 234,
    comments: 55,
    views: 1890,
    isAnonymous: false,
    createdAt: '2024-04-13T14:30:00Z',
    updatedAt: '2024-04-13T14:30:00Z',
  },
];

export const mockComments: Comment[] = [
  {
    id: 'comment-1',
    experienceId: 'exp-1',
    authorId: '2',
    authorName: '李明',
    content: '感谢分享！请问算法题是什么类型的？',
    likes: 12,
    createdAt: '2024-03-15T11:30:00Z',
  },
  {
    id: 'comment-2',
    experienceId: 'exp-1',
    authorId: '1',
    authorName: '张伟',
    content: '二叉树层次遍历和最长公共子序列',
    likes: 8,
    createdAt: '2024-03-15T12:00:00Z',
  },
  {
    id: 'comment-3',
    experienceId: 'exp-2',
    authorId: '3',
    authorName: '王芳',
    content: '太棒了！我也想做AI方向的实习',
    likes: 15,
    createdAt: '2024-03-18T15:00:00Z',
  },
];

export const getExperiencesByType = (type: Experience['type']): Experience[] => {
  return mockExperiences.filter((exp) => exp.type === type);
};

export const getExperienceById = (id: string): Experience | undefined => {
  return mockExperiences.find((exp) => exp.id === id);
};

export const getCommentsByExperienceId = (experienceId: string): Comment[] => {
  return mockComments.filter((comment) => comment.experienceId === experienceId);
};
