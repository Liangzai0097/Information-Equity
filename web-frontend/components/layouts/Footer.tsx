import Link from 'next/link';
import { FiGithub, FiMail, FiMessageCircle } from 'react-icons/fi';

const quickLinks = [
  { name: '关于我们', href: '/about' },
  { name: '联系我们', href: '/contact' },
  { name: '隐私政策', href: '/privacy' },
  { name: '使用条款', href: '/terms' },
];

const socialLinks = [
  { 
    name: 'GitHub', 
    href: 'https://github.com',
    icon: FiGithub,
    label: '访问我们的 GitHub 主页'
  },
  { 
    name: '邮箱', 
    href: 'mailto:contact@example.com',
    icon: FiMail,
    label: '发送邮件给我们'
  },
  { 
    name: '微信', 
    href: '#',
    icon: FiMessageCircle,
    label: '关注我们的微信公众号'
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-300 border-t border-neutral-800">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">信</span>
              </div>
              <span className="text-lg font-bold text-white">
                信息平权平台
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-sm">
              基于真实经验的工科生职业导航系统。我们致力于打破信息壁垒，
              让每一个有梦想的工科生都能获得真实的职业指导。
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-4">
              快速链接
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-white mb-4">
              关注我们
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors group"
                    aria-label={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
            <div className="mt-6">
              <p className="text-xs text-neutral-500">
                合作洽谈：contact@example.com
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-500">
              © {currentYear} 信息平权平台. 保留所有权利.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                隐私政策
              </Link>
              <Link
                href="/terms"
                className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
              >
                使用条款
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
