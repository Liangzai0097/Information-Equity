// Mock user data - Chinese university context

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  university: string;
  major: string;
  grade: string;
  company?: string;
  position?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends User {
  skills: string[];
  interests: string[];
  careerGoal?: string;
  following: number;
  followers: number;
  posts: number;
}

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'zhangwei@buaa.edu.cn',
    username: '张伟',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangwei',
    university: '北京航空航天大学',
    major: '计算机科学与技术',
    grade: '大三',
    company: '字节跳动',
    position: '后端开发实习生',
    bio: '热爱编程，专注于分布式系统研究',
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-03-20T10:30:00Z',
  },
  {
    id: '2',
    email: 'liming@tsinghua.edu.cn',
    username: '李明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=liming',
    university: '清华大学',
    major: '软件工程',
    grade: '研二',
    company: '腾讯',
    position: '算法工程师',
    bio: '机器学习方向，关注自然语言处理',
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-03-22T14:20:00Z',
  },
  {
    id: '3',
    email: 'wangfang@pku.edu.cn',
    username: '王芳',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangfang',
    university: '北京大学',
    major: '电子信息工程',
    grade: '大四',
    company: '阿里巴巴',
    position: '前端开发工程师',
    bio: '前端技术栈全面，热爱开源',
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-03-25T16:45:00Z',
  },
  {
    id: '4',
    email: 'zhaolei@hit.edu.cn',
    username: '赵磊',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaolei',
    university: '哈尔滨工业大学',
    major: '机械工程',
    grade: '大三',
    bio: '智能制造方向，对工业互联网感兴趣',
    createdAt: '2024-02-10T11:00:00Z',
    updatedAt: '2024-03-18T09:15:00Z',
  },
  {
    id: '5',
    email: 'chenxin@zju.edu.cn',
    username: '陈欣',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chenxin',
    university: '浙江大学',
    major: '自动化',
    grade: '研一',
    company: '华为',
    position: '嵌入式开发实习生',
    bio: '嵌入式系统爱好者，熟悉RTOS',
    createdAt: '2024-02-15T12:00:00Z',
    updatedAt: '2024-03-28T11:30:00Z',
  },
  {
    id: '6',
    email: 'liuyang@sjtu.edu.cn',
    username: '刘洋',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=liuyang',
    university: '上海交通大学',
    major: '电气工程及其自动化',
    grade: '大四',
    company: '国家电网',
    position: '电气工程师',
    bio: '电力系统方向，准备考研',
    createdAt: '2024-02-20T13:00:00Z',
    updatedAt: '2024-03-30T08:45:00Z',
  },
  {
    id: '7',
    email: 'sunhao@ustc.edu.cn',
    username: '孙浩',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunhao',
    university: '中国科学技术大学',
    major: '通信工程',
    grade: '大三',
    bio: '5G技术研究者，对物联网感兴趣',
    createdAt: '2024-02-25T14:00:00Z',
    updatedAt: '2024-03-27T15:20:00Z',
  },
  {
    id: '8',
    email: 'zhoujie@nju.edu.cn',
    username: '周杰',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhoujie',
    university: '南京大学',
    major: '人工智能',
    grade: '研三',
    company: '商汤科技',
    position: '计算机视觉工程师',
    bio: '深度学习方向，CV领域研究者',
    createdAt: '2024-03-01T15:00:00Z',
    updatedAt: '2024-03-29T17:10:00Z',
  },
  {
    id: '9',
    email: 'wujing@whu.edu.cn',
    username: '吴静',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wujing',
    university: '武汉大学',
    major: '数据科学',
    grade: '大二',
    bio: '数据分析新手，学习Python和SQL',
    createdAt: '2024-03-05T16:00:00Z',
    updatedAt: '2024-03-31T12:30:00Z',
  },
  {
    id: '10',
    email: 'zhengyu@hust.edu.cn',
    username: '郑宇',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhengyu',
    university: '华中科技大学',
    major: '网络安全',
    grade: '大三',
    company: '奇安信',
    position: '安全工程师实习生',
    bio: '网络安全方向，CTF爱好者',
    createdAt: '2024-03-10T17:00:00Z',
    updatedAt: '2024-04-01T14:50:00Z',
  },
];

export const mockUserProfile: UserProfile = {
  ...mockUsers[0],
  skills: ['Java', 'Spring Boot', 'MySQL', 'Redis', 'Docker'],
  interests: ['分布式系统', '微服务架构', '云计算'],
  careerGoal: '成为资深后端架构师',
  following: 45,
  followers: 128,
  posts: 15,
};

export const currentUser = mockUsers[0];
