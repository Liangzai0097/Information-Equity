import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: '信息平权平台 - 工科生职业导航系统',
    template: '%s | 信息平权平台',
  },
  description: '基于真实经验的工科生职业导航系统。不是泛泛而谈，而是过来人告诉你每一步该做什么。',
  keywords: ['职业规划', '工科生', '求职', '实习', '技能图谱', '经验分享'],
  authors: [{ name: '信息平权平台团队' }],
  creator: '信息平权平台',
  publisher: '信息平权平台',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://information-equity.com',
    siteName: '信息平权平台',
    title: '信息平权平台 - 工科生职业导航系统',
    description: '基于真实经验的工科生职业导航系统',
  },
  twitter: {
    card: 'summary_large_image',
    title: '信息平权平台 - 工科生职业导航系统',
    description: '基于真实经验的工科生职业导航系统',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#2196f3' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className="min-h-screen bg-background-primary text-text-primary antialiased">
        <div id="root" className="flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
