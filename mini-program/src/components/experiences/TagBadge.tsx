import { View, Text } from '@tarojs/components';
import './TagBadge.scss';

interface TagBadgeProps {
  text: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

const variantColors = {
  default: {
    bg: '#f5f5f5',
    text: '#616161',
  },
  primary: {
    bg: '#e3f2fd',
    text: '#1976d2',
  },
  success: {
    bg: '#e8f5e9',
    text: '#388e3c',
  },
  warning: {
    bg: '#fff3e0',
    text: '#f57c00',
  },
  error: {
    bg: '#ffebee',
    text: '#d32f2f',
  },
};

export default function TagBadge({ text, size = 'medium', variant = 'default' }: TagBadgeProps) {
  const colors = variantColors[variant];

  return (
    <View className={`tag-badge tag-badge--${size}`} style={{ backgroundColor: colors.bg }}>
      <Text className="tag-badge__text" style={{ color: colors.text }}>
        {text}
      </Text>
    </View>
  );
}
