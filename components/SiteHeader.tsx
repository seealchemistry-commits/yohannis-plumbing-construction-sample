'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import tiratLogoMark from '../public/assets/tirat-logo-mark.png';

interface SiteHeaderProps {
  onRequestQuote?: () => void;
}

export default function SiteHeader({ onRequestQuote }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const navCopy = t.contractor.nav;
  const isHome = pathname === '/';

  useEffect(() => {
    if (pathname !== '/maintenance') {
      router.prefetch('/maintenance');
    }
  }, [pathname, router]);

  const navLinks = [
    { href: isHome ? '#services' : '/#services', label: navCopy.services, isRoute: false },
    { href: isHome ? '#process' : '/#process', label: navCopy.process, isRoute: false },
    { href: isHome ? '#projects' : '/#projects', label: navCopy.projects, isRoute: false },
    { href: '/maintenance', label: navCopy.maintenance, isRoute: true },
    { href: isHome ? '#contact' : '/#contact', label: navCopy.contact, isRoute: false },
  ] as const;

  const handleQuoteClick = () => {
    if (onRequestQuote) {
      onRequestQuote();
      return;
    }
    router.push('/#contact-form');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-10">
        {/* Brand Logo & Wordmark */}
        {isHome ? (
          <a
            href="#home"
            data-testid="navbar-logo-link"
            aria-label="ጥራት ፕላምቢንግ"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex min-w-0 sm:shrink-0 items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] sm:gap-3"
          >
            <Image
              src={tiratLogoMark}
              alt="ጥራት ፕላምቢንግ"
              priority
              referrerPolicy="no-referrer"
              data-testid="navbar-logo-img"
              className="logo-mark-blend h-7 w-auto shrink-0 object-contain sm:h-9 lg:h-10"
            />
            <span className="truncate text-[13px] font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-amber)] sm:text-base lg:text-lg whitespace-nowrap">
              ጥራት ፕላምቢንግ
            </span>
          </a>
        ) : (
          <Link
            href="/"
            data-testid="navbar-logo-link"
            aria-label="ጥራት ፕላምቢንግ"
            className="group flex min-w-0 sm:shrink-0 items-center gap-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] sm:gap-3"
          >
            <Image
              src={tiratLogoMark}
              alt="ጥራት ፕላምቢንግ"
              priority
              referrerPolicy="no-referrer"
              data-testid="navbar-logo-img"
              className="logo-mark-blend h-7 w-auto shrink-0 object-contain sm:h-9 lg:h-10"
            />
            <span className="truncate text-[13px] font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-amber)] sm:text-base lg:text-lg whitespace-nowrap">
              ጥራት ፕላምቢንግ
            </span>
          </Link>
        )}

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label={navCopy.navAriaLabel}
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-[var(--text-muted)]"
        >
          {navLinks.map((link) => {
            const activeRoute = link.isRoute && pathname === link.href;

            if (link.isRoute) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  scroll={false}
                  data-testid="nav-maintenance-link"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className={`inline-flex shrink-0 items-center rounded-md border px-3 py-1.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                    activeRoute
                      ? 'border-[#D4AF37] bg-[rgba(212,175,55,0.18)] text-[var(--accent-gold)] shadow-[0_0_16px_rgba(212,175,55,0.22)]'
                      : 'border-[rgba(212,175,55,0.4)] bg-[rgba(212,175,55,0.1)] text-[var(--accent-gold)] hover:border-[#D4AF37] hover:bg-[rgba(212,175,55,0.18)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[var(--text-primary)] hover:underline hover:decoration-[#D4AF37] hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle + Language Switcher + Primary Quote CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2.5">
          <ThemeToggle />
          <LanguageSwitcher variant="desktop" />
          <LanguageSwitcher variant="mobile-bar" />

          {/* Primary Quote CTA */}
          <button
            type="button"
            onClick={handleQuoteClick}
            data-testid="header-quote-cta"
            className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0A0A0B] transition-colors hover:bg-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] whitespace-nowrap shrink-0 lg:px-5"
          >
            {navCopy.quoteCta}
          </button>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? navCopy.closeMenu : navCopy.openMenu}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-body)] lg:hidden hover:border-[#F59E0B]/60 hover:bg-[var(--bg-card-hover)]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={navCopy.mobileNavAriaLabel}
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <LanguageSwitcher variant="mobile-drawer" />

            {navLinks.map((link) => {
              const activeRoute = link.isRoute && pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={link.isRoute ? true : undefined}
                  scroll={link.isRoute ? false : undefined}
                  data-testid={link.isRoute ? 'mobile-nav-maintenance-link' : undefined}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (link.isRoute) {
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }
                  }}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium ${
                    activeRoute
                      ? 'bg-[#F59E0B]/15 text-[var(--accent-amber)]'
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleQuoteClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#F59E0B] px-4 text-sm font-bold text-[#0A0A0B] hover:bg-[#D97706]"
            >
              {navCopy.quoteCta}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
