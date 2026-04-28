import { View } from '@tarojs/components';
import type { Experience } from '../../../../shared/types';
import './ExperienceCardMini.scss';

interface ExperienceCardMiniProps {
  experience: Experience;
  onClick: () => void;
}

export default function ExperienceCardMini({ experience, onClick }: ExperienceCardMiniProps) {
  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <View className="experience-card-mini" onClick={onClick}>
      <View className="experience-card-header">
        <View className="experience-card-author">
          <View className="author-avatar">{experience.author?.name.charAt(0)}</View>
          <View className="author-info">
            <View className="author-name">{experience.author?.name}</View>
            <View className="author-school">{experience.author?.school}</View>
          </View>
        </View>
        <View className="experience-card-company">{experience.company}</View>
      </View>

      <View className="experience-card-body">
        <View className="experience-position">{experience.position}</View>
        <View className="experience-content">{truncateText(experience.content, 80)}</View>
      </View>

      <View className="experience-card-footer">
        <View className="experience-tags">
          {experience.tags.slice(0, 3).map((tag, index) => (
            <View key={index} className="tag">
              {tag}
            </View>
          ))}
        </View>
        <View className="experience-stats">
          <View className="stat">
            <View className="stat-icon">👍</View>
            <View className="stat-count">{experience.likesCount}</View>
          </View>
        </View>
      </View>
    </View>
  );
}
