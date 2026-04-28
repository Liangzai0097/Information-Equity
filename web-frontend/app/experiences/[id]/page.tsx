import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiThumbsUp } from 'react-icons/fi';

import MainLayout from '../../(main)/layout';

import CommentSection from '@/components/features/experiences/CommentSection';
import ExperienceDetail from '@/components/features/experiences/ExperienceDetail';
import { 
  mockExperiences, 
  mockComments, 
  getExperienceById,
  getCommentsByExperienceId
} from '@shared/mocks/data/experiences';


interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const experience = getExperienceById(params.id);

  if (!experience) {
    return {
      title: '经验分享不存在',
    };
  }

  return {
    title: experience.title,
    description: experience.content.slice(0, 160),
    keywords: [...experience.tags, experience.type, experience.authorCompany].filter(Boolean),
    authors: [{ name: experience.isAnonymous ? '匿名用户' : experience.authorName }],
    openGraph: {
      title: experience.title,
      description: experience.content.slice(0, 160),
      type: 'article',
      url: `https://information-equity.com/experiences/${experience.id}`,
      publishedTime: experience.createdAt,
      authors: [experience.isAnonymous ? '匿名用户' : experience.authorName],
      tags: experience.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: experience.title,
      description: experience.content.slice(0, 160),
    },
  };
}

export function generateStaticParams() {
  return mockExperiences.map((exp) => ({
    id: exp.id,
  }));
}

export default function ExperienceDetailPage({ params }: Props) {
  const experience = getExperienceById(params.id);

  if (!experience) {
    notFound();
  }

  const comments = getCommentsByExperienceId(params.id);

  const relatedExperiences = mockExperiences
    .filter((exp) => exp.id !== experience.id)
    .filter((exp) => 
      exp.type === experience.type ||
      exp.tags.some((tag) => experience.tags.includes(tag)) ||
      exp.authorCompany === experience.authorCompany
    )
    .slice(0, 3);

  return (
    <MainLayout>
      <div className="container py-8">
      <div className="mb-6">
        <Link
          href="/experiences"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-primary-600 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          返回列表
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <ExperienceDetail
            id={experience.id}
            title={experience.title}
            type={experience.type}
            authorName={experience.authorName}
            authorUniversity={experience.authorUniversity}
            authorMajor={experience.authorMajor}
            authorCompany={experience.authorCompany}
            content={experience.content}
            tags={experience.tags}
            likes={experience.likes}
            comments={experience.comments}
            views={experience.views}
            isAnonymous={experience.isAnonymous}
            createdAt={experience.createdAt}
          />

          <CommentSection experienceId={experience.id} comments={comments} />
        </div>

        <aside className="hidden lg:block w-80 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            {relatedExperiences.length > 0 && (
              <div className="bg-white rounded-2xl border border-border-primary p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <FiThumbsUp className="w-5 h-5 text-primary-500" />
                  相关推荐
                </h3>
                <div className="space-y-4">
                  {relatedExperiences.map((exp) => (
                    <Link
                      key={exp.id}
                      href={`/experiences/${exp.id}`}
                      className="block group"
                    >
                      <div className="text-sm font-medium text-text-primary group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">
                        {exp.title}
                      </div>
                      <div className="text-xs text-text-tertiary">
                        {exp.likes} 赞 · {exp.comments} 评论
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl border border-primary-100 p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                有帮助吗？
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                如果这篇经验对你有帮助，别忘了点赞和分享！
              </p>
              <Link
                href="/experiences/post"
                className="text-primary-600 text-sm font-medium hover:text-primary-700 transition-colors"
              >
                分享你的经验 →
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: experience.title,
            description: experience.content.slice(0, 160),
            author: {
              '@type': 'Person',
              name: experience.isAnonymous ? '匿名用户' : experience.authorName,
            },
            datePublished: experience.createdAt,
            dateModified: experience.updatedAt,
            publisher: {
              '@type': 'Organization',
              name: '信息平权平台',
              url: 'https://information-equity.com',
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://information-equity.com/experiences/${experience.id}`,
            },
          }),
        }}
      />
    </div>
    </MainLayout>
  );
}
