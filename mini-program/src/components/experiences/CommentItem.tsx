import { View, Text } from '@tarojs/components';
import './CommentItem.scss';

interface CommentItemProps {
  comment: {
    id: string;
    author: {
      name: string;
      avatar?: string;
      school?: string;
    };
    content: string;
    likesCount: number;
    createdAt: string;
  };
}

export default function CommentItem({ comment }: CommentItemProps) {
  return (
    <View className="comment-item">
      <View className="comment-item__avatar">
        <Text className="avatar-text">{comment.author.name.charAt(0)}</Text>
      </View>
      <View className="comment-item__content">
        <View className="comment-header">
          <Text className="comment-author">{comment.author.name}</Text>
          {comment.author.school && <Text className="comment-school">{comment.author.school}</Text>}
        </View>
        <Text className="comment-text">{comment.content}</Text>
        <View className="comment-footer">
          <Text className="comment-time">{comment.createdAt}</Text>
          <View className="comment-actions">
            <View className="action-btn">
              <Text className="action-icon">👍</Text>
              <Text className="action-count">{comment.likesCount}</Text>
            </View>
            <View className="action-btn">
              <Text className="action-icon">💬</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
