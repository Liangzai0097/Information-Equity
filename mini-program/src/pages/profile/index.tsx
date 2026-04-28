import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import UserAvatar from '../../components/user/UserAvatar';
import InfoItem from '../../components/user/InfoItem';
import ExperienceCardMini from '../../components/common/ExperienceCardMini';
import { ROUTES } from '../../../../shared/constants';
import './index.scss';

const mockUser = {
  id: '1',
  studentId: '2021001',
  email: 'student@tsinghua.edu.cn',
  school: '清华大学',
  major: '计算机科学与技术',
  grade: 3,
  interests: ['人工智能', '后端开发'],
  skills: ['Python', 'Java', 'MySQL', 'TensorFlow', 'Docker'],
  avatar: 'https://via.placeholder.com/150',
  name: '张同学',
};

const mockExperiences = [
  {
    id: '1',
    authorId: '1',
    author: { name: '张同学', school: '清华大学' },
    type: 'internship' as const,
    company: '字节跳动',
    position: '后端开发实习生',
    content: '在字节跳动的实习经历让我深刻理解了大规模分布式系统的设计理念。',
    tags: ['后端', 'Python', '分布式系统'],
    verificationStatus: 'approved' as const,
    likesCount: 128,
    commentsCount: 23,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    authorId: '1',
    author: { name: '张同学', school: '清华大学' },
    type: 'interview' as const,
    company: '阿里巴巴',
    position: '算法工程师',
    content: '分享一下阿里的算法面试经验，重点考察了机器学习和算法设计能力。',
    tags: ['算法', '机器学习', '面试'],
    verificationStatus: 'approved' as const,
    likesCount: 89,
    commentsCount: 15,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
  },
];

export default function Profile() {
  const [user] = useState(mockUser);
  const [experiences] = useState(mockExperiences);

  const handleEdit = () => {
    Taro.navigateTo({
      url: `${ROUTES.PROFILE}/edit`,
    });
  };

  const handleSettings = () => {
    Taro.navigateTo({
      url: `${ROUTES.PROFILE}/settings`,
    });
  };

  const handleExperienceClick = (id: string) => {
    Taro.navigateTo({
      url: `${ROUTES.EXPERIENCES}/${id}`,
    });
  };

  const gradeText = `${user.grade}年级`;

  return (
    <View className="profile-page">
      <View className="profile-header">
        <View className="profile-header__bg" />
        <View className="profile-header__content">
          <UserAvatar avatar={user.avatar} name={user.name} size="xl" />
          <View className="profile-name">{user.name}</View>
          <View className="profile-student-id">学号: {user.studentId}</View>
        </View>
      </View>

      <View className="profile-body">
        <View className="section">
          <View className="section-header">
            <View className="section-title">基本信息</View>
            <View className="section-action" onClick={handleEdit}>
              编辑
            </View>
          </View>
          <View className="info-card">
            <InfoItem label="学校" value={user.school} icon="🏫" />
            <InfoItem label="专业" value={user.major} icon="📚" />
            <InfoItem label="年级" value={gradeText} icon="🎓" />
            <InfoItem label="邮箱" value={user.email} icon="📧" />
          </View>
        </View>

        <View className="section">
          <View className="section-header">
            <View className="section-title">兴趣方向</View>
          </View>
          <View className="interest-tags">
            {user.interests.map((interest, index) => (
              <View key={index} className="interest-tag">
                {interest}
              </View>
            ))}
          </View>
        </View>

        <View className="section">
          <View className="section-header">
            <View className="section-title">技能标签</View>
          </View>
          <View className="skill-tags">
            {user.skills.map((skill, index) => (
              <View key={index} className="skill-tag">
                {skill}
              </View>
            ))}
          </View>
        </View>

        <View className="section">
          <View className="section-header">
            <View className="section-title">我的分享</View>
            <View className="section-count">{experiences.length}篇</View>
          </View>
          <View className="experience-list">
            {experiences.map((exp) => (
              <ExperienceCardMini
                key={exp.id}
                experience={exp}
                onClick={() => handleExperienceClick(exp.id)}
              />
            ))}
            {experiences.length === 0 && (
              <View className="empty-state">
                <View className="empty-state__icon">📝</View>
                <View className="empty-state__text">暂无分享内容</View>
              </View>
            )}
          </View>
        </View>
      </View>

      <View className="profile-footer">
        <View className="footer-button footer-button--settings" onClick={handleSettings}>
          <View className="footer-button__icon">⚙️</View>
          <View className="footer-button__text">设置</View>
        </View>
        <View className="footer-button footer-button--logout">
          <View className="footer-button__icon">🚪</View>
          <View className="footer-button__text">退出登录</View>
        </View>
      </View>
    </View>
  );
}
