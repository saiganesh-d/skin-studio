import type { Metadata } from 'next';
import { Inter, Cinzel, Outfit } from 'next/font/google';
import './globals.css';
import './App.css';
import NavbarWrapper from '@/components/NavbarWrapper';
import FooterWrapper from '@/components/FooterWrapper';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Toaster } from '@/components/ui/sonner';
import { VersionProvider } from '@/lib/VersionContext';
import { VersionToggle } from '@/components/VersionToggle';
import { CustomCursorProvider } from '@/lib/CustomCursor';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'Skin Studio',
  description: 'Advanced dermatological solutions for radiant, healthy skin.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable} ${outfit.variable}`}>
      <body className={`min-h-screen bg-background font-sans antialiased text-white`}>
        <VersionProvider>
          <CustomCursorProvider>
            <div className="grain-overlay">
              <VersionToggle />
              <NavbarWrapper />
              <main>{children}</main>
              <FooterWrapper />
              <WhatsAppButton />
              <Toaster position="top-right" />
            </div>
          </CustomCursorProvider>
        </VersionProvider>
      </body>
    </html>
  );
}
