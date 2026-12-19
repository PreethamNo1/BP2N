import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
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
    <html lang="en" className={`dark ${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#07090d] text-[#f5f7fa]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
