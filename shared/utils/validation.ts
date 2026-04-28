export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateEmail(email: string): ValidationResult {
  const errors: Record<string, string> = {};

  if (!email) {
    errors.email = '邮箱不能为空';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = '邮箱格式不正确';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePassword(password: string): ValidationResult {
  const errors: Record<string, string> = {};

  if (!password) {
    errors.password = '密码不能为空';
  } else if (password.length < 8) {
    errors.password = '密码长度至少8位';
  } else if (!/(?=.*[a-z])/.test(password)) {
    errors.password = '密码需包含小写字母';
  } else if (!/(?=.*[A-Z])/.test(password)) {
    errors.password = '密码需包含大写字母';
  } else if (!/(?=.*\d)/.test(password)) {
    errors.password = '密码需包含数字';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateStudentId(studentId: string): ValidationResult {
  const errors: Record<string, string> = {};

  if (!studentId) {
    errors.studentId = '学号不能为空';
  } else if (!/^\d{8,12}$/.test(studentId)) {
    errors.studentId = '学号格式不正确（8-12位数字）';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateSchool(school: string): ValidationResult {
  const errors: Record<string, string> = {};

  if (!school || school.trim().length === 0) {
    errors.school = '学校不能为空';
  } else if (school.length > 50) {
    errors.school = '学校名称过长';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateMajor(major: string): ValidationResult {
  const errors: Record<string, string> = {};

  if (!major || major.trim().length === 0) {
    errors.major = '专业不能为空';
  } else if (major.length > 50) {
    errors.major = '专业名称过长';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateGrade(grade: number): ValidationResult {
  const errors: Record<string, string> = {};

  if (!grade || grade < 1 || grade > 4) {
    errors.grade = '年级必须为1-4';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegisterForm(data: {
  studentId: string;
  email: string;
  password: string;
  school: string;
  major: string;
  grade: number;
}): ValidationResult {
  const errors: Record<string, string> = {};

  const studentIdResult = validateStudentId(data.studentId);
  const emailResult = validateEmail(data.email);
  const passwordResult = validatePassword(data.password);
  const schoolResult = validateSchool(data.school);
  const majorResult = validateMajor(data.major);
  const gradeResult = validateGrade(data.grade);

  Object.assign(
    errors,
    studentIdResult.errors,
    emailResult.errors,
    passwordResult.errors,
    schoolResult.errors,
    majorResult.errors,
    gradeResult.errors
  );

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateExperienceForm(data: {
  type: string;
  company: string;
  position: string;
  content: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.type) {
    errors.type = '请选择经验类型';
  }

  if (!data.company || data.company.trim().length === 0) {
    errors.company = '公司名称不能为空';
  } else if (data.company.length > 50) {
    errors.company = '公司名称过长';
  }

  if (!data.position || data.position.trim().length === 0) {
    errors.position = '职位名称不能为空';
  } else if (data.position.length > 50) {
    errors.position = '职位名称过长';
  }

  if (!data.content || data.content.trim().length === 0) {
    errors.content = '内容不能为空';
  } else if (data.content.length < 50) {
    errors.content = '内容至少50字';
  } else if (data.content.length > 5000) {
    errors.content = '内容不能超过5000字';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

export function sanitizeObject<T extends Record<string, any>>(obj: T): T {
  const sanitized = {} as T;

  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      sanitized[key] = sanitizeInput(obj[key]) as T[Extract<keyof T, string>];
    } else {
      sanitized[key] = obj[key];
    }
  }

  return sanitized;
}
