import { FiCode, FiServer, FiCpu, FiCloud, FiDatabase, FiShield, FiSmartphone, FiZap } from 'react-icons/fi';

import type { SkillCategory } from '@shared/mocks/data/skills';

interface SkillFiltersProps {
  categories: SkillCategory[];
}

const iconMap: Record<string, React.ElementType> = {
  'code': FiCode,
  'server': FiServer,
  'brain': FiZap,
  'robot': FiCpu,
  'cloud': FiCloud,
  'database': FiDatabase,
  'shield': FiShield,
  'mobile': FiSmartphone,
};

const difficultyOptions = [
  { value: '初级', label: '初级' },
  { value: '中级', label: '中级' },
  { value: '高级', label: '高级' },
  { value: '专家', label: '专家' },
];

export default function SkillFilters({ categories }: SkillFiltersProps) {
  return (
    <aside className="sticky top-24">
      <div className="bg-white rounded-2xl border border-border-primary p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-4">
          筛选条件
        </h2>

        <div className="mb-6">
          <h3 className="text-sm font-medium text-text-secondary mb-3">
            按类别
          </h3>
          <div className="space-y-2">
            {categories.map((category) => {
              const Icon = iconMap[category.icon] || FiCode;
              return (
                <button
                  key={category.id}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-neutral-50 rounded-lg transition-colors text-left"
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-text-secondary mb-3">
            按难度
          </h3>
          <div className="space-y-2">
            {difficultyOptions.map((option) => (
              <button
                key={option.value}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-neutral-50 rounded-lg transition-colors text-left"
              >
                <div className="w-4 h-4 rounded border border-border-primary flex-shrink-0" />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
