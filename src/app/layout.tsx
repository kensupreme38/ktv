import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Providers from '@/components/app/providers';
import { FloatingContactBar } from '@/components/layout/FloatingContactBar';
import { ScrollToTopButton } from '@/components/layout/ScrollToTopButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NightLife - Premier Entertainment Venue Booking',
  description: 'The leading booking platform for KTVs, Clubs, and Live Houses in Singapore, Vietnam, Thailand, Malaysia. Discover and book now!',
  authors: [{ name: 'NightLife Platform' }],
  keywords: 'ktv, club, live house, booking, karaoke, nightlife, singapore, vietnam, thailand, malaysia',
  openGraph: {
    title: 'NightLife - Premier Entertainment Venue Booking',
    description: 'The leading booking platform for KTVs, Clubs, and Live Houses in Southeast Asia',
    type: 'website',
    images: ['https://images.unsplash.com/photo-1517457373958-b7bdd4587205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxuaWdodCUyMGNsdWIlMjBwYXJ0eXxlbnwwfHx8fDE3NTkwNzI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@lovable_dev',
    images: ['https://images.unsplash.com/photo-1517457373958-b7bdd4587205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxuaWdodCUyMGNsdWIlMjBwYXJ0eXxlbnwwfHx8fDE3NTkwNzI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {children}
            <FloatingContactBar />
            <ScrollToTopButton />
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}
