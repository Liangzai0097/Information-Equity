import clsx from 'clsx';
import Link from 'next/link';

import type { Skill } from '@shared/mocks/data/skills';

interface SkillCardProps {
  skill: Skill;
}

const difficultyColors = {
  '初级': 'bg-success-100 text-success-700 border-success-200',
  '中级': 'bg-info-100 text-info-700 border-info-200',
  '高级': 'bg-warning-100 text-warning-700 border-warning-200',
  '专家': 'bg-error-100 text-error-700 border-error-200',
};

export default function SkillCard({ skill }: SkillCardProps) {
  return (
    <Link
      href={`/skills/${skill.id}`}
      className="group block p-6 bg-white border border-border-primary rounded-2xl hover:border-primary-300 hover:shadow-lg transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary-600 transition-colors mb-1">
            {skill.name}
          </h3>
          <p className="text-sm text-text-tertiary">
            {skill.categoryName}
          </p>
        </div>
        <span className={clsx(
          'px-3 py-1 text-xs font-medium rounded-full border',
          difficultyColors[skill.difficulty]
        )}>
          {skill.difficulty}
        </span>
      </div>

      <p className="text-sm text-text-secondary line-clamp-2 mb-4">
        {skill.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={clsx(
                'w-2 h-2 rounded-full',
                i < skill.importance ? 'bg-primary-500' : 'bg-neutral-200'
              )}
            />
          ))}
          <span className="ml-2 text-xs text-text-tertiary">
            重要性 {skill.importance}/5
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {skill.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs text-text-secondary bg-neutral-100 rounded-md"
          >
            {tag}
          </span>
        ))}
        {skill.tags.length > 3 && (
          <span className="px-2 py-1 text-xs text-text-tertiary">
            +{skill.tags.length - 3}
          </span>
        )}
      </div>
    </Link>
  );
}
