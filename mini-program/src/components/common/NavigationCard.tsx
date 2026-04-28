import { View } from '@tarojs/components';
import './NavigationCard.scss';

interface NavigationCardProps {
  icon: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}

export default function NavigationCard({ icon, title, subtitle, onClick }: NavigationCardProps) {
  return (
    <View className="navigation-card" onClick={onClick}>
      <View className="navigation-card-icon">{icon}</View>
      <View className="navigation-card-content">
        <View className="navigation-card-title">{title}</View>
        <View className="navigation-card-subtitle">{subtitle}</View>
      </View>
    </View>
  );
}
