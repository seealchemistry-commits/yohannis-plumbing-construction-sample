'use client';

import { ArrowUpRight, Instagram, Music2, Youtube } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/catalog';
import { useLanguage } from '@/lib/i18n/context';

export default function FooterSocialSection() {
  const { t } = useLanguage();
  const footerCopy = t.contractor.footer;

  const socialChannels = [
    {
      id: 'youtube',
      label: 'YouTube',
      handle: COMPANY_INFO.youtubeHandle,
      href: COMPANY_INFO.youtubeHref,
      Icon: Youtube,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: COMPANY_INFO.tiktokHandle,
      href: COMPANY_INFO.tiktokHref,
      Icon: Music2,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: COMPANY_INFO.instagramHandle,
      href: COMPANY_INFO.instagramHref,
      Icon: Instagram,
    },
  ];

  return (
    <div data-testid="footer-social-section">
      <p className="text-xs font-bold tracking-wide text-[var(--text-primary)] uppercase">
        {footerCopy.socialHeading}
      </p>
      <p className="mt-2.5 text-xs leading-[1.65] text-[var(--text-muted)]">
        {footerCopy.socialSubcopy}
      </p>

      <ul className="mt-4 space-y-2.5">
        {socialChannels.map((channel) => {
          const ChannelIcon = channel.Icon;
          return (
            <li key={channel.id}>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`footer-social-${channel.id}`}
                aria-label={`${channel.label} — ${channel.handle}`}
                className="group flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45 hover:bg-[var(--bg-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors group-hover:border-[#D4AF37]/35 group-hover:text-[var(--accent-gold)]"
                    aria-hidden="true"
                  >
                    <ChannelIcon className="h-3 w-3" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-amber)]">
                      {channel.label}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {channel.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3 w-3 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-gold)]"
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
