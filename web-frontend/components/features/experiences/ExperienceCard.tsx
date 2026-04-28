'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { FiHeart, FiMessageCircle, FiEye, FiUser } from 'react-icons/fi';

export interface ExperienceCardProps {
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

const typeStyles: Record<ExperienceCardProps['type'], { bg: string; text: string }> = {
  '面试经历': { bg: 'bg-primary-100', text: 'text-primary-700' },
  '实习经历': { bg: 'bg-success-100', text: 'text-success-700' },
  '项目经验': { bg: 'bg-secondary-100', text: 'text-secondary-700' },
  '职场感悟': { bg: 'bg-info-100', text: 'text-info-700' },
  '学习心得': { bg: 'bg-warning-100', text: 'text-warning-700' },
};

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return '今天';
  if (diffDays === 1) return '昨天';
  if (diffDays < 7) return `${diffDays}天前`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}周前`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}个月前`;
  return `${Math.floor(diffDays / 365)}年前`;
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 400;
  const wordCount = content.length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export default function ExperienceCard({
  id,
  title,
  type,
  authorName,
  authorUniversity,
  authorMajor,
  authorCompany,
  content,
  tags,
  likes,
  comments,
  views,
  isAnonymous,
  createdAt,
}: ExperienceCardProps) {
  const typeStyle = typeStyles[type];
  const readingTime = calculateReadingTime(content);
  const excerpt = content.slice(0, 150) + (content.length > 150 ? '...' : '');
  const slug = id;

  return (
    <article className="group bg-white rounded-2xl border border-border-primary hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 overflow-hidden">
      <Link href={`/experiences/${slug}`} className="block p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className={clsx(
                  'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium',
                  typeStyle.bg,
                  typeStyle.text
                )}>
                  {type}
                </span>
                <span className="text-xs text-text-tertiary">
                  {readingTime} 分钟阅读
                </span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary-600 transition-colors line-clamp-2">
                {title}
              </h3>
            </div>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
            {excerpt}
          </p>

          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
            {tags.length > 4 && (
              <span className="text-xs text-text-tertiary">+{tags.length - 4}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border-secondary">
            <div className="flex items-center gap-3">
              {isAnonymous ? (
                <div className="w-8 h-8 bg-neutral-200 rounded-full flex items-center justify-center">
                  <FiUser className="w-4 h-4 text-neutral-500" />
                </div>
              ) : (
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {authorName.charAt(0)}
                  </span>
                </div>
              )}
              <div className="text-sm">
                <div className="font-medium text-text-primary">
                  {isAnonymous ? '匿名用户' : authorName}
                </div>
                <div className="text-xs text-text-tertiary">
                  {isAnonymous ? `${authorUniversity} · ${authorMajor}` : `${authorUniversity} · ${authorCompany || authorMajor}`}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-text-tertiary">
              <span className="flex items-center gap-1 text-xs">
                <FiHeart className="w-4 h-4" />
                {likes}
              </span>
              <span className="flex items-center gap-1 text-xs">
                <FiMessageCircle className="w-4 h-4" />
                {comments}
              </span>
              <span className="flex items-center gap-1 text-xs">
                <FiEye className="w-4 h-4" />
                {views}
              </span>
            </div>
          </div>

          <div className="text-xs text-text-tertiary">
            {formatRelativeTime(createdAt)}
          </div>
        </div>
      </Link>
    </article>
  );
}
