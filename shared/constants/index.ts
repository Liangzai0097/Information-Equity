export const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://api.infoequity.com"
    : "http://localhost:3001";

export const ROUTES = {
  HOME: "/",
  SKILLS: "/skills",
  EXPERIENCES: "/experiences",
  PROFILE: "/profile",
  LOGIN: "/login",
  REGISTER: "/register",
} as const;

export const SKILL_CATEGORIES = [
  "编程技能",
  "产品设计",
  "项目管理",
  "数据分析",
  "人工智能",
  "前端开发",
  "后端开发",
  "移动开发",
  "测试",
  "运维",
] as const;

export const EXPERIENCE_TYPES = [
  { value: "internship", label: "实习经历" },
  { value: "job", label: "工作经历" },
  { value: "interview", label: "面试经验" },
  { value: "study", label: "学习经验" },
] as const;

export const GRADES = [
  { value: 1, label: "大一" },
  { value: 2, label: "大二" },
  { value: 3, label: "大三" },
  { value: 4, label: "大四" },
] as const;

export const CHINESE_TECH_COMPANIES = [
  "字节跳动",
  "腾讯",
  "阿里巴巴",
  "华为",
  "美团",
  "京东",
  "百度",
  "小米",
  "网易",
  "拼多多",
  "快手",
  "滴滴",
];

export const PAGE_SIZE = 10;
export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const SUPPORTED_IMAGE_FORMATS = ["jpg", "jpeg", "png", "gif"];
