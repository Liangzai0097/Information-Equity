import { View, Input, Button, Checkbox } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import SchoolSelector from '../../components/user/SchoolSelector';
import { ROUTES } from '../../../../shared/constants';
import './register.scss';

const MAJORS = [
  '计算机科学与技术',
  '软件工程',
  '信息安全',
  '人工智能',
  '数据科学与大数据技术',
  '物联网工程',
  '电子信息工程',
  '通信工程',
  '自动化',
  '电气工程及其自动化',
  '机械工程',
  '土木工程',
  '化学工程与工艺',
  '材料科学与工程',
  '生物医学工程',
];

const INTEREST_CATEGORIES = [
  '人工智能',
  '前端开发',
  '后端开发',
  '移动开发',
  '数据分析',
  '网络安全',
  '云计算',
  '区块链',
  '物联网',
  '嵌入式开发',
];

export default function Register() {
  const [formData, setFormData] = useState({
    studentId: '',
    email: '',
    password: '',
    confirmPassword: '',
    school: '',
    major: '',
    grade: 1,
    interests: [] as string[],
    agreeTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string | number | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSchoolChange = (school: string) => {
    setFormData({ ...formData, school });
  };

  const handleInterestToggle = (interest: string) => {
    const interests = formData.interests.includes(interest)
      ? formData.interests.filter((i) => i !== interest)
      : [...formData.interests, interest];
    setFormData({ ...formData, interests });
  };

  const validateForm = () => {
    if (!formData.studentId) {
      Taro.showToast({ title: '请输入学号', icon: 'none' });
      return false;
    }

    if (!formData.email) {
      Taro.showToast({ title: '请输入邮箱', icon: 'none' });
      return false;
    }

    if (!formData.email.includes('@')) {
      Taro.showToast({ title: '请输入正确的邮箱格式', icon: 'none' });
      return false;
    }

    if (!formData.password) {
      Taro.showToast({ title: '请输入密码', icon: 'none' });
      return false;
    }

    if (formData.password.length < 6) {
      Taro.showToast({ title: '密码至少6位', icon: 'none' });
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      Taro.showToast({ title: '两次密码不一致', icon: 'none' });
      return false;
    }

    if (!formData.school) {
      Taro.showToast({ title: '请选择学校', icon: 'none' });
      return false;
    }

    if (!formData.agreeTerms) {
      Taro.showToast({ title: '请同意用户协议', icon: 'none' });
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    Taro.showToast({
      title: '注册成功',
      icon: 'success',
    });

    setIsLoading(false);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    Taro.reLaunch({
      url: ROUTES.PROFILE,
    });
  };

  return (
    <View className="register-page">
      <View className="register-header">
        <View className="header-title">创建账号</View>
        <View className="header-subtitle">加入信息平权平台，开启职业之旅</View>
      </View>

      <View className="register-form">
        <View className="form-section">
          <View className="form-section__title">账号信息</View>

          <View className="form-item">
            <View className="form-item__label">学号</View>
            <Input
              className="form-input"
              placeholder="请输入学号"
              type="text"
              value={formData.studentId}
              onInput={(e) => handleInputChange('studentId', e.detail.value)}
            />
          </View>

          <View className="form-item">
            <View className="form-item__label">邮箱</View>
            <Input
              className="form-input"
              placeholder="请输入学校邮箱"
              type="text"
              value={formData.email}
              onInput={(e) => handleInputChange('email', e.detail.value)}
            />
          </View>

          <View className="form-item">
            <View className="form-item__label">密码</View>
            <Input
              className="form-input"
              placeholder="至少6位密码"
              password
              value={formData.password}
              onInput={(e) => handleInputChange('password', e.detail.value)}
            />
          </View>

          <View className="form-item">
            <View className="form-item__label">确认密码</View>
            <Input
              className="form-input"
              placeholder="请再次输入密码"
              password
              value={formData.confirmPassword}
              onInput={(e) => handleInputChange('confirmPassword', e.detail.value)}
            />
          </View>
        </View>

        <View className="form-section">
          <View className="form-section__title">个人信息</View>

          <View className="form-item">
            <View className="form-item__label">学校</View>
            <SchoolSelector
              value={formData.school}
              onChange={handleSchoolChange}
              placeholder="请选择学校"
            />
          </View>

          <View className="form-item">
            <View className="form-item__label">专业</View>
            <View className="form-item__picker">
              <View className="picker-selector">
                <View
                  className={`picker-selector__value ${!formData.major ? 'picker-selector__value--placeholder' : ''}`}
                >
                  {formData.major || '请选择专业'}
                </View>
                <View className="picker-selector__arrow">▼</View>
              </View>
            </View>
          </View>

          <View className="form-item">
            <View className="form-item__label">年级</View>
            <View className="grade-selector">
              {[1, 2, 3, 4].map((grade) => (
                <View
                  key={grade}
                  className={`grade-option ${formData.grade === grade ? 'grade-option--active' : ''}`}
                  onClick={() => handleInputChange('grade', grade)}
                >
                  {grade}年级
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="form-section">
          <View className="form-section__title">兴趣方向（选填）</View>
          <View className="interest-selector">
            {INTEREST_CATEGORIES.map((interest) => (
              <View
                key={interest}
                className={`interest-option ${
                  formData.interests.includes(interest) ? 'interest-option--active' : ''
                }`}
                onClick={() => handleInterestToggle(interest)}
              >
                {interest}
              </View>
            ))}
          </View>
        </View>

        <View className="terms-section">
          <Checkbox
            checked={formData.agreeTerms}
            onChange={(e) => handleInputChange('agreeTerms', e.detail.value)}
            color="#2196f3"
          />
          <View className="terms-text">
            我已阅读并同意
            <View className="terms-link">《用户协议》</View>和
            <View className="terms-link">《隐私政策》</View>
          </View>
        </View>

        <Button
          className="submit-button"
          loading={isLoading}
          disabled={isLoading}
          onClick={handleSubmit}
        >
          注册
        </Button>
      </View>
    </View>
  );
}
