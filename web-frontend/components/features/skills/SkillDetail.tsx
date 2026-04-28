import clsx from 'clsx';

import type { Skill } from '@shared/mocks/data/skills';

interface SkillDetailProps {
  skill: Skill;
}

const difficultyColors = {
  '初级': 'bg-success-100 text-success-700 border-success-200',
  '中级': 'bg-info-100 text-info-700 border-info-200',
  '高级': 'bg-warning-100 text-warning-700 border-warning-200',
  '专家': 'bg-error-100 text-error-700 border-error-200',
};

export default function SkillDetail({ skill }: SkillDetailProps) {
  return (
    <article className="bg-white rounded-2xl border border-border-primary p-8">
      <header className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-3xl font-bold text-text-primary">
            {skill.name}
          </h1>
          <span className={clsx(
            'px-4 py-2 text-sm font-medium rounded-full border',
            difficultyColors[skill.difficulty]
          )}>
            {skill.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-text-secondary mb-4">
          <span>{skill.categoryName}</span>
          <span>•</span>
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
            <span className="ml-2">重要性 {skill.importance}/5</span>
          </div>
        </div>

        <p className="text-lg text-text-secondary leading-relaxed">
          {skill.description}
        </p>
      </header>

      <div className="mb-6">
        <h2 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wide">
          技能标签
        </h2>
        <div className="flex flex-wrap gap-2">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-sm text-text-secondary bg-neutral-100 rounded-lg border border-border-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wide">
          相关职位
        </h2>
        <div className="flex flex-wrap gap-2">
          {skill.relatedJobs.map((job) => (
            <span
              key={job}
              className="px-4 py-2 text-sm font-medium text-primary-700 bg-primary-50 rounded-lg border border-primary-200"
            >
              {job}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
