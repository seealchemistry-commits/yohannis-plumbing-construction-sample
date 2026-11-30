import type { Metadata } from 'next';
import {
  Noto_Sans_Ethiopic,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import { ThemeProvider } from '@/lib/theme/context';
import './globals.css';

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('tirat_plumbing_theme_v1');var m=(t==='light'||t==='dark')?t:'light';var r=document.documentElement;r.setAttribute('data-theme',m);r.classList.toggle('dark',m==='dark');r.classList.toggle('light',m==='light');r.style.colorScheme=m;}catch(e){}})();`;

export const metadata: Metadata = {
  title: 'ጥራት ፕላምቢንግ | Tirat Plumbing — Reliable Plumbing & Real Estate Contracting',
  description:
    'Reliable residential, commercial, and real estate plumbing services in Addis Ababa. Leak detection, drain cleaning, pipe replacement, water heaters, 24/7 emergency dispatch, and certified project handovers.',
  openGraph: {
    title: 'ጥራት ፕላምቢንግ | Tirat Plumbing — Reliable Plumbing & Real Estate Contracting',
    description:
      'Reliable residential, commercial, and real estate plumbing services in Addis Ababa with certified handover documentation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ጥራት ፕላምቢንግ | Tirat Plumbing — Reliable Plumbing & Real Estate Contracting',
    description:
      'Reliable residential, commercial, and real estate plumbing services in Addis Ababa with certified handover documentation.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${ethiopic.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--bg-page)] text-[var(--text-body)]"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
