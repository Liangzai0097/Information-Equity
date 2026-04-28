import SkillCard from './SkillCard';

import type { Skill } from '@shared/mocks/data/skills';

interface SkillGridProps {
  skills: Skill[];
}

export default function SkillGrid({ skills }: SkillGridProps) {
  return (
    <>
      <div className="mb-4 text-sm text-text-secondary">
        共 {skills.length} 个技能
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </>
  );
}
