import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '技能图谱',
  description: '探索各行业核心技能，从编程开发到人工智能，助你构建完整的技能体系',
  openGraph: {
    title: '技能图谱 - 信息平权平台',
    description: '探索各行业核心技能，从编程开发到人工智能',
    type: 'website',
  },
};

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background-primary">
      <div className="container py-8">
        {children}
      </div>
    </div>
  );
}
