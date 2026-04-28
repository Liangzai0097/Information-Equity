'use client';

import { useState, useEffect, useCallback } from 'react';
import { FiLoader } from 'react-icons/fi';

import ExperienceCard, { type ExperienceCardProps } from './ExperienceCard';

interface ExperienceFeedProps {
  initialExperiences: ExperienceCardProps[];
  initialTotal: number;
  type?: '面试经历' | '实习经历' | '项目经验' | '职场感悟' | '学习心得' | null;
}

export default function ExperienceFeed({
  initialExperiences,
  initialTotal,
  type,
}: ExperienceFeedProps) {
  const [experiences, setExperiences] = useState(initialExperiences);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialExperiences.length < initialTotal);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page + 1),
        limit: '10',
      });
      if (type) {
        params.set('type', type);
      }

      const response = await fetch(`/api/experiences?${params}`);
      const data = await response.json();

      if (data.success) {
        setExperiences((prev) => [...prev, ...data.data.experiences]);
        setPage((prev) => prev + 1);
        setHasMore(data.data.hasMore);
      }
    } catch (error) {
      console.error('Failed to load more experiences:', error);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, page, type]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 500
      ) {
        loadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMore]);

  useEffect(() => {
    setExperiences(initialExperiences);
    setPage(1);
    setHasMore(initialExperiences.length < initialTotal);
  }, [initialExperiences, initialTotal]);

  return (
    <div className="space-y-6">
      {experiences.map((experience) => (
        <ExperienceCard key={experience.id} {...experience} />
      ))}

      {loading && (
        <div className="flex justify-center py-8">
          <FiLoader className="w-6 h-6 text-primary-500 animate-spin" />
        </div>
      )}

      {!hasMore && experiences.length > 0 && (
        <div className="text-center py-8 text-text-tertiary text-sm">
          已经到底啦~
        </div>
      )}

      {!loading && experiences.length === 0 && (
        <div className="text-center py-16">
          <div className="text-text-tertiary mb-2">暂无相关经验分享</div>
          <div className="text-sm text-text-tertiary">成为第一个分享经验的人吧！</div>
        </div>
      )}
    </div>
  );
}
