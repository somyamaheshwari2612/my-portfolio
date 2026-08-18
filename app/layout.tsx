import type { Metadata } from "next";

import "./globals.css";
import profileData from "@/data/profile.json";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://somyamaheshwari.com'),
  title: {
    template: '%s | Somya Maheshwari',
    default: `${profileData.name} | Portfolio`,
  },
  description: profileData.shortTagline,
  openGraph: {
    title: `${profileData.name} | Portfolio`,
    description: profileData.shortTagline,
    url: 'https://somyamaheshwari.com',
    siteName: profileData.name,
    locale: 'en_US',
    type: 'website',
  },
};

import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { SearchPalette } from "@/components/ui/SearchPalette";

// ... keep the metadata and fonts stuff at the top ...

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased flex h-screen overflow-hidden bg-noise transition-colors duration-700">
        <ThemeProvider defaultTheme="dark">
          {/* Left Side: Sidebar */}
          <Sidebar />

          {/* Right Side: Main Content Area (Floating Page) */}
          <div className="flex-1 flex flex-col h-[calc(100vh-1rem)] my-2 mr-2 bg-card rounded-2xl md:rounded-l-2xl shadow-xl border border-zinc-200/60 dark:border-zinc-800/60 overflow-hidden relative transition-colors duration-700 bg-grid-cyber">
            <TopBar />
            
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto w-full relative">
              {children}
            </div>
            
            <SearchPalette />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
