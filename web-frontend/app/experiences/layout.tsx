import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: '经验分享',
    template: '%s | 信息平权平台',
  },
  description: '真实的工科生经验分享平台，涵盖实习、求职、面试、学习等方面',
};

export default function ExperiencesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background-primary">
      {children}
    </div>
  );
}
