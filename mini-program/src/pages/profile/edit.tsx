import { View, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import UserAvatar from '../../components/user/UserAvatar';
import SchoolSelector from '../../components/user/SchoolSelector';
import './edit.scss';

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

const mockUserData = {
  school: '清华大学',
  major: '计算机科学与技术',
  grade: 3,
  interests: ['人工智能', '后端开发'],
  skills: ['Python', 'Java', 'MySQL'],
  avatar: 'https://via.placeholder.com/150',
  name: '张同学',
};

export default function EditProfile() {
  const [formData, setFormData] = useState(mockUserData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAvatarChange = () => {
    Taro.showToast({
      title: '头像修改功能（UI演示）',
      icon: 'none',
    });
  };

  const handleSchoolChange = (school: string) => {
    setFormData({ ...formData, school });
  };

  const handleMajorChange = (major: string) => {
    setFormData({ ...formData, major });
  };

  const handleGradeChange = (grade: number) => {
    setFormData({ ...formData, grade });
  };

  const handleInterestToggle = (interest: string) => {
    const interests = formData.interests.includes(interest)
      ? formData.interests.filter((i) => i !== interest)
      : [...formData.interests, interest];
    setFormData({ ...formData, interests });
  };

  const handleSkillsChange = (skills: string) => {
    const skillArray = skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setFormData({ ...formData, skills: skillArray });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Mock save
    await new Promise((resolve) => setTimeout(resolve, 1000));

    Taro.showToast({
      title: '保存成功',
      icon: 'success',
    });

    setIsSubmitting(false);

    setTimeout(() => {
      Taro.navigateBack();
    }, 1500);
  };

  return (
    <View className="edit-profile-page">
      <View className="edit-header">
        <UserAvatar
          avatar={formData.avatar}
          name={formData.name}
          size="lg"
          editable
          onEdit={handleAvatarChange}
        />
        <View className="edit-tip">点击修改头像</View>
      </View>

      <View className="edit-form">
        <View className="form-section">
          <View className="form-section__title">基本信息</View>

          <View className="form-item">
            <View className="form-item__label">学校</View>
            <SchoolSelector value={formData.school} onChange={handleSchoolChange} />
          </View>

          <View className="form-item">
            <View className="form-item__label">专业</View>
            <View className="form-item__picker">
              <View className="picker-selector">
                <View className="picker-selector__value">{formData.major}</View>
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
                  onClick={() => handleGradeChange(grade)}
                >
                  {grade}年级
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="form-section">
          <View className="form-section__title">兴趣方向</View>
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

        <View className="form-section">
          <View className="form-section__title">技能标签</View>
          <View className="form-item">
            <Input
              className="form-input"
              placeholder="多个技能用逗号分隔，如：Python, Java, MySQL"
              value={formData.skills.join(', ')}
              onInput={(e) => handleSkillsChange(e.detail.value)}
            />
          </View>
          <View className="skill-tags">
            {formData.skills.map((skill, index) => (
              <View key={index} className="skill-tag">
                {skill}
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className="edit-footer">
        <Button
          className="submit-button"
          loading={isSubmitting}
          disabled={isSubmitting}
          onClick={handleSubmit}
        >
          保存修改
        </Button>
      </View>
    </View>
  );
}
