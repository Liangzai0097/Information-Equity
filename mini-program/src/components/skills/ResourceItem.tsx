import { View } from '@tarojs/components';
import './ResourceItem.scss';

interface Resource {
  type: 'course' | 'book' | 'article' | 'video';
  title: string;
  url: string;
}

interface ResourceItemProps {
  resource: Resource;
}

const resourceIcons: Record<Resource['type'], string> = {
  course: '📚',
  book: '📖',
  article: '📄',
  video: '🎬',
};

const resourceLabels: Record<Resource['type'], string> = {
  course: '课程',
  book: '书籍',
  article: '文章',
  video: '视频',
};

export default function ResourceItem({ resource }: ResourceItemProps) {
  const handlePress = () => {
    console.log('Navigate to:', resource.url);
  };

  return (
    <View className="resource-item" onClick={handlePress}>
      <View className="resource-icon">{resourceIcons[resource.type]}</View>
      <View className="resource-content">
        <View className="resource-title">{resource.title}</View>
        <View className="resource-meta">
          <View className="resource-type">{resourceLabels[resource.type]}</View>
        </View>
      </View>
      <View className="resource-arrow">→</View>
    </View>
  );
}
