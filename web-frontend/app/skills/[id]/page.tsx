import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiChevronRight, FiArrowLeft } from 'react-icons/fi';

import ResourceList from '@/components/features/skills/ResourceList';
import SkillDetail from '@/components/features/skills/SkillDetail';
import { mockSkills, mockSkillCategories, type Skill } from '@shared/mocks/data/skills';

interface SkillDetailPageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  return mockSkills.map((skill) => ({
    id: skill.id,
  }));
}

export async function generateMetadata({ params }: SkillDetailPageProps) {
  const skill = mockSkills.find((s) => s.id === params.id);
  
  if (!skill) {
    return {
      title: '技能未找到',
    };
  }

  return {
    title: `${skill.name} - 技能详情`,
    description: skill.description,
    keywords: [skill.name, skill.categoryName, ...skill.tags],
    openGraph: {
      title: `${skill.name} - 技能详情`,
      description: skill.description,
      type: 'article',
      url: `https://information-equity.com/skills/${skill.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${skill.name} - 技能详情`,
      description: skill.description,
    },
  };
}

export default function SkillDetailPage({ params }: SkillDetailPageProps) {
  const skill = mockSkills.find((s) => s.id === params.id);
  
  if (!skill) {
    notFound();
  }

  const relatedSkills = mockSkills
    .filter((s) => s.categoryId === skill.categoryId && s.id !== skill.id)
    .slice(0, 3);

  const category = mockSkillCategories.find((c) => c.id === skill.categoryId);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: skill.name,
            description: skill.description,
            educationalLevel: skill.difficulty,
            teaches: skill.tags,
            occupationalCredentialAwarded: skill.relatedJobs,
          }),
        }}
      />

      <nav className="mb-6" aria-label="面包屑导航">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link
              href="/skills"
              className="text-text-secondary hover:text-primary-600 transition-colors"
            >
              技能图谱
            </Link>
          </li>
          <FiChevronRight className="w-4 h-4 text-text-tertiary" />
          <li>
            <Link
              href={`/skills?category=${skill.categoryId}`}
              className="text-text-secondary hover:text-primary-600 transition-colors"
            >
              {skill.categoryName}
            </Link>
          </li>
          <FiChevronRight className="w-4 h-4 text-text-tertiary" />
          <li>
            <span className="text-text-primary font-medium">{skill.name}</span>
          </li>
        </ol>
      </nav>

      <Link
        href="/skills"
        className="inline-flex items-center gap-2 text-text-secondary hover:text-primary-600 transition-colors mb-6"
      >
        <FiArrowLeft className="w-4 h-4" />
        <span>返回技能列表</span>
      </Link>

      <SkillDetail skill={skill} />

      {skill.learningResources.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            学习资源
          </h2>
          <ResourceList resources={skill.learningResources} />
        </div>
      )}

      {relatedSkills.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            相关技能
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedSkills.map((relatedSkill) => (
              <Link
                key={relatedSkill.id}
                href={`/skills/${relatedSkill.id}`}
                className="group p-4 bg-white border border-border-primary rounded-xl hover:border-primary-300 hover:shadow-md transition-all"
              >
                <h3 className="font-semibold text-text-primary group-hover:text-primary-600 transition-colors mb-2">
                  {relatedSkill.name}
                </h3>
                <p className="text-sm text-text-secondary line-clamp-2">
                  {relatedSkill.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
