"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, User, Lock, Sparkles, ArrowRight, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if already logged in
  useEffect(() => {
    const session = localStorage.getItem("buildwise_user");
    if (session) {
      try {
        const user = JSON.parse(session);
        if (user.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
      } catch (e) {
        // Clear corrupt session
        localStorage.removeItem("buildwise_user");
      }
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const sanitizedEmail = email.trim().toLowerCase();
      const sanitizedPassword = password.trim();

      if (sanitizedEmail === "admin@buildwise.com" && sanitizedPassword === "admin123") {
        // Set Admin Session
        const adminUser = {
          email: "admin@buildwise.com",
          name: "Executive Administrator",
          role: "admin",
          token: "jwt_admin_mock_token_2026"
        };
        localStorage.setItem("buildwise_user", JSON.stringify(adminUser));
        
        // Custom event to update header navigation
        window.dispatchEvent(new Event("storage"));
        
        router.push("/admin");
      } else if (sanitizedEmail === "user@buildwise.com" && sanitizedPassword === "user123") {
        // Set User Session
        const standardUser = {
          email: "user@buildwise.com",
          name: "Developer Partner",
          role: "user",
          token: "jwt_user_mock_token_2026"
        };
        localStorage.setItem("buildwise_user", JSON.stringify(standardUser));
        
        // Custom event to update header navigation
        window.dispatchEvent(new Event("storage"));
        
        router.push("/dashboard");
      } else {
        setError("Invalid credentials. Try admin@buildwise.com / admin123");
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden bg-grid-lines">
      {/* Background glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="glass-panel rounded-2xl p-8 relative overflow-hidden border border-primary/10">
          {/* Top golden border ribbon */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gold-gradient" />

          {/* Logo & Heading */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-primary-dark via-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/10 mb-4">
              <span className="font-serif font-bold text-black text-lg">B</span>
              <div className="absolute inset-0 border border-white/20 rounded-lg" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-white tracking-wide">
              Welcome to <span className="text-gold-gradient">BuildWise AI</span>
            </h2>
            <p className="text-slate-400 text-xs mt-1.5 font-light tracking-wide">
              Sign in to access premium costing feasibility workspace.
            </p>
          </div>

          {/* Error Alert */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 overflow-hidden"
              >
                <div className="flex items-center gap-3 p-3 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-light">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email input */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-dark-bg/80 border border-dark-border rounded-lg py-3 pl-10 pr-4 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-sans font-medium"
                />
                <User className="w-4 h-4 text-slate-600 absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Password input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Password
                </label>
                <a href="#" className="text-[10px] font-semibold text-primary/60 hover:text-primary transition-colors">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-dark-bg/80 border border-dark-border rounded-lg py-3 pl-10 pr-10 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-sans font-medium"
                />
                <Lock className="w-4 h-4 text-slate-600 absolute left-3 top-3.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-600 hover:text-slate-400 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gold-gradient hover:bg-gold-gradient-hover text-black font-extrabold uppercase tracking-widest text-[11px] rounded-lg shadow-lg shadow-primary/10 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 active:scale-[0.99] cursor-pointer mt-2"
            >
              {isLoading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Authenticate Session</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Login Hint Box */}
          <div className="mt-8 pt-6 border-t border-dark-border/80 text-center">
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600 block mb-3">
              Developer Quick Access Demo
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@buildwise.com");
                  setPassword("admin123");
                }}
                className="py-2 px-3 rounded bg-dark-bg/40 border border-dark-border hover:border-primary/30 text-[10px] text-slate-400 hover:text-slate-200 transition-all text-left cursor-pointer"
              >
                <div className="font-semibold text-primary text-[9px] uppercase tracking-wide">Administrator</div>
                <div className="font-mono mt-0.5 text-[8px] opacity-75">admin@buildwise.com</div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("user@buildwise.com");
                  setPassword("user123");
                }}
                className="py-2 px-3 rounded bg-dark-bg/40 border border-dark-border hover:border-primary/30 text-[10px] text-slate-400 hover:text-slate-200 transition-all text-left cursor-pointer"
              >
                <div className="font-semibold text-primary text-[9px] uppercase tracking-wide">Partner User</div>
                <div className="font-mono mt-0.5 text-[8px] opacity-75">user@buildwise.com</div>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
