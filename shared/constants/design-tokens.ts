/**
 * Design Tokens - 信息平权平台设计令牌
 *
 * 统一的设计系统基础，用于Web前端和小程序
 * 目标用户：中国工科大学生（18-25岁）
 * 品牌调性：专业、可信赖、亲和
 * 主色调：蓝色（代表信任与专业）
 */

// ============================================================================
// COLOR PALETTE
// ============================================================================

/**
 * Primary Colors - 主色调（蓝色系）
 * 用途：品牌标识、主要按钮、重要链接、导航高亮
 * 情感：信任、专业、稳定、科技感
 */
export const primaryColors = {
  50: "#e3f2fd", // 最浅 - 用于背景、hover状态
  100: "#bbdefb", // 浅色背景
  200: "#90caf9", // 边框、分割线
  300: "#64b5f6", // 次要元素
  400: "#42a5f5", // 图标、装饰元素
  500: "#2196f3", // 主色 - 品牌标准色
  600: "#1e88e5", // 主要按钮hover
  700: "#1976d2", // 主要按钮active
  800: "#1565c0", // 深色背景、文字
  900: "#0d47a1", // 最深 - 用于强调
} as const;

/**
 * Secondary Colors - 辅助色（橙色系）
 * 用途：次要按钮、标签、徽章、特殊高亮
 * 情感：活力、积极、温暖
 */
export const secondaryColors = {
  50: "#fff3e0", // 最浅背景
  100: "#ffe0b2", // 浅色背景
  200: "#ffcc80", // 边框
  300: "#ffb74d", // 次要元素
  400: "#ffa726", // 图标
  500: "#ff9800", // 辅助色标准
  600: "#fb8c00", // hover状态
  700: "#f57c00", // active状态
  800: "#ef6c00", // 深色
  900: "#e65100", // 最深
} as const;

/**
 * Neutral Colors - 中性色（灰度系统）
 * 用途：文字、背景、边框、分割线
 * 注意：保持与主色的对比度，确保可读性
 */
export const neutralColors = {
  50: "#fafafa", // 页面背景
  100: "#f5f5f5", // 卡片背景
  200: "#eeeeee", // 分割线、禁用背景
  300: "#e0e0e0", // 边框
  400: "#bdbdbd", // 禁用文字、图标
  500: "#9e9e9e", // 占位符文字
  600: "#757575", // 次要文字
  700: "#616161", // 正文文字
  800: "#424242", // 标题文字
  900: "#212121", // 最深文字
} as const;

/**
 * Success Colors - 成功状态色（绿色系）
 * 用途：成功提示、完成状态、正向反馈
 */
export const successColors = {
  50: "#e8f5e9", // 成功背景
  100: "#c8e6c9", // 浅色背景
  200: "#a5d6a7", // 边框
  300: "#81c784", // 次要元素
  400: "#66bb6a", // 图标
  500: "#4caf50", // 成功色标准
  600: "#43a047", // hover
  700: "#388e3c", // active
  800: "#2e7d32", // 深色
  900: "#1b5e20", // 最深
} as const;

/**
 * Warning Colors - 警告状态色（黄色系）
 * 用途：警告提示、注意事项、待处理状态
 */
export const warningColors = {
  50: "#fffde7", // 警告背景
  100: "#fff9c4", // 浅色背景
  200: "#fff59d", // 边框
  300: "#fff176", // 次要元素
  400: "#ffee58", // 图标
  500: "#ffeb3b", // 警告色标准
  600: "#fdd835", // hover
  700: "#fbc02d", // active
  800: "#f9a825", // 深色
  900: "#f57f17", // 最深
} as const;

/**
 * Error Colors - 错误状态色（红色系）
 * 用途：错误提示、删除操作、紧急状态
 */
export const errorColors = {
  50: "#ffebee", // 错误背景
  100: "#ffcdd2", // 浅色背景
  200: "#ef9a9a", // 边框
  300: "#e57373", // 次要元素
  400: "#ef5350", // 图标
  500: "#f44336", // 错误色标准
  600: "#e53935", // hover
  700: "#d32f2f", // active
  800: "#c62828", // 深色
  900: "#b71c1c", // 最深
} as const;

/**
 * Info Colors - 信息状态色（蓝色系，与主色协调）
 * 用途：信息提示、帮助说明
 */
export const infoColors = {
  50: "#e1f5fe", // 信息背景
  100: "#b3e5fc", // 浅色背景
  200: "#81d4fa", // 边框
  300: "#4fc3f7", // 次要元素
  400: "#29b6f6", // 图标
  500: "#03a9f4", // 信息色标准
  600: "#039be5", // hover
  700: "#0288d1", // active
  800: "#0277bd", // 深色
  900: "#01579b", // 最深
} as const;

/**
 * Background Colors - 背景色系统
 * 用途：页面背景、容器背景、特殊区域背景
 */
export const backgroundColors = {
  white: "#ffffff",
  primary: "#fafafa", // 主背景
  secondary: "#f5f5f5", // 次级背景
  tertiary: "#eeeeee", // 三级背景
  dark: "#1a1a2e", // 深色背景（未来暗黑模式）
  card: "#ffffff", // 卡片背景
  overlay: "rgba(0, 0, 0, 0.5)", // 遮罩层
} as const;

/**
 * Text Colors - 文字色系统
 * 用途：标题、正文、次要文字、链接等
 */
export const textColors = {
  primary: "#212121", // 主要文字
  secondary: "#616161", // 次要文字
  tertiary: "#9e9e9e", // 三级文字
  disabled: "#bdbdbd", // 禁用文字
  inverse: "#ffffff", // 反色文字（深色背景上）
  link: "#2196f3", // 链接文字
  "link-hover": "#1976d2", // 链接hover
} as const;

/**
 * Border Colors - 边框色系统
 * 用途：卡片边框、分割线、输入框边框
 */
export const borderColors = {
  primary: "#e0e0e0", // 主边框
  secondary: "#eeeeee", // 次级边框
  light: "#f5f5f5", // 浅色边框
  dark: "#bdbdbd", // 深色边框
  focus: "#2196f3", // 聚焦边框
} as const;

// ============================================================================
// TYPOGRAPHY SCALE
// ============================================================================

/**
 * Font Family - 字体系统
 * 中文字体优先考虑阅读体验，英文使用系统字体
 */
export const fontFamily = {
  sans: [
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "PingFang SC",
    "Hiragino Sans GB",
    "Microsoft YaHei",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ].join(", "),
  mono: [
    "SF Mono",
    "Monaco",
    "Consolas",
    "Liberation Mono",
    "Courier New",
    "monospace",
  ].join(", "),
  display: [
    "PingFang SC",
    "Hiragino Sans GB",
    "Microsoft YaHei",
    "sans-serif",
  ].join(", "), // 用于标题的显示字体
} as const;

/**
 * Font Size Scale - 字号比例系统
 * 基于等比数列，比例约为 1.25 (Major Third)
 * 基准值：16px（浏览器默认）
 */
export const fontSize = {
  xs: "0.75rem", // 12px - 辅助文字、标签
  sm: "0.875rem", // 14px - 次要文字
  base: "1rem", // 16px - 正文基准
  md: "1.125rem", // 18px - 大号正文
  lg: "1.25rem", // 20px - 小标题
  xl: "1.5rem", // 24px - 标题
  "2xl": "1.875rem", // 30px - 大标题
  "3xl": "2.25rem", // 36px - 超大标题
  "4xl": "3rem", // 48px - 特大标题
  "5xl": "3.75rem", // 60px - 巨型标题
} as const;

/**
 * Font Weight - 字重系统
 */
export const fontWeight = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400, // 正文基准
  medium: 500, // 强调文字
  semibold: 600, // 小标题
  bold: 700, // 标题
  extrabold: 800,
  black: 900,
} as const;

/**
 * Line Height - 行高系统
 * 基于可读性优化
 */
export const lineHeight = {
  none: "1", // 紧凑排版
  tight: "1.25", // 标题
  snug: "1.375", // 小标题
  normal: "1.5", // 正文基准
  relaxed: "1.625", // 宽松正文
  loose: "2", // 超宽松
} as const;

/**
 * Letter Spacing - 字间距
 */
export const letterSpacing = {
  tighter: "-0.05em",
  tight: "-0.025em",
  normal: "0em",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em",
} as const;

// ============================================================================
// SPACING SCALE
// ============================================================================

/**
 * Spacing Scale - 间距比例系统
 * 基准：4px (0.25rem)
 * 用于：margin, padding, gap
 */
export const spacing = {
  px: "1px",
  0: "0",
  0.5: "0.125rem", // 2px
  1: "0.25rem", // 4px - 最小单位
  1.5: "0.375rem", // 6px
  2: "0.5rem", // 8px
  2.5: "0.625rem", // 10px
  3: "0.75rem", // 12px
  3.5: "0.875rem", // 14px
  4: "1rem", // 16px - 基准
  5: "1.25rem", // 20px
  6: "1.5rem", // 24px
  7: "1.75rem", // 28px
  8: "2rem", // 32px
  9: "2.25rem", // 36px
  10: "2.5rem", // 40px
  11: "2.75rem", // 44px
  12: "3rem", // 48px
  14: "3.5rem", // 56px
  16: "4rem", // 64px
  20: "5rem", // 80px
  24: "6rem", // 96px
  28: "7rem", // 112px
  32: "8rem", // 128px
  36: "9rem", // 144px
  40: "10rem", // 160px
  44: "11rem", // 176px
  48: "12rem", // 192px
  52: "13rem", // 208px
  56: "14rem", // 224px
  60: "15rem", // 240px
  64: "16rem", // 256px
  72: "18rem", // 288px
  80: "20rem", // 320px
  96: "24rem", // 384px
} as const;

// ============================================================================
// BORDER RADIUS
// ============================================================================

/**
 * Border Radius Scale - 圆角系统
 * 风格：现代、友好、不过于尖锐
 */
export const borderRadius = {
  none: "0",
  sm: "0.125rem", // 2px - 微圆角
  DEFAULT: "0.25rem", // 4px - 默认
  md: "0.375rem", // 6px - 中等
  lg: "0.5rem", // 8px - 大圆角
  xl: "0.75rem", // 12px - 超大
  "2xl": "1rem", // 16px - 卡片
  "3xl": "1.5rem", // 24px - 大卡片
  full: "9999px", // 完全圆形
} as const;

// ============================================================================
// SHADOWS
// ============================================================================

/**
 * Box Shadow Scale - 阴影系统
 * 用于营造层次感和深度
 */
export const boxShadow = {
  none: "none",
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", // 微阴影
  DEFAULT: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)", // 默认
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)", // 中等
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)", // 大阴影
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", // 超大
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)", // 巨大
  inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)", // 内阴影

  // 自定义阴影 - 更柔和现代的风格
  soft: "0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)",
  medium:
    "0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 25px -5px rgba(0, 0, 0, 0.04)",
  large:
    "0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 40px -15px rgba(0, 0, 0, 0.1)",
  card: "0 2px 8px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.08)", // 卡片专用
  button: "0 2px 4px rgba(0, 0, 0, 0.1)", // 按钮阴影
} as const;

// ============================================================================
// Z-INDEX SCALE
// ============================================================================

/**
 * Z-Index Scale - 层级系统
 * 统一管理元素的堆叠顺序
 */
export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

// ============================================================================
// BREAKPOINTS
// ============================================================================

/**
 * Breakpoints - 响应式断点
 * 用于响应式设计
 */
export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ============================================================================
// TRANSITIONS
// ============================================================================

/**
 * Transition Duration - 过渡时长
 */
export const transitionDuration = {
  fastest: "75ms",
  faster: "100ms",
  fast: "150ms",
  normal: "200ms",
  slow: "300ms",
  slower: "400ms",
  slowest: "500ms",
} as const;

/**
 * Transition Timing Function - 缓动函数
 */
export const transitionTiming = {
  linear: "linear",
  in: "cubic-bezier(0.4, 0, 1, 1)",
  out: "cubic-bezier(0, 0, 0.2, 1)",
  "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
  bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
} as const;

// ============================================================================
// COMPLETE DESIGN TOKENS EXPORT
// ============================================================================

export const designTokens = {
  colors: {
    primary: primaryColors,
    secondary: secondaryColors,
    neutral: neutralColors,
    success: successColors,
    warning: warningColors,
    error: errorColors,
    info: infoColors,
    background: backgroundColors,
    text: textColors,
    border: borderColors,
  },
  typography: {
    fontFamily,
    fontSize,
    fontWeight,
    lineHeight,
    letterSpacing,
  },
  spacing,
  borderRadius,
  boxShadow,
  zIndex,
  breakpoints,
  transitions: {
    duration: transitionDuration,
    timing: transitionTiming,
  },
} as const;

export default designTokens;
