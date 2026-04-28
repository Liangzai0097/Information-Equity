import { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

import MainLayout from '../../(main)/layout';

import PostForm, { type PostFormData } from '@/components/features/experiences/PostForm';

export const metadata: Metadata = {
  title: '发布经验分享',
  description: '分享你的实习、求职、面试、学习经验，帮助更多工科生做出更好的职业选择。',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PostExperiencePage() {
  const handleSubmit = async (data: PostFormData) => {
    console.log('Submitting experience:', data);
  };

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

      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-3">
            分享你的经验
          </h1>
          <p className="text-text-secondary">
            你的经验可能帮助到很多迷茫的同学，感谢你的分享！
          </p>
        </div>

        <PostForm onSubmit={handleSubmit} />

        <div className="mt-6 p-6 bg-info-50 border border-info-200 rounded-2xl">
          <h3 className="font-medium text-info-800 mb-2">
            发布须知
          </h3>
          <ul className="text-sm text-info-700 space-y-1">
            <li>• 请确保内容真实可靠，不要编造或夸大经历</li>
            <li>• 避免透露个人隐私信息，如身份证号、薪资等</li>
            <li>• 尊重他人隐私，不要泄露面试题目细节</li>
            <li>• 文明用语，不要发布违规内容</li>
            <li>• 平台保留审核和删除的权利</li>
          </ul>
        </div>
      </div>
    </div>
    </MainLayout>
  );
}
