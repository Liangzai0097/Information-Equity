import { FiSearch } from 'react-icons/fi';

import SkillFilters from '@/components/features/skills/SkillFilters';
import SkillGrid from '@/components/features/skills/SkillGrid';
import { mockSkills, mockSkillCategories } from '@shared/mocks/data/skills';

export default function SkillsPage() {
  const skills = mockSkills;
  const categories = mockSkillCategories;

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-3">
          技能图谱
        </h1>
        <p className="text-lg text-text-secondary">
          探索各行业核心技能，从编程开发到人工智能，助你构建完整的技能体系
        </p>
      </div>

      <div className="mb-8">
        <div className="relative max-w-2xl">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
          <input
            type="search"
            placeholder="搜索技能名称、标签..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-border-primary rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
            aria-label="搜索技能"
          />
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <SkillFilters categories={categories} />
        </aside>

        <div className="flex-1">
          <SkillGrid skills={skills} />
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: '技能图谱',
            description: '探索各行业核心技能',
            numberOfItems: skills.length,
            itemListElement: skills.map((skill, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `https://information-equity.com/skills/${skill.id}`,
              name: skill.name,
            })),
          }),
        }}
      />
    </>
  );
}
