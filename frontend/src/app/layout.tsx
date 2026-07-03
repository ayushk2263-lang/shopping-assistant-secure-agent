import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { ShoppingBag, ShieldCheck } from "lucide-react";
import { Providers } from "./providers";
import { ThemeToggle } from "./components/ThemeToggle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SecureCart AI | Secure AI Shopping Assistant",
  description: "Experience secure, AI-powered retail assistance featuring STRIDE threat modeling, custom Semgrep validation, and secure discount code redemption.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col font-sans transition-colors duration-200`}
      >
        <Providers>
          {/* Header Navigation Bar */}
          <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800/60 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              {/* Logo / Branding */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-md">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                  SecureCart <span className="text-indigo-600 dark:text-indigo-400 font-medium">AI</span>
                </span>
              </div>

              {/* Navigation Links */}
              <nav className="flex items-center gap-4 sm:gap-6">
                <Link
                  href="/"
                  className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white transition-colors duration-150 ease-in-out"
                >
                  Home
                </Link>
                <Link
                  href="/chat"
                  className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white transition-colors duration-150 ease-in-out"
                >
                  Chat Assistant
                </Link>
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Secure Environment
                </span>
                <ThemeToggle />
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-grow flex flex-col">
            {children}
          </main>

          {/* Global Footer */}
          <footer className="border-t border-slate-200 dark:border-slate-900 bg-white/40 dark:bg-slate-950/40 py-8 text-center text-xs text-slate-500 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p>© {new Date().getFullYear()} SecureCart AI. All rights reserved.</p>
              <div className="flex gap-4">
                <span className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors duration-150 cursor-pointer">Security Policy</span>
                <span>•</span>
                <span className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors duration-150 cursor-pointer">STRIDE Model Documentation</span>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
