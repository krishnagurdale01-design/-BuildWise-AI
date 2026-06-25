import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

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
        
        {/* Dynamic Global Navigation */}
        <Navbar />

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

