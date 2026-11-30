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
      <p className="text-xs font-bold tracking-wide text-[#F8FAFC] uppercase">
        {footerCopy.socialHeading}
      </p>
      <p className="mt-2.5 text-xs leading-[1.65] text-[#A1A8B3]">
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
                className="group flex items-center justify-between gap-2.5 rounded-xl border border-white/[0.08] bg-[#111214] px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45 hover:bg-[#16181D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#0B0D10] text-[#A1A8B3] transition-colors group-hover:border-[#D4AF37]/35 group-hover:text-[#D4AF37]"
                    aria-hidden="true"
                  >
                    <ChannelIcon className="h-3 w-3" strokeWidth={1.75} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#F59E0B]">
                      {channel.label}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#A1A8B3]">
                      {channel.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3 w-3 shrink-0 text-[#A1A8B3] transition-colors group-hover:text-[#D4AF37]"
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
