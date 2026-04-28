import { View } from '@tarojs/components';
import './InfoItem.scss';

interface InfoItemProps {
  label: string;
  value?: string | number;
  icon?: string;
  showArrow?: boolean;
  onClick?: () => void;
}

export default function InfoItem({
  label,
  value,
  icon,
  showArrow = false,
  onClick,
}: InfoItemProps) {
  return (
    <View className={`info-item ${onClick ? 'info-item--clickable' : ''}`} onClick={onClick}>
      <View className="info-item__left">
        {icon && <View className="info-item__icon">{icon}</View>}
        <View className="info-item__label">{label}</View>
      </View>
      <View className="info-item__right">
        <View className="info-item__value">{value || '未设置'}</View>
        {showArrow && <View className="info-item__arrow">›</View>}
      </View>
    </View>
  );
}
