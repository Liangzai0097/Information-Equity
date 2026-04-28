'use client';

import clsx from 'clsx';
import { useState } from 'react';
import { FiUser, FiHeart, FiSend } from 'react-icons/fi';

export interface Comment {
  id: string;
  experienceId: string;
  authorId: string;
  authorName: string;
  content: string;
  likes: number;
  createdAt: string;
}

interface CommentSectionProps {
  experienceId: string;
  comments: Comment[];
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) return '刚刚';
  if (diffMinutes < 60) return `${diffMinutes}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays < 7) return `${diffDays}天前`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}周前`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}个月前`;
  return `${Math.floor(diffDays / 365)}年前`;
}

export default function CommentSection({ experienceId, comments: initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/experiences/${experienceId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content: newComment }),
      });

      const data = await response.json();
      if (data.success) {
        setComments((prev) => [data.data, ...prev]);
        setNewComment('');
      }
    } catch (error) {
      console.error('Failed to submit comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (commentId: string) => {
    try {
      await fetch(`/api/comments/${commentId}/like`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Failed to like comment:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-border-primary shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border-secondary">
        <h3 className="text-lg font-semibold text-text-primary">
          评论区 ({comments.length})
        </h3>
      </div>

      <div className="p-6 border-b border-border-secondary bg-neutral-50">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-medium">我</span>
          </div>
          <div className="flex-1 flex gap-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="分享你的想法..."
              rows={2}
              className="flex-1 px-4 py-3 bg-white border border-border-primary rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 resize-none transition-all"
            />
            <button
              type="submit"
              disabled={!newComment.trim() || isSubmitting}
              className={clsx(
                'px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2',
                newComment.trim() && !isSubmitting
                  ? 'bg-primary-500 text-white hover:bg-primary-600'
                  : 'bg-neutral-200 text-text-tertiary cursor-not-allowed'
              )}
            >
              <FiSend className="w-4 h-4" />
              发送
            </button>
          </div>
        </form>
      </div>

      <div className="divide-y divide-border-secondary">
        {comments.length === 0 ? (
          <div className="p-8 text-center text-text-tertiary">
            <p className="mb-2">暂无评论</p>
            <p className="text-sm">成为第一个评论的人吧！</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="p-6 hover:bg-neutral-50 transition-colors">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-neutral-300 to-neutral-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-medium">
                    {comment.authorName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-text-primary">
                        {comment.authorName}
                      </span>
                      <span className="text-xs text-text-tertiary">
                        {formatRelativeTime(comment.createdAt)}
                      </span>
                    </div>
                  </div>
                  <p className="text-text-primary leading-relaxed mb-3">
                    {comment.content}
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(comment.id)}
                      className="flex items-center gap-1 text-sm text-text-tertiary hover:text-primary-600 transition-colors"
                    >
                      <FiHeart className="w-4 h-4" />
                      {comment.likes > 0 && <span>{comment.likes}</span>}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
