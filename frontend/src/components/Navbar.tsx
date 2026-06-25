"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings, LogOut, LogIn, User, Sparkles } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [sessionUser, setSessionUser] = useState<any>(null);

  const checkSession = () => {
    const session = localStorage.getItem("buildwise_user");
    if (session) {
      try {
        setSessionUser(JSON.parse(session));
      } catch (e) {
        setSessionUser(null);
      }
    } else {
      setSessionUser(null);
    }
  };

  useEffect(() => {
    // Check initial state
    checkSession();

    // Listen to custom local storage events
    window.addEventListener("storage", checkSession);
    
    // Periodically sync (in case state changes inside single-page transitions)
    const interval = setInterval(checkSession, 1000);

    return () => {
      window.removeEventListener("storage", checkSession);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("buildwise_user");
    setSessionUser(null);
    router.push("/");
  };

  return (
    <header className="no-print sticky top-0 z-50 w-full border-b border-dark-border bg-dark-bg/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary-dark via-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/10 group-hover:shadow-primary/20 transition-all duration-300">
            <span className="font-serif font-bold text-black text-sm">B</span>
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
          {sessionUser?.role === "admin" && (
            <Link href="/admin" className="hover:text-primary transition-colors flex items-center gap-1 text-primary">
              <Settings className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </Link>
          )}
        </nav>

        {/* Auth status & CTA */}
        <div className="flex items-center gap-4 text-xs">
          {sessionUser ? (
            <div className="flex items-center gap-4">
              {/* User display */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dark-border bg-dark-card/50 text-slate-300">
                <User className="w-3.5 h-3.5 text-primary" />
                <span className="font-semibold text-[10px] uppercase tracking-wider">{sessionUser.name}</span>
              </div>
              
              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="px-3.5 py-2 border border-dark-border hover:border-red-500/30 hover:bg-red-500/5 text-slate-400 hover:text-red-400 rounded-lg font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {/* Login button */}
              <Link
                href="/login"
                className="px-4 py-2 border border-dark-border hover:border-primary/30 hover:bg-primary/5 text-slate-300 hover:text-primary rounded-lg font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
              
              {/* Launch Workspace CTA */}
              <Link 
                href="/dashboard" 
                className="hidden sm:inline-block relative px-5 py-2.5 rounded-lg font-bold uppercase tracking-wider text-black bg-gold-gradient hover:bg-gold-gradient-hover shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                Launch Workspace
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
