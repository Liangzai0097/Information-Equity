import { View } from '@tarojs/components';
import DifficultyStars from './DifficultyStars';
import './SkillCard.scss';

interface Skill {
  id: string;
  category: string;
  title: string;
  description: string;
  importance: number;
  difficulty: number;
}

interface SkillCardProps {
  skill: Skill;
  onClick: () => void;
}

const categoryColors: Record<string, string> = {
  编程技能: '#2196f3',
  产品设计: '#9c27b0',
  数据分析: '#4caf50',
  项目管理: '#ff9800',
  软技能: '#f44336',
};

export default function SkillCard({ skill, onClick }: SkillCardProps) {
  const categoryColor = categoryColors[skill.category] || '#607d8b';

  return (
    <View className="skill-card" onClick={onClick}>
      <View className="skill-header">
        <View className="skill-category" style={{ backgroundColor: categoryColor }}>
          {skill.category}
        </View>
        <View className="skill-importance">
          <View className="importance-value">{skill.importance}</View>
          <View className="importance-label">重要度</View>
        </View>
      </View>

      <View className="skill-title">{skill.title}</View>

      <View className="skill-description">{skill.description}</View>

      <View className="skill-footer">
        <View className="difficulty-section">
          <View className="difficulty-label">难度</View>
          <DifficultyStars difficulty={skill.difficulty} size="sm" />
        </View>
      </View>
    </View>
  );
}
