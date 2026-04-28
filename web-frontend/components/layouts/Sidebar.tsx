'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useCallback } from 'react';
import { 
  FiHome, 
  FiUser, 
  FiSettings, 
  FiChevronLeft,
  FiChevronRight,
  FiBookmark,
  FiTrendingUp
} from 'react-icons/fi';

const sidebarItems = [
  { 
    name: '概览', 
    href: '/dashboard', 
    icon: FiHome 
  },
  { 
    name: '我的技能', 
    href: '/dashboard/skills', 
    icon: FiTrendingUp 
  },
  { 
    name: '收藏内容', 
    href: '/dashboard/bookmarks', 
    icon: FiBookmark 
  },
  { 
    name: '个人资料', 
    href: '/dashboard/profile', 
    icon: FiUser 
  },
  { 
    name: '设置', 
    href: '/dashboard/settings', 
    icon: FiSettings 
  },
];

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = useCallback(() => {
    setCollapsed(prev => !prev);
  }, []);

  return (
    <aside
      className={clsx(
        'sticky top-20 h-[calc(100vh-5rem)] bg-white border-r border-border-primary transition-all duration-300',
        collapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      <div className="flex flex-col h-full py-6">
        <div className="flex items-center justify-end px-4 mb-6">
          <button
            onClick={toggleSidebar}
            className="p-2 text-text-tertiary hover:text-text-primary hover:bg-neutral-50 rounded-lg transition-colors"
            aria-label={collapsed ? '展开侧边栏' : '收起侧边栏'}
          >
            {collapsed ? (
              <FiChevronRight className="w-5 h-5" />
            ) : (
              <FiChevronLeft className="w-5 h-5" />
            )}
          </button>
        </div>

        <nav className="flex-1 px-3" aria-label="侧边导航">
          <ul className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={clsx(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group',
                      isActive
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-text-secondary hover:bg-neutral-50 hover:text-text-primary'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                    title={collapsed ? item.name : undefined}
                  >
                    <Icon className={clsx(
                      'w-5 h-5 flex-shrink-0',
                      isActive ? 'text-primary-600' : 'text-text-tertiary group-hover:text-text-primary'
                    )} />
                    {!collapsed && (
                      <span className="text-sm font-medium truncate">
                        {item.name}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {!collapsed && (
          <div className="px-4 pt-6 mt-6 border-t border-border-secondary">
            <div className="bg-primary-50 rounded-lg p-4">
              <p className="text-sm font-medium text-text-primary mb-2">
                需要帮助？
              </p>
              <p className="text-xs text-text-secondary mb-3">
                查看使用指南或联系客服
              </p>
              <Link
                href="/help"
                className="block w-full text-center py-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
              >
                查看帮助
              </Link>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
