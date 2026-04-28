import { View, Image } from '@tarojs/components';
import './UserAvatar.scss';

interface UserAvatarProps {
  avatar?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  editable?: boolean;
  onEdit?: () => void;
}

const sizeMap = {
  sm: 80,
  md: 120,
  lg: 160,
  xl: 200,
};

export default function UserAvatar({
  avatar,
  name = '用户',
  size = 'md',
  editable = false,
  onEdit,
}: UserAvatarProps) {
  const avatarSize = sizeMap[size];
  const initials = name.charAt(0).toUpperCase();

  return (
    <View className={`user-avatar user-avatar--${size}`}>
      {avatar ? (
        <Image
          className="user-avatar__image"
          src={avatar}
          mode="aspectFill"
          style={{ width: `${avatarSize}rpx`, height: `${avatarSize}rpx` }}
        />
      ) : (
        <View
          className="user-avatar__placeholder"
          style={{ width: `${avatarSize}rpx`, height: `${avatarSize}rpx` }}
        >
          {initials}
        </View>
      )}
      {editable && (
        <View className="user-avatar__edit" onClick={onEdit}>
          <View className="edit-icon">📷</View>
        </View>
      )}
    </View>
  );
}
