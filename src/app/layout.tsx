import type { Metadata } from 'next';
import { Bricolage_Grotesque, Manrope, Noto_Sans_Kannada } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SiteBackground from '@/components/layout/SiteBackground';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap'
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap'
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ['kannada'],
  variable: '--font-kannada',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Udupi Explorer — Smart Local Tourism Business Portal',
  description:
    'Discover coastal Karnataka the local way. Connect with verified travel agencies, homestays, local guides, and cultural experiences in the Udupi region.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${bricolage.variable} ${manrope.variable} ${notoKannada.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');"
          }}
        />
      </head>
      <body className="min-h-screen text-[#f5f7fa]">
        <SiteBackground />
        <div className="relative z-[1] flex min-h-screen flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#ffb627] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07090d]"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
