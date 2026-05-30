"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  ArrowRight, 
  Cpu, 
  FileSpreadsheet, 
  ShieldAlert, 
  Sparkles, 
  TrendingDown, 
  Award, 
  Building, 
  CheckCircle,
  Quote
} from "lucide-react";
import Skyline from "@/components/Skyline";
import Counter from "@/components/Counter";

export default function LandingPage() {
  // States for micro-estimator demonstration
  const [selectedType, setSelectedType] = useState("Villa");
  const [area, setArea] = useState(2500);
  const [quality, setQuality] = useState("Premium");
  const [demoCost, setDemoCost] = useState<number | null>(null);
  const [calculating, setCalculating] = useState(false);

  const handleDemoCalculate = () => {
    setCalculating(true);
    setDemoCost(null);
    setTimeout(() => {
      // Realistic base rates
      let baseRate = 180; // Standard USD base rate per sq ft
      if (selectedType === "Commercial") baseRate = 220;
      if (selectedType === "Industrial") baseRate = 150;
      if (selectedType === "Villa") baseRate = 250;
      if (selectedType === "Apartment") baseRate = 200;

      // Quality multiplier
      let qualityMultiplier = 1.0;
      if (quality === "Economy") qualityMultiplier = 0.85;
      if (quality === "Premium") qualityMultiplier = 1.3;
      if (quality === "Luxury") qualityMultiplier = 1.7;

      const estimated = area * baseRate * qualityMultiplier;
      setDemoCost(Math.round(estimated));
      setCalculating(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-slate-200">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-24 pb-20 overflow-hidden border-b border-dark-border">
        {/* Background glow orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-12 left-10 w-[300px] h-[300px] bg-primary-dark/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          {/* AI Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Generation Feasibility Intelligence</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white mb-6 max-w-4xl"
          >
            Luxury Design Meets <br />
            <span className="text-gold-gradient">AI Construction Costing</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-lg max-w-2xl mb-10 leading-relaxed font-light"
          >
            BuildWise AI utilizes deep analytical models to deliver elite construction feasibility reports, itemized material forecasts, and risk predictions in seconds. Calibrated for top-tier developers and real-estate funds.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-lg bg-gold-gradient hover:bg-gold-gradient-hover text-black font-bold uppercase tracking-wider text-xs shadow-xl shadow-primary/20 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <span>Get Luxury Estimation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#mini-estimator"
              className="px-8 py-4 rounded-lg border border-dark-border bg-dark-card/50 hover:bg-dark-card text-slate-300 font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center hover:-translate-y-0.5"
            >
              Watch Micro-Engine
            </a>
          </motion.div>
        </div>

        {/* Construction Skyline vector line art */}
        <div className="w-full mt-8 md:mt-16">
          <Skyline />
        </div>
      </section>

      {/* Stats row with animated counters */}
      <section className="bg-dark-card/40 border-b border-dark-border py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-serif text-primary font-bold mb-1">
                <Counter value={14250} suffix="+" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Estimates Generated</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif text-primary font-bold mb-1">
                <Counter value={48} prefix="$" suffix="B+" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Project Value Scoped</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif text-primary font-bold mb-1">
                <Counter value={99} suffix=".4%" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">AI Estimator Accuracy</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-serif text-primary font-bold mb-1">
                <Counter value={14} suffix=".8%" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Average Savings Identified</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Estimator Live Showcase Preview */}
      <section id="mini-estimator" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-wider">
              <span>Interactive Simulator</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              Calibrate the AI Engine <br />
              <span className="text-gold-gradient">In Real-Time</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              Experience the core calculation mechanism. Adjust variables below to trigger a simulated material calibration, showcasing structural pricing estimates dynamically scaled by material grades.
            </p>
            <div className="h-0.5 w-16 bg-primary" />
            
            <div className="space-y-4 pt-2 text-xs text-slate-400 font-light">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                <span>Geographic Labor Cost scaling included.</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                <span>Structural components calibrated to 2026 Indices.</span>
              </div>
            </div>
          </div>

          {/* Luxury Form Interactive Card */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-dark-border pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  <span className="text-xs uppercase font-bold tracking-widest text-slate-300">Live Simulator Panel</span>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Form Input fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Building Type</label>
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full bg-dark-bg/60 border border-dark-border rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-primary transition-colors cursor-pointer"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Villa">Villa (Luxury House)</option>
                    <option value="Apartment">Apartment Complex</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Project Area (sq ft)</label>
                  <input 
                    type="number"
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    min={500}
                    max={1000000}
                    className="w-full bg-dark-bg/60 border border-dark-border rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Material Quality</label>
                  <div className="flex rounded-lg overflow-hidden border border-dark-border bg-dark-bg/40 p-0.5">
                    {["Standard", "Premium", "Luxury"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setQuality(item)}
                        className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded transition-all ${
                          quality === item 
                            ? "bg-gold-gradient text-black font-extrabold shadow-sm" 
                            : "text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Slider representation for Area */}
              <div className="mb-8">
                <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
                  <span>500 sq ft</span>
                  <span className="text-primary font-bold">{(area || 0).toLocaleString()} sq ft</span>
                  <span>100,000 sq ft</span>
                </div>
                <input 
                  type="range"
                  min={500}
                  max={100000}
                  step={500}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full h-1 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              {/* Estimate CTA */}
              <button
                type="button"
                onClick={handleDemoCalculate}
                disabled={calculating}
                className="w-full py-4 bg-transparent border border-primary text-primary hover:bg-primary/5 disabled:opacity-50 font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2"
              >
                {calculating ? (
                  <>
                    <div className="w-3.5 h-3.5 border border-primary border-t-transparent rounded-full animate-spin" />
                    <span>Calibrating Volumetrics...</span>
                  </>
                ) : (
                  <>
                    <Cpu className="w-4 h-4" />
                    <span>Execute Simulated Estimate</span>
                  </>
                )}
              </button>

              {/* Output Result panel */}
              <AnimatePresence mode="wait">
                {demoCost !== null && !calculating && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="mt-6 p-5 rounded-xl bg-primary/5 border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Estimated Project Budget</div>
                      <div className="text-2xl md:text-3xl font-serif text-primary font-bold mt-1">
                        ${demoCost.toLocaleString()} - ${(Math.round(demoCost * 1.15)).toLocaleString()}
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 font-light">Calculated via baseline metric indexes, +15% complexity overhead.</p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="w-full md:w-auto px-5 py-3 rounded-lg bg-gold-gradient text-black font-extrabold text-[10px] uppercase tracking-wider transition-all hover:scale-105 shadow-md flex items-center justify-center gap-1 shrink-0"
                    >
                      <span>Unlock Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Features Grid */}
      <section id="features" className="py-24 border-t border-b border-dark-border bg-dark-card/20 relative">
        <div className="absolute inset-0 bg-grid-lines pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Core Architecture</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mt-2 mb-4 tracking-tight">
              Elite Engineering Analytics
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              BuildWise AI deploys neural estimator logic to scope construction budgets, map risk indicators, and output luxury-grade developer reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature Card 1 */}
            <div className="glass-panel rounded-2xl p-6 gold-border-glow flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <Cpu className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-serif">Precision Engine</h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed">
                  Calibrated to index steel, concrete, bricks, and finishing costs automatically based on geographic pricing ratios.
                </p>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-slate-600 font-bold mt-8 block">Feasibility Scoped</span>
            </div>

            {/* Feature Card 2 */}
            <div className="glass-panel rounded-2xl p-6 gold-border-glow flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <FileSpreadsheet className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-serif">Report Center</h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed">
                  Export dynamic CSV data structures, share interactive links, or trigger professional print PDF spreadsheets.
                </p>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-slate-600 font-bold mt-8 block">Client Ready</span>
            </div>

            {/* Feature Card 3 */}
            <div className="glass-panel rounded-2xl p-6 gold-border-glow flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-serif">Risk Predictor</h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed">
                  Detect project bottlenecks and inflation risk indicators. Analyze geographic indices for cost-saving suggestions.
                </p>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-slate-600 font-bold mt-8 block">Enterprise Grade</span>
            </div>

            {/* Feature Card 4 */}
            <div className="glass-panel rounded-2xl p-6 gold-border-glow flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 font-serif">Sustainability Matrix</h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed">
                  Scopes green structural options, carbon offset estimates, and rates overall sustainability scoring.
                </p>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-slate-600 font-bold mt-8 block">ESG Calibrated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies / Testimonials Section */}
      <section id="testimonials" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Strategic Endorsements</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mt-2 mb-4 tracking-tight">
            Trusted by Modern Developers
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            Read comments from enterprise real-estate coordinators and high-end architects using BuildWise AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel rounded-2xl p-6 md:p-8 relative">
            <Quote className="w-8 h-8 text-primary/15 absolute top-6 right-6" />
            <div className="flex gap-1 text-primary mb-4 text-xs">★★★★★</div>
            <p className="text-slate-300 text-xs font-light leading-relaxed mb-6 italic">
              "BuildWise AI shortened our luxury residential project feasibility reviews from ten business days to less than a minute. The itemized brick and concrete breakdowns matched our contractor bills within a 2.5% deviation."
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-bold text-white text-xs">Marcus Sterling</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wide mt-0.5">Sterling & Stone Developments</div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 md:p-8 relative border border-primary/20">
            <Quote className="w-8 h-8 text-primary/15 absolute top-6 right-6" />
            <div className="flex gap-1 text-primary mb-4 text-xs">★★★★★</div>
            <p className="text-slate-300 text-xs font-light leading-relaxed mb-6 italic">
              "We utilize BuildWise to generate budget cost breakdowns for bid proposals. The Recharts analytics and immediate CSV output make investor briefings clean, luxurious, and highly structured."
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-bold text-white text-xs">Evelyn Vance</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wide mt-0.5">Vance Architectural Studio</div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 md:p-8 relative">
            <Quote className="w-8 h-8 text-primary/15 absolute top-6 right-6" />
            <div className="flex gap-1 text-primary mb-4 text-xs">★★★★★</div>
            <p className="text-slate-300 text-xs font-light leading-relaxed mb-6 italic">
              "The ability to toggle material quality models and complexity parameters dynamically has revolutionized our industrial cost assessments. It's a premium SaaS interface worth every dollar."
            </p>
            <div className="border-t border-dark-border pt-4">
              <div className="font-bold text-white text-xs">Kenji Sato</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wide mt-0.5">Sato Global Logistics & Real Estate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 border-t border-dark-border relative overflow-hidden bg-gradient-to-b from-dark-bg to-dark-card/30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Ready to Scope Your Next <br />
            <span className="text-gold-gradient">Enterprise Development?</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed font-light">
            Gain immediate access to our cost modeling tool. Input floor heights, material specifications, and labor structures for instant predictive analysis.
          </p>
          <div className="pt-4">
            <Link
              href="/dashboard"
              className="px-10 py-5 rounded-lg bg-gold-gradient hover:bg-gold-gradient-hover text-black font-extrabold uppercase tracking-wider text-xs shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-0.5"
            >
              <span>Unlock Cost Estimator Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
