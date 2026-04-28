import { Metadata } from 'next';
import Link from 'next/link';
import { FiSearch, FiPlus, FiFilter } from 'react-icons/fi';

import MainLayout from '../(main)/layout';

import ExperienceFeed from '@/components/features/experiences/ExperienceFeed';
import { CHINESE_TECH_COMPANIES } from '@shared/constants';
import { mockExperiences } from '@shared/mocks/data/experiences';


export const metadata: Metadata = {
  title: '经验分享',
  description: '真实的工科生经验分享平台，涵盖实习、求职、面试、学习等方面，帮助每一位工科生做出更好的职业选择。',
  keywords: ['经验分享', '实习经历', '面试经验', '求职心得', '职业规划', '工科生'],
  openGraph: {
    title: '经验分享 | 信息平权平台',
    description: '真实的工科生经验分享平台',
    type: 'website',
    url: 'https://information-equity.com/experiences',
  },
};

const EXPERIENCE_TYPES = [
  { value: null, label: '全部' },
  { value: '实习经历', label: '实习' },
  { value: '面试经历', label: '面试' },
  { value: '项目经验', label: '项目' },
  { value: '职场感悟', label: '职场' },
  { value: '学习心得', label: '学习' },
] as const;

export default function ExperiencesPage({
  searchParams,
}: {
  searchParams: { type?: string };
}) {
  const selectedType = searchParams.type as typeof EXPERIENCE_TYPES[number]['value'] | null;
  
  const filteredExperiences = selectedType
    ? mockExperiences.filter((exp) => exp.type === selectedType)
    : mockExperiences;

  return (
    <MainLayout>
      <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-3">
          经验分享
        </h1>
        <p className="text-lg text-text-secondary">
          真实的工科生经验分享，涵盖实习、求职、面试、学习等方面
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
              <input
                type="search"
                placeholder="搜索经验分享..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-border-primary rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                aria-label="搜索经验分享"
              />
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {EXPERIENCE_TYPES.map((type) => {
              const isActive = selectedType === type.value;
              const href = type.value ? `/experiences?type=${type.value}` : '/experiences';
              
              return (
                <Link
                  key={type.label}
                  href={href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary-500 text-white'
                      : 'bg-white border border-border-primary text-text-secondary hover:border-primary-300 hover:text-primary-600'
                  }`}
                >
                  {type.label}
                </Link>
              );
            })}
          </div>

          <ExperienceFeed
            initialExperiences={filteredExperiences}
            initialTotal={filteredExperiences.length}
            type={selectedType}
          />
        </div>

        <aside className="hidden xl:block w-80 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            <div className="bg-white rounded-2xl border border-border-primary p-6">
              <Link
                href="/experiences/post"
                className="flex items-center justify-center gap-2 w-full py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30"
              >
                <FiPlus className="w-5 h-5" />
                分享我的经验
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-border-primary p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                <FiFilter className="w-5 h-5 text-primary-500" />
                热门公司
              </h3>
              <div className="space-y-2">
                {CHINESE_TECH_COMPANIES.slice(0, 8).map((company) => (
                  <Link
                    key={company}
                    href={`/experiences?company=${encodeURIComponent(company)}`}
                    className="block px-3 py-2 text-sm text-text-secondary hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors"
                  >
                    {company}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl border border-primary-100 p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                分享你的故事
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                你的经验可能帮助到很多迷茫的同学，快来分享吧！
              </p>
              <Link
                href="/experiences/post"
                className="text-primary-600 text-sm font-medium hover:text-primary-700 transition-colors"
              >
                立即发布 →
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <Link
        href="/experiences/post"
        className="fixed bottom-6 right-6 xl:hidden flex items-center justify-center w-14 h-14 bg-primary-500 text-white rounded-full shadow-lg shadow-primary-500/30 hover:bg-primary-600 hover:shadow-xl transition-all z-fixed"
        aria-label="分享我的经验"
      >
        <FiPlus className="w-6 h-6" />
      </Link>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: '经验分享',
            description: '真实的工科生经验分享',
            numberOfItems: mockExperiences.length,
            itemListElement: mockExperiences.map((exp, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `https://information-equity.com/experiences/${exp.id}`,
              name: exp.title,
            })),
          }),
        }}
      />
    </div>
    </MainLayout>
  );
}
