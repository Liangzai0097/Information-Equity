'use client';

import clsx from 'clsx';
import { useState } from 'react';
import { FiHeart, FiBookmark, FiShare2, FiUser, FiCalendar, FiClock } from 'react-icons/fi';

export interface ExperienceDetailProps {
  id: string;
  title: string;
  type: '面试经历' | '实习经历' | '项目经验' | '职场感悟' | '学习心得';
  authorName: string;
  authorUniversity: string;
  authorMajor: string;
  authorCompany?: string;
  content: string;
  tags: string[];
  likes: number;
  comments: number;
  views: number;
  isAnonymous: boolean;
  createdAt: string;
}

const typeStyles: Record<ExperienceDetailProps['type'], { bg: string; text: string }> = {
  '面试经历': { bg: 'bg-primary-100', text: 'text-primary-700' },
  '实习经历': { bg: 'bg-success-100', text: 'text-success-700' },
  '项目经验': { bg: 'bg-secondary-100', text: 'text-secondary-700' },
  '职场感悟': { bg: 'bg-info-100', text: 'text-info-700' },
  '学习心得': { bg: 'bg-warning-100', text: 'text-warning-700' },
};

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 400;
  const wordCount = content.length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export default function ExperienceDetail({
  id,
  title,
  type,
  authorName,
  authorUniversity,
  authorMajor,
  authorCompany,
  content,
  tags,
  likes: initialLikes,
  comments,
  views,
  isAnonymous,
  createdAt,
}: ExperienceDetailProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const typeStyle = typeStyles[type];
  const readingTime = calculateReadingTime(content);

  const handleLike = async () => {
    try {
      const response = await fetch(`/api/experiences/${id}/like`, {
        method: 'POST',
      });
      if (response.ok) {
        setIsLiked(!isLiked);
        setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
      }
    } catch (error) {
      console.error('Failed to like:', error);
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Failed to share:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <article className="bg-white rounded-2xl border border-border-primary shadow-sm overflow-hidden">
      <div className="p-6 md:p-8 border-b border-border-secondary">
        <div className="flex items-center gap-2 mb-4">
          <span className={clsx(
            'inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium',
            typeStyle.bg,
            typeStyle.text
          )}>
            {type}
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-text-primary leading-tight mb-6">
          {title}
        </h1>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            {isAnonymous ? (
              <div className="w-12 h-12 bg-neutral-200 rounded-full flex items-center justify-center">
                <FiUser className="w-6 h-6 text-neutral-500" />
              </div>
            ) : (
              <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-medium">
                  {authorName.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <div className="font-medium text-text-primary">
                {isAnonymous ? '匿名用户' : authorName}
              </div>
              <div className="text-sm text-text-secondary">
                {authorUniversity} · {isAnonymous ? authorMajor : (authorCompany || authorMajor)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-text-tertiary">
            <div className="flex items-center gap-1">
              <FiCalendar className="w-4 h-4" />
              <span>{formatDate(createdAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <FiClock className="w-4 h-4" />
              <span>{readingTime} 分钟阅读</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="prose prose-neutral max-w-none">
          {content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-4 text-text-primary leading-relaxed whitespace-pre-wrap">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border-secondary">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1.5 bg-primary-50 text-primary-700 text-sm rounded-lg hover:bg-primary-100 transition-colors cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-lg transition-all',
                isLiked
                  ? 'bg-error-50 text-error-600'
                  : 'bg-neutral-100 text-text-secondary hover:bg-neutral-200'
              )}
            >
              <FiHeart className={clsx('w-5 h-5', isLiked && 'fill-current')} />
              <span className="text-sm font-medium">{likes}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-lg transition-all',
                isBookmarked
                  ? 'bg-secondary-50 text-secondary-600'
                  : 'bg-neutral-100 text-text-secondary hover:bg-neutral-200'
              )}
            >
              <FiBookmark className={clsx('w-5 h-5', isBookmarked && 'fill-current')} />
              <span className="text-sm font-medium">收藏</span>
            </button>
          </div>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-100 text-text-secondary rounded-lg hover:bg-neutral-200 transition-all"
          >
            <FiShare2 className="w-5 h-5" />
            <span className="text-sm font-medium">分享</span>
          </button>
        </div>

        <div className="mt-6 flex items-center gap-6 text-sm text-text-tertiary">
          <span>{views} 次浏览</span>
          <span>{comments} 条评论</span>
        </div>
      </div>
    </article>
  );
}
