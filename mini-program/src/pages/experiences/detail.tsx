import { View, Text, RichText, Input } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import { useState, useMemo } from 'react';
import CommentItem from '../../components/experiences/CommentItem';
import TagBadge from '../../components/experiences/TagBadge';
import { mockExperiences, mockComments } from '../../utils/mockExperiences';
import './detail.scss';

const typeColors: Record<string, string> = {
  实习经历: '#00d4aa',
  工作经历: '#2196f3',
  面试经验: '#ff9800',
  学习经验: '#9c27b0',
};

export default function ExperienceDetail() {
  const router = useRouter();
  const { id } = router.params;
  const [isLiked, setIsLiked] = useState(false);
  const [commentText, setCommentText] = useState('');

  const experience = useMemo(() => {
    return mockExperiences.find((exp) => exp.id === id) || mockExperiences[0];
  }, [id]);

  const comments = useMemo(() => {
    return mockComments.filter((comment) => comment.experienceId === id);
  }, [id]);

  const typeColor = typeColors[experience.typeName] || '#607d8b';

  const handleLike = () => {
    setIsLiked(!isLiked);
    Taro.showToast({
      title: isLiked ? '已取消点赞' : '点赞成功',
      icon: 'success',
      duration: 1500,
    });
  };

  const handleShare = () => {
    Taro.showShareMenu({
      withShareTicket: true,
    });
  };

  const formatContent = (content: string) => {
    const lines = content.split('\n');
    return lines
      .map((line, index) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return `<p style="font-weight: 600; margin-top: 24rpx; margin-bottom: 12rpx; color: #212121;">${line.replace(/\*\*/g, '')}</p>`;
        }
        if (line.startsWith('- ')) {
          return `<p style="margin: 8rpx 0; padding-left: 24rpx; color: #616161;">• ${line.substring(2)}</p>`;
        }
        if (line.match(/^\d+\./)) {
          return `<p style="margin: 8rpx 0; padding-left: 24rpx; color: #616161;">${line}</p>`;
        }
        if (line.trim() === '') {
          return '<br/>';
        }
        return `<p style="margin: 12rpx 0; line-height: 1.8; color: #424242;">${line}</p>`;
      })
      .join('');
  };

  return (
    <View className="detail-page">
      <View className="detail-header">
        <View className="type-badge" style={{ backgroundColor: typeColor }}>
          <Text className="type-text">{experience.typeName}</Text>
        </View>
        <Text className="detail-title">{experience.title}</Text>
        <View className="meta-info">
          <Text className="meta-time">{experience.createdAt}</Text>
          <Text className="meta-views">{experience.viewsCount} 浏览</Text>
        </View>
      </View>

      <View className="author-card">
        <View
          className="author-avatar"
          style={{
            background: `linear-gradient(135deg, ${typeColor} 0%, ${typeColor}99 100%)`,
          }}
        >
          <Text className="avatar-text">{experience.author.name.charAt(0)}</Text>
        </View>
        <View className="author-info">
          <Text className="author-name">{experience.author.name}</Text>
          <Text className="author-meta">
            {experience.author.school && `${experience.author.school} · `}
            {experience.author.major}
            {experience.author.grade && ` · 大${experience.author.grade}`}
          </Text>
        </View>
      </View>

      {experience.company && (
        <View className="company-section">
          <View className="company-badge">
            <Text className="company-label">公司</Text>
            <Text className="company-name">{experience.company}</Text>
          </View>
          <View className="position-badge">
            <Text className="position-label">职位</Text>
            <Text className="position-name">{experience.position}</Text>
          </View>
        </View>
      )}

      <View className="content-section">
        <RichText className="rich-content" nodes={formatContent(experience.content)} />
      </View>

      <View className="tags-section">
        <Text className="section-label">相关标签</Text>
        <View className="tags-list">
          {experience.tags.map((tag, index) => (
            <TagBadge key={index} text={tag} size="medium" />
          ))}
        </View>
      </View>

      <View className="actions-section">
        <View className={`action-btn ${isLiked ? 'action-btn--active' : ''}`} onClick={handleLike}>
          <Text className="action-icon">{isLiked ? '❤️' : '🤍'}</Text>
          <Text className="action-count">{experience.likesCount + (isLiked ? 1 : 0)}</Text>
        </View>
        <View className="action-btn">
          <Text className="action-icon">💬</Text>
          <Text className="action-count">{comments.length}</Text>
        </View>
        <View className="action-btn" onClick={handleShare}>
          <Text className="action-icon">🔗</Text>
          <Text className="action-label">分享</Text>
        </View>
        <View className="action-btn">
          <Text className="action-icon">⭐</Text>
          <Text className="action-label">收藏</Text>
        </View>
      </View>

      <View className="comments-section">
        <View className="comments-header">
          <Text className="comments-title">评论 ({comments.length})</Text>
        </View>

        {comments.length > 0 ? (
          <View className="comments-list">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </View>
        ) : (
          <View className="no-comments">
            <Text className="no-comments-text">暂无评论，快来抢沙发吧~</Text>
          </View>
        )}
      </View>

      <View className="comment-input-bar">
        <View className="input-wrapper">
          <Input
            className="comment-input"
            placeholder="写下你的评论..."
            value={commentText}
            onInput={(e) => setCommentText(e.detail.value)}
          />
        </View>
        <View className={`submit-btn ${commentText.trim() ? 'submit-btn--active' : ''}`}>
          <Text className="submit-text">发送</Text>
        </View>
      </View>
    </View>
  );
}
