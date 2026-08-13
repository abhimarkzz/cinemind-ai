import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import { WatchlistProvider } from "@/lib/watchlist";
import { ToastProvider } from "@/lib/toast";

export const metadata: Metadata = {
  title: "CineMind AI — Movie Discovery",
  description: "AI-powered cinematic movie discovery and recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-inter overflow-x-hidden min-h-screen flex flex-col">
        <WatchlistProvider>
          <ToastProvider>
            <div className="ambient-glow" aria-hidden />
            <Navbar />
            <div className="page-content flex-1 pb-28 md:pb-0">{children}</div>
            <Footer />
            <MobileNav />
          </ToastProvider>
        </WatchlistProvider>
      </body>
    </html>
  );
}
