import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/providers";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Axiom Trade Pulse - Token Discovery",
  description: "Discover new tokens, track final stretch tokens, and monitor migrated pairs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full flex flex-col overflow-hidden`}
      >
        <div className="shrink-0">
          <Header />
        </div>
        
        <div className="flex-1 min-h-0 overflow-hidden">
          <Providers>{children}</Providers>
        </div>
        
        <div className="shrink-0">
          <Footer/>
        </div>
      </body>
    </html>
  );
}
