import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif"
});

export const metadata: Metadata = {
  title: "BuildWise AI – Smart Construction Cost Estimator",
  description: "Elite AI-powered construction cost estimation and predictive analytics for modern real estate and enterprise developments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans min-h-screen bg-dark-bg text-slate-100 flex flex-col antialiased bg-grid-lines`}>
        {/* Top Accent Line */}
        <div className="h-[2px] w-full bg-gold-gradient" />
        
        {/* Global Navigation */}
        <header className="no-print sticky top-0 z-50 w-full border-b border-dark-border bg-dark-bg/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary-dark via-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/10 group-hover:shadow-primary/20 transition-all duration-300">
                <span className="font-serif font-bold text-black text-sm">B</span>
                {/* Decorative gold ring */}
                <div className="absolute inset-0 border border-white/20 rounded-lg" />
              </div>
              <span className="text-xl font-bold font-serif tracking-wide text-gold-gradient">
                BuildWise <span className="text-slate-400 font-sans font-light text-sm">AI</span>
              </span>
            </Link>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/dashboard" className="hover:text-primary transition-colors">Workspace</Link>
              <a href="#features" className="hover:text-primary transition-colors">Features</a>
              <a href="#testimonials" className="hover:text-primary transition-colors">Case Studies</a>
            </nav>

            {/* CTA */}
            <div className="flex items-center gap-4">
              <Link 
                href="/dashboard" 
                className="relative px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-black bg-gold-gradient hover:bg-gold-gradient-hover shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                Launch Workspace
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full relative">
          {children}
        </main>

        {/* Global Footer */}
        <footer className="no-print border-t border-dark-border bg-dark-card/50 py-12 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-gold-gradient">BuildWise AI</span>
              <span className="text-slate-700">|</span>
              <span>Smart Construction Cost Estimator</span>
            </div>
            <div className="flex gap-6 text-slate-400">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Support</a>
            </div>
            <p>&copy; {new Date().getFullYear()} BuildWise AI. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

