import { View, Text } from '@tarojs/components';
import type { MockExperience } from '../../utils/mockExperiences';
import TagBadge from './TagBadge';
import './ExperienceCard.scss';

interface ExperienceCardProps {
  experience: MockExperience;
  onClick: () => void;
}

const typeColors: Record<string, string> = {
  实习经历: '#00d4aa',
  工作经历: '#2196f3',
  面试经验: '#ff9800',
  学习经验: '#9c27b0',
};

export default function ExperienceCard({ experience, onClick }: ExperienceCardProps) {
  const truncateText = (text: string, maxLength: number) => {
    // Remove markdown formatting for preview
    const cleanText = text.replace(/[#*`>\-\[\]]/g, '').replace(/\n+/g, ' ');
    if (cleanText.length <= maxLength) return cleanText;
    return cleanText.substring(0, maxLength) + '...';
  };

  const typeColor = typeColors[experience.typeName] || '#607d8b';
  const displayName = experience.author.isAnonymous
    ? experience.author.name
    : experience.author.name;

  return (
    <View className="experience-card" onClick={onClick}>
      <View className="experience-card__header">
        <View className="experience-card__author">
          <View
            className="author-avatar"
            style={{
              background: `linear-gradient(135deg, ${typeColor} 0%, ${typeColor}99 100%)`,
            }}
          >
            <Text className="avatar-text">{displayName.charAt(0)}</Text>
          </View>
          <View className="author-info">
            <Text className="author-name">{displayName}</Text>
            <Text className="author-meta">
              {experience.author.school && `${experience.author.school} · `}
              {experience.author.major}
            </Text>
          </View>
        </View>
        <View className="experience-card__type" style={{ backgroundColor: typeColor }}>
          <Text className="type-text">{experience.typeName}</Text>
        </View>
      </View>

      <View className="experience-card__body">
        <View className="company-info">
          {experience.company && (
            <>
              <Text className="company-name">{experience.company}</Text>
              <Text className="position-name">{experience.position}</Text>
            </>
          )}
        </View>
        <Text className="experience-title">{experience.title}</Text>
        <Text className="experience-preview">{truncateText(experience.content, 120)}</Text>
      </View>

      <View className="experience-card__tags">
        {experience.tags.slice(0, 4).map((tag, index) => (
          <TagBadge key={index} text={tag} size="small" />
        ))}
      </View>

      <View className="experience-card__footer">
        <View className="stats">
          <View className="stat-item">
            <Text className="stat-icon">👍</Text>
            <Text className="stat-count">{experience.likesCount}</Text>
          </View>
          <View className="stat-item">
            <Text className="stat-icon">💬</Text>
            <Text className="stat-count">{experience.commentsCount}</Text>
          </View>
          <View className="stat-item">
            <Text className="stat-icon">👁️</Text>
            <Text className="stat-count">{experience.viewsCount}</Text>
          </View>
        </View>
        <Text className="created-time">{experience.createdAt}</Text>
      </View>
    </View>
  );
}
