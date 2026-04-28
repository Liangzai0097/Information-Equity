'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useCallback } from 'react';
import { FiMenu, FiX, FiUser, FiChevronDown } from 'react-icons/fi';

const navigation = [
  { name: '技能图谱', href: '/skills' },
  { name: '经验分享', href: '/experiences' },
  { name: '成长路径', href: '/career-paths' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const toggleUserMenu = useCallback(() => {
    setUserMenuOpen((prev) => !prev);
  }, []);

  const isLoggedIn = false;

  return (
    <header className="border-border-primary sticky top-0 z-50 border-b bg-white shadow-sm">
      <nav className="container" aria-label="主导航">
        <div className="flex h-16 items-center justify-between md:h-20">
          <div className="flex items-center gap-8">
            <Link href="/" className="group flex items-center gap-2" aria-label="信息平权平台首页">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 transition-transform group-hover:scale-105">
                <span className="text-lg font-bold text-white">信</span>
              </div>
              <span className="text-text-primary hidden text-lg font-bold sm:block">
                信息平权平台
              </span>
            </Link>

            <div className="hidden items-center gap-6 md:flex">
              {navigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={clsx(
                      'relative px-3 py-2 text-sm font-medium transition-colors',
                      isActive ? 'text-primary-600' : 'text-text-secondary hover:text-text-primary'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-primary-500" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={toggleUserMenu}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-neutral-100"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                  aria-label="用户菜单"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100">
                    <FiUser className="h-4 w-4 text-primary-600" />
                  </div>
                  <span className="text-text-primary text-sm font-medium">用户名</span>
                  <FiChevronDown
                    className={clsx(
                      'text-text-tertiary h-4 w-4 transition-transform',
                      userMenuOpen && 'rotate-180'
                    )}
                  />
                </button>

                {userMenuOpen && (
                  <>
                    <div
                      className="z-dropdown fixed inset-0"
                      onClick={() => setUserMenuOpen(false)}
                      aria-hidden="true"
                    />
                    <div
                      className="border-border-primary z-dropdown absolute right-0 mt-2 w-48 rounded-lg border bg-white py-1 shadow-lg"
                      role="menu"
                    >
                      <Link
                        href="/profile"
                        className="text-text-secondary hover:text-text-primary block px-4 py-2 text-sm hover:bg-neutral-50"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        个人中心
                      </Link>
                      <Link
                        href="/settings"
                        className="text-text-secondary hover:text-text-primary block px-4 py-2 text-sm hover:bg-neutral-50"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        设置
                      </Link>
                      <hr className="border-border-secondary my-1" />
                      <button
                        className="text-error-600 block w-full px-4 py-2 text-left text-sm hover:bg-error-50"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        退出登录
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-text-primary px-4 py-2 text-sm font-medium transition-colors hover:text-primary-600"
                >
                  登录
                </Link>
                <Link
                  href="/register"
                  className="shadow-button rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600"
                >
                  注册
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="text-text-secondary hover:text-text-primary rounded-lg p-2 transition-colors hover:bg-neutral-100 md:hidden"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
          >
            {mobileMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="border-border-secondary border-t py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={clsx(
                      'rounded-lg px-4 py-3 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-text-secondary hover:text-text-primary hover:bg-neutral-50'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={closeMobileMenu}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="border-border-secondary mt-4 flex flex-col gap-2 border-t pt-4">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/profile"
                    className="text-text-primary rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-neutral-50"
                    onClick={closeMobileMenu}
                  >
                    个人中心
                  </Link>
                  <button
                    className="text-error-600 rounded-lg px-4 py-3 text-left text-base font-medium transition-colors hover:bg-error-50"
                    onClick={closeMobileMenu}
                  >
                    退出登录
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-text-primary border-border-primary rounded-lg border px-4 py-3 text-center text-base font-medium transition-colors hover:bg-neutral-50"
                    onClick={closeMobileMenu}
                  >
                    登录
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-lg bg-primary-500 px-4 py-3 text-center text-base font-medium text-white transition-colors hover:bg-primary-600"
                    onClick={closeMobileMenu}
                  >
                    注册
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
