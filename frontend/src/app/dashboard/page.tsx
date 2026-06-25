"use client";

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Layers, 
  MapPin, 
  Activity, 
  Hammer, 
  Calendar, 
  Cpu, 
  TrendingDown, 
  Sparkles, 
  AlertTriangle, 
  Printer, 
  Copy, 
  Download, 
  Share2, 
  CheckCircle,
  ShieldCheck,
  Zap,
  Leaf,
  RefreshCw,
  Clock,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend
} from "recharts";

// Form Interface
interface EstimationForm {
  area: number;
  buildingType: string;
  floors: number;
  materialQuality: string;
  location: string;
  complexity: number;
  laborPreference: string;
  timeline: string;
}

// AI Status Logging for typing effect
const AI_STATUS_LOGS = [
  "Initializing feasibility engine...",
  "Calibrating concrete volumetric indices...",
  "Auditing steel reinforced rebar load constraints...",
  "Running spatial layout cost projection for selected floors...",
  "Injecting regional raw materials inflation index...",
  "Calibrating local labor premium variables...",
  "Evaluating project complexity risk scores...",
  "Generating ESG sustainability ratios and carbon forecasts...",
  "Polishing final report spreadsheets..."
];

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<EstimationForm>({
    area: 3200,
    buildingType: "Villa",
    floors: 2,
    materialQuality: "Premium",
    location: "Dubai",
    complexity: 65,
    laborPreference: "Skilled Union Builders",
    timeline: "Normal"
  });

  const [isCalculating, setIsCalculating] = useState(false);
  const [activeLogIndex, setActiveLogIndex] = useState(0);
  const [results, setResults] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"breakdown" | "charts" | "insights" | "report">("breakdown");
  const [showToast, setShowToast] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto typing state sequence
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCalculating) {
      interval = setInterval(() => {
        setActiveLogIndex((prev) => {
          if (prev >= AI_STATUS_LOGS.length - 1) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isCalculating]);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 3000);
  };

  const calculateEstimate = () => {
    setIsCalculating(true);
    setActiveLogIndex(0);
    setResults(null);

    // Realistic math simulator
    setTimeout(() => {
      // Load custom pricing configurations if available from admin
      let pricing = {
        baseRates: {
          Residential: 180,
          Commercial: 240,
          Industrial: 140,
          Villa: 280,
          Apartment: 210
        },
        locationMultipliers: {
          "New York": 1.45,
          "London": 1.38,
          "Dubai": 1.15,
          "Singapore": 1.32,
          "Mumbai": 0.78,
          "Tokyo": 1.40
        },
        qualityMultipliers: {
          Economy: 0.82,
          Standard: 1.0,
          Premium: 1.35,
          Luxury: 1.85
        }
      };
      
      const savedPricing = localStorage.getItem("buildwise_pricing_config");
      if (savedPricing) {
        try {
          pricing = JSON.parse(savedPricing);
        } catch (e) {}
      }

      let baseCostPerSqFt = pricing.baseRates[form.buildingType as keyof typeof pricing.baseRates] || 180;

      const finalFloors = Math.max(1, form.floors || 1);
      const finalArea = Math.max(100, form.area || 1000);

      // Floors overhead
      const floorsMultiplier = 1 + (finalFloors - 1) * 0.08;

      // Material Multiplier
      let materialMultiplier = pricing.qualityMultipliers[form.materialQuality as keyof typeof pricing.qualityMultipliers] || 1.0;

      // Location Multiplier
      let locationMultiplier = pricing.locationMultipliers[form.location as keyof typeof pricing.locationMultipliers] || 1.0;

      // Complexity Multiplier
      const complexityMultiplier = 1 + (form.complexity - 50) * 0.004;

      // Labor preference index
      let laborMultiplier = 1.0;
      if (form.laborPreference === "Elite Master Craftsmen") laborMultiplier = 1.45;
      if (form.laborPreference === "Standard Local Contractors") laborMultiplier = 0.90;

      // Timeline constraint
      let timelineMultiplier = 1.0;
      if (form.timeline === "Urgent") timelineMultiplier = 1.12;
      if (form.timeline === "Express") timelineMultiplier = 1.25;

      // Baseline Calculation
      const rawTotal = finalArea * baseCostPerSqFt * floorsMultiplier * materialMultiplier * locationMultiplier * complexityMultiplier * laborMultiplier * timelineMultiplier;

      // Raw cost variables weights
      const breakdownRatios = {
        cement: 0.14,
        steel: 0.15,
        bricks: 0.08,
        sand: 0.05,
        labour: 0.26,
        finishing: 0.16,
        electrical: 0.07,
        plumbing: 0.05,
        miscellaneous: 0.04
      };

      const breakdownValues = Object.entries(breakdownRatios).reduce((acc: any, [key, ratio]) => {
        acc[key] = Math.round(rawTotal * ratio);
        return acc;
      }, {});

      // Project duration calculations in months
      let durationMonths = Math.ceil((finalArea / 1500) * (1 + (finalFloors - 1) * 0.25));
      if (form.timeline === "Urgent") durationMonths = Math.max(3, Math.round(durationMonths * 0.8));
      if (form.timeline === "Express") durationMonths = Math.max(2, Math.round(durationMonths * 0.65));

      // Sustainability Score (based on material and complexity)
      let sustainabilityScore = 75;
      if (form.materialQuality === "Luxury") sustainabilityScore += 10; // Luxury green features
      if (form.materialQuality === "Economy") sustainabilityScore -= 15; // Cheap material emission
      sustainabilityScore -= Math.round((form.complexity - 50) / 5);
      sustainabilityScore = Math.max(30, Math.min(98, sustainabilityScore));

      // Feasibility Score
      let feasibilityScore = 92 - Math.round(form.complexity / 3.5);
      if (form.timeline === "Express") feasibilityScore -= 15;
      feasibilityScore = Math.max(40, Math.min(99, feasibilityScore));

      const totalMin = Math.round(rawTotal * 0.95);
      const totalMax = Math.round(rawTotal * 1.15);
      const timestamp = new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
      const id = "BW-" + Math.floor(100000 + Math.random() * 900000);

      // Output Structuring
      const outputResults = {
        totalMin,
        totalMax,
        breakdown: breakdownValues,
        duration: durationMonths,
        sustainability: sustainabilityScore,
        feasibility: feasibilityScore,
        timestamp,
        id
      };

      setResults(outputResults);

      // Save to localStorage history for Admin Dashboard
      const savedHistory = localStorage.getItem("buildwise_estimates_history");
      let historyList = [];
      if (savedHistory) {
        try {
          historyList = JSON.parse(savedHistory);
        } catch (e) {}
      }
      historyList.unshift({
        id,
        form: { ...form },
        results: { ...outputResults }
      });
      localStorage.setItem("buildwise_estimates_history", JSON.stringify(historyList));

      setIsCalculating(false);
      setActiveTab("breakdown");
    }, 4500);
  };

  const handleExportData = () => {
    if (!results) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ project: form, estimates: results }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `BuildWise_Estimate_${results.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    triggerToast("Data Exported as JSON File.");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    triggerToast("Workspace link copied to clipboard.");
  };

  const handlePrint = () => {
    window.print();
  };

  // Convert breakdown to Recharts Pie Chart Formats
  const getPieChartData = () => {
    if (!results) return [];
    return [
      { name: "Cement", value: results.breakdown.cement, color: "#9a3412" }, // Rust / dark orange
      { name: "Steel", value: results.breakdown.steel, color: "#64748b" }, // Slate
      { name: "Bricks", value: results.breakdown.bricks, color: "#aa7c11" }, // Bronze Gold
      { name: "Sand", value: results.breakdown.sand, color: "#eab308" }, // Amber
      { name: "Labour", value: results.breakdown.labour, color: "#d4af37" }, // Gold
      { name: "Finishing", value: results.breakdown.finishing, color: "#f3e5ab" }, // Champagne
      { name: "Electrical", value: results.breakdown.electrical, color: "#3b82f6" }, // Blue
      { name: "Plumbing", value: results.breakdown.plumbing, color: "#10b981" }, // Emerald
      { name: "Misc", value: results.breakdown.miscellaneous, color: "#a855f7" } // Purple
    ];
  };

  // Convert breakdown to Recharts Bar Chart Formats
  const getBarChartData = () => {
    if (!results) return [];
    return [
      { name: "Materials", Cost: results.breakdown.cement + results.breakdown.steel + results.breakdown.bricks + results.breakdown.sand + results.breakdown.finishing + results.breakdown.electrical + results.breakdown.plumbing },
      { name: "Labour", Cost: results.breakdown.labour },
      { name: "Management / Overhead", Cost: results.breakdown.miscellaneous }
    ];
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-dark-bg text-slate-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-slate-100 p-4 sm:p-6 lg:p-8 relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 right-6 z-50 px-5 py-3 rounded-lg border border-primary/30 bg-dark-card/95 text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle className="w-4 h-4 text-primary" />
            <span>{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mt-2 items-start">
        
        {/* Left Column: Form Wizards (Parameters) */}
        <section className="no-print lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-2xl p-6 relative overflow-hidden border border-primary/10">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gold-gradient" />
            
            <div className="flex items-center justify-between border-b border-dark-border pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h1 className="text-sm font-bold uppercase tracking-widest font-serif text-slate-200">
                  Feasibility Settings
                </h1>
              </div>
              <button 
                onClick={() => setForm({
                  area: 3200,
                  buildingType: "Villa",
                  floors: 2,
                  materialQuality: "Premium",
                  location: "Dubai",
                  complexity: 65,
                  laborPreference: "Skilled Union Builders",
                  timeline: "Normal"
                })}
                className="p-1 rounded hover:bg-dark-border text-slate-500 hover:text-slate-300 transition-colors"
                title="Reset Parameters"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {/* Input elements */}
            <div className="space-y-5 text-xs">
              {/* Row 1: Building Type & Floors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">Building Type</label>
                  <div className="relative">
                    <select
                      value={form.buildingType}
                      onChange={(e) => setForm({...form, buildingType: e.target.value})}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-slate-300 font-medium focus:outline-none focus:border-primary cursor-pointer appearance-none"
                    >
                      {["Residential", "Commercial", "Industrial", "Villa", "Apartment"].map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <Building2 className="w-4 h-4 text-slate-600 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">Floors / Heights</label>
                  <div className="relative">
                    <input
                      type="number"
                      min={1}
                      max={80}
                      value={form.floors || ""}
                      onChange={(e) => setForm({...form, floors: Number(e.target.value)})}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-slate-300 font-medium focus:outline-none focus:border-primary"
                    />
                    <Layers className="w-4 h-4 text-slate-600 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Row 2: Location & Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">Location Index</label>
                  <div className="relative">
                    <select
                      value={form.location}
                      onChange={(e) => setForm({...form, location: e.target.value})}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-slate-300 font-medium focus:outline-none focus:border-primary cursor-pointer appearance-none"
                    >
                      {["New York", "London", "Dubai", "Singapore", "Mumbai", "Tokyo"].map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                    <MapPin className="w-4 h-4 text-slate-600 absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">Project Area (sq ft)</label>
                  <div className="relative">
                    <input
                      type="number"
                      min={100}
                      value={form.area || ""}
                      onChange={(e) => setForm({...form, area: Number(e.target.value)})}
                      className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-slate-300 font-medium focus:outline-none focus:border-primary"
                    />
                    <span className="text-[9px] font-bold uppercase tracking-wide text-slate-600 absolute right-3 top-4">sq ft</span>
                  </div>
                </div>
              </div>

              {/* Quality Selection (Row Grid) */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Material Specification</label>
                <div className="grid grid-cols-4 gap-2">
                  {["Economy", "Standard", "Premium", "Luxury"].map((quality) => (
                    <button
                      key={quality}
                      type="button"
                      onClick={() => setForm({...form, materialQuality: quality})}
                      className={`py-2.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                        form.materialQuality === quality 
                          ? "bg-gold-gradient text-black font-extrabold border-transparent shadow-md"
                          : "bg-dark-bg/60 border-dark-border text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {quality}
                    </button>
                  ))}
                </div>
              </div>

              {/* Complexity Slider */}
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                  <span>Project Complexity</span>
                  <span className="text-primary">{form.complexity}%</span>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={form.complexity}
                    onChange={(e) => setForm({...form, complexity: Number(e.target.value)})}
                    className="flex-1 h-1 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <Activity className="w-4 h-4 text-slate-600 shrink-0" />
                </div>
              </div>

              {/* Labor preference */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">Labor Cost preference</label>
                <div className="relative">
                  <select
                    value={form.laborPreference}
                    onChange={(e) => setForm({...form, laborPreference: e.target.value})}
                    className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-slate-300 font-medium focus:outline-none focus:border-primary cursor-pointer appearance-none"
                  >
                    {["Standard Local Contractors", "Skilled Union Builders", "Elite Master Craftsmen"].map(lab => (
                      <option key={lab} value={lab}>{lab}</option>
                    ))}
                  </select>
                  <Hammer className="w-4 h-4 text-slate-600 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Timeline constraints */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Timeline Schedule</label>
                <div className="flex rounded-lg border border-dark-border bg-dark-bg p-0.5">
                  {["Normal", "Urgent", "Express"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({...form, timeline: t})}
                      className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded transition-all duration-300 ${
                        form.timeline === t 
                          ? "bg-gold-gradient text-black font-extrabold shadow-sm"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate Button */}
              <button
                type="button"
                onClick={calculateEstimate}
                disabled={isCalculating}
                className="w-full py-4.5 bg-gold-gradient hover:bg-gold-gradient-hover text-black font-bold uppercase tracking-widest text-xs rounded-xl shadow-xl shadow-primary/10 transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2 mt-4"
              >
                {isCalculating ? (
                  <>
                    <div className="w-4 h-4 border border-black border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing Parameters...</span>
                  </>
                ) : (
                  <>
                    <Cpu className="w-4 h-4" />
                    <span>Run AI Estimation Model</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Right Column: AI Engine Results Work Area */}
        <section className="lg:col-span-7 flex flex-col h-full min-h-[580px]">
          
          {/* EMPTY STATE */}
          {!results && !isCalculating && (
            <div className="no-print flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-dark-border bg-dark-card/25 rounded-2xl min-h-[580px]">
              <div className="w-16 h-16 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center mb-6">
                <Cpu className="w-8 h-8 text-primary/60" />
              </div>
              <h2 className="text-xl font-serif text-white font-bold mb-2">BuildWise AI Workspace</h2>
              <p className="text-slate-500 text-xs max-w-sm leading-relaxed mb-6 font-light">
                Configure your project parameters inside the feasibility wizard on the left, then trigger the AI engine calculation model to construct an itemized quotation ledger.
              </p>
              <div className="h-[1px] w-12 bg-primary/30" />
            </div>
          )}

          {/* SKELETON CALCULATING STATE */}
          {isCalculating && (
            <div className="no-print flex-1 flex flex-col items-center justify-center p-8 border border-dark-border bg-dark-card/45 rounded-2xl min-h-[580px] space-y-6">
              <div className="relative">
                {/* Glowing spinner */}
                <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
                <div className="absolute inset-0 bg-primary/5 rounded-full blur-xl animate-pulse" />
              </div>
              
              <div className="text-center space-y-3">
                <h3 className="text-base font-bold text-white font-serif tracking-wide">AI Estimator Compiling...</h3>
                <div className="h-6 overflow-hidden max-w-xs mx-auto">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeLogIndex}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      className="text-primary text-[10px] uppercase font-bold tracking-widest"
                    >
                      {AI_STATUS_LOGS[activeLogIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Progress bars skeleton */}
              <div className="w-full max-w-sm space-y-3 pt-6 border-t border-dark-border">
                <div className="h-2 w-full bg-dark-border rounded overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 4.2 }}
                    className="h-full bg-gold-gradient"
                  />
                </div>
                <div className="flex justify-between text-[8px] uppercase tracking-widest text-slate-600 font-bold">
                  <span>Geotech analysis</span>
                  <span>99.4% Scoping Ratio</span>
                </div>
              </div>
            </div>
          )}

          {/* CORE ESTIMATE OUTPUT (RESULTS IS READY) */}
          {results && !isCalculating && (
            <div className="print-container flex-1 flex flex-col space-y-6">
              
              {/* Output Cost overview card */}
              <div className="glass-panel rounded-2xl p-6 relative overflow-hidden border border-primary/20 print-card">
                <div className="absolute top-0 right-0 w-36 h-36 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-dark-border/60 pb-4 mb-4 gap-2">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider print-text-muted">AI generated cost scoping</div>
                    <h2 className="text-xs font-bold text-white uppercase tracking-wider font-serif mt-0.5 print-text-dark">
                      Feasibility Estimate: <span className="text-primary font-mono font-bold">{results.id}</span>
                    </h2>
                  </div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold print-text-muted">
                    Generated on {results.timestamp}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-7">
                    <div className="text-[9px] uppercase font-bold text-slate-500 tracking-wider print-text-muted">Total Budget Forecast</div>
                    <div className="text-3xl sm:text-4xl font-serif text-primary font-bold tracking-tight mt-1">
                      ${results.totalMin.toLocaleString()} - ${results.totalMax.toLocaleString()}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 font-light print-text-muted leading-relaxed">
                      Calibrated based on a {form.area.toLocaleString()} sq ft {form.buildingType.toLowerCase()} located in {form.location}. Adjusted for {form.materialQuality.toLowerCase()} material configuration.
                    </p>
                  </div>

                  <div className="sm:col-span-5 grid grid-cols-2 gap-4 border-t sm:border-t-0 sm:border-l border-dark-border/60 pt-4 sm:pt-0 sm:pl-6 print-text-dark">
                    <div className="space-y-1">
                      <div className="text-[8px] uppercase font-bold text-slate-500 tracking-widest print-text-muted">Duration</div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-xs font-bold text-white font-serif print-text-dark">{results.duration} Months</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[8px] uppercase font-bold text-slate-500 tracking-widest print-text-muted">ESG score</div>
                      <div className="flex items-center gap-1.5">
                        <Leaf className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-xs font-bold text-emerald-400">{results.sustainability}/100</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[8px] uppercase font-bold text-slate-500 tracking-widest print-text-muted">Feasibility</div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-xs font-bold text-white print-text-dark">{results.feasibility}% Score</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[8px] uppercase font-bold text-slate-500 tracking-widest print-text-muted">Timeline constraints</div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-xs font-bold text-slate-400 print-text-dark">{form.timeline}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TABS SELECTOR */}
              <div className="no-print flex rounded-xl border border-dark-border bg-dark-card/50 p-1">
                {(["breakdown", "charts", "insights", "report"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 ${
                      activeTab === tab
                        ? "bg-gold-gradient text-black font-extrabold shadow-md"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* TAB CONTENT PANELS */}
              <div className="flex-1">
                
                {/* TAB 1: LEDGER BREAKDOWN */}
                {activeTab === "breakdown" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel rounded-2xl p-6 space-y-4 print-card"
                  >
                    <div className="flex justify-between items-center border-b border-dark-border/60 pb-3 mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest font-serif text-slate-300 print-text-dark">
                        Itemized Material & Labor Ledger
                      </h3>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest print-text-muted">Calculated baseline index</span>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      {/* Breakdown lists */}
                      {[
                        { name: "Cement & Aggregates", value: results.breakdown.cement, percent: "14%" },
                        { name: "Reinforced Steel Rebars", value: results.breakdown.steel, percent: "15%" },
                        { name: "Facing & Structural Bricks", value: results.breakdown.bricks, percent: "8%" },
                        { name: "Coarse & Fine Sand", value: results.breakdown.sand, percent: "5%" },
                        { name: "Craftsman & Site Labor", value: results.breakdown.labour, percent: "26%" },
                        { name: "Premium Interior Finishings", value: results.breakdown.finishing, percent: "16%" },
                        { name: "Electrical Systems & Cabling", value: results.breakdown.electrical, percent: "7%" },
                        { name: "Plumbing Fittings & Utilities", value: results.breakdown.plumbing, percent: "5%" },
                        { name: "Site Insurance & Misc Fees", value: results.breakdown.miscellaneous, percent: "4%" }
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex justify-between font-medium">
                            <span className="text-slate-400 print-text-muted">{item.name}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-slate-500 font-bold tracking-wide print-text-muted">{item.percent}</span>
                              <span className="font-bold text-white print-text-dark font-mono">${item.value.toLocaleString()}</span>
                            </div>
                          </div>
                          {/* Cost bar representation */}
                          <div className="h-1 w-full bg-dark-border rounded overflow-hidden">
                            <div 
                              className="h-full bg-gold-gradient" 
                              style={{ width: item.percent }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: INTERACTIVE CHARTS */}
                {activeTab === "charts" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    {/* Material ratios Pie Chart */}
                    <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-[360px]">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-serif mb-4">
                        Cost distribution ratios
                      </h4>
                      <div className="flex-1 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={getPieChartData()}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={90}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {getPieChartData().map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip 
                              formatter={(value) => [`$${Number(value).toLocaleString()}`, "Budget"]}
                              contentStyle={{ background: "#121212", border: "1px solid #1e1e1e", borderRadius: "8px" }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      
                      {/* Map legend */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[8px] uppercase tracking-wide text-slate-500 font-bold pt-2 justify-center">
                        {getPieChartData().slice(0, 5).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                            <span>{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Labor vs Material comparison Bar chart */}
                    <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-[360px]">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-serif mb-4">
                        Budget Class Allocations
                      </h4>
                      <div className="flex-1 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={getBarChartData()}>
                            <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#64748b", fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip 
                              formatter={(value) => [`$${Number(value).toLocaleString()}`, "Cost"]}
                              contentStyle={{ background: "#121212", border: "1px solid #1e1e1e", borderRadius: "8px" }}
                            />
                            <Bar dataKey="Cost" fill="#d4af37" radius={[6, 6, 0, 0]} maxBarSize={45}>
                              {getBarChartData().map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? "#aa7c11" : index === 1 ? "#d4af37" : "#f3e5ab"} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: AI INSIGHTS & RISKS */}
                {activeTab === "insights" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Risk Audit Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-amber-500">
                        <div className="flex items-center gap-2 text-amber-500 mb-2">
                          <AlertTriangle className="w-4 h-4" />
                          <h4 className="text-[10px] font-bold uppercase tracking-widest font-serif">Commodity Volatility</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                          Reinforced steel markets show a high supply latency factor. Suggest lock-in raw steel acquisitions {form.location === "Dubai" ? "in Jebel Ali Freezone" : "within 14 business days"} to hedge against an estimated 6% price spike.
                        </p>
                      </div>

                      <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-red-500">
                        <div className="flex items-center gap-2 text-red-500 mb-2">
                          <AlertTriangle className="w-4 h-4" />
                          <h4 className="text-[10px] font-bold uppercase tracking-widest font-serif">Labor Scarcity Factor</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                          The choice of <strong>{form.laborPreference}</strong> in <strong>{form.location}</strong> carries a high resource delay multiplier. Accelerated scheduling options could spike labor overhead by an additional 12% in peak seasonal quarters.
                        </p>
                      </div>

                      <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-emerald-500">
                        <div className="flex items-center gap-2 text-emerald-500 mb-2">
                          <Leaf className="w-4 h-4" />
                          <h4 className="text-[10px] font-bold uppercase tracking-widest font-serif">Sustainability Rebate</h4>
                        </div>
                        <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                          Your custom ESG score of <strong>{results.sustainability}/100</strong> qualifies this project layout for tax offsets and green building subsidies. Implementing low-carbon concrete mix decreases steel demands by 3%.
                        </p>
                      </div>
                    </div>

                    {/* Cost saving suggestions card */}
                    <div className="glass-panel rounded-2xl p-6">
                      <div className="flex items-center gap-2 text-primary mb-4 border-b border-dark-border pb-3">
                        <TrendingDown className="w-4 h-4" />
                        <h4 className="text-xs font-bold uppercase tracking-widest font-serif">AI Optimization Opportunities</h4>
                      </div>
                      <div className="space-y-4 text-xs">
                        <div className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                          <div>
                            <span className="font-bold text-white block mb-0.5">Local Aggregates Sourcing</span>
                            <p className="text-slate-400 font-light leading-relaxed">
                              Sourcing sand and gravel from regional supply terminals avoids bulk distribution logistics fees. Estimated savings: <strong className="text-primary font-mono">${Math.round(results.totalMin * 0.015).toLocaleString()}</strong>.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                          <div>
                            <span className="font-bold text-white block mb-0.5">Structural Grid Alignments</span>
                            <p className="text-slate-400 font-light leading-relaxed">
                              Reducing structural column spans from custom luxury layouts to standard grid dimensions shortens framing times. Estimated savings: <strong className="text-primary font-mono">${Math.round(results.totalMin * 0.038).toLocaleString()}</strong>.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
                          <div>
                            <span className="font-bold text-white block mb-0.5">Hybrid Electrical Routing</span>
                            <p className="text-slate-400 font-light leading-relaxed">
                              Combining standard low-voltage lines with centralized conduits shortens finishing installation phases by 12 days. Estimated labor savings: <strong className="text-primary font-mono">${Math.round(results.breakdown.electrical * 0.15).toLocaleString()}</strong>.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 4: REPORT CENTER */}
                {activeTab === "report" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-[360px]"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-dark-border pb-3 mb-6">
                        <div className="flex items-center gap-2">
                          <Printer className="w-4 h-4 text-primary" />
                          <h4 className="text-xs font-bold uppercase tracking-widest font-serif text-slate-300">
                            Enterprise Report Control
                          </h4>
                        </div>
                        <span className="text-[8px] uppercase tracking-widest text-slate-500 font-bold">Standard PDF / CSV</span>
                      </div>
                      
                      <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
                        BuildWise reports are structured for presentation to investors and development boards. Print to PDF layout has been CSS-calibrated for raw high-resolution sheets, automatically concealing navigation header panels.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={handlePrint}
                          className="p-4 rounded-xl border border-primary/20 hover:border-primary bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5"
                        >
                          <Printer className="w-4 h-4" />
                          <span>Download PDF / Print</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleExportData}
                          className="p-4 rounded-xl border border-dark-border hover:border-slate-500 bg-dark-bg/40 text-slate-300 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5"
                        >
                          <Download className="w-4 h-4" />
                          <span>Export JSON ledger</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-dark-border text-slate-500 text-[10px] font-semibold">
                      <div className="flex gap-4">
                        <button onClick={handleCopyLink} className="hover:text-slate-300 flex items-center gap-1 transition-colors">
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Workspace link</span>
                        </button>
                        <button onClick={() => triggerToast("Sharing link ready.")} className="hover:text-slate-300 flex items-center gap-1 transition-colors">
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Share estimate</span>
                        </button>
                      </div>
                      <span>ID: {results.id}</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* PRINT-ONLY INVOICE COMPONENT SHEET (Hidden on standard desktop styles, shown in @media print) */}
      <div className="hidden print-container absolute top-0 left-0 w-full p-8 text-black bg-white space-y-6">
        <div className="flex justify-between items-center border-b-2 border-black pb-4">
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-wide">BuildWise AI</h1>
            <p className="text-xs text-gray-500 font-medium">Smart Construction Cost Estimation Ledger</p>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold">FEASIBILITY REPORT</div>
            <div className="text-[10px] text-gray-500 mt-0.5">ID: {results?.id}</div>
            <div className="text-[10px] text-gray-500">Date: {results?.timestamp}</div>
          </div>
        </div>

        {/* Project info breakdown grid */}
        <div className="grid grid-cols-2 gap-4 text-xs border border-gray-300 p-4 bg-gray-50 rounded">
          <div>
            <div className="font-bold uppercase text-[9px] text-gray-500">Project specifications</div>
            <div className="mt-1"><strong>Building:</strong> {form.buildingType} ({form.floors} Floors)</div>
            <div><strong>Location:</strong> {form.location}</div>
            <div><strong>Labor Profile:</strong> {form.laborPreference}</div>
          </div>
          <div>
            <div className="font-bold uppercase text-[9px] text-gray-500">Volumetric Metrics</div>
            <div className="mt-1"><strong>Total Area:</strong> {form.area.toLocaleString()} sq ft</div>
            <div><strong>Schedule constraints:</strong> {form.timeline} ({results?.duration} Months Duration)</div>
            <div><strong>Complexity:</strong> {form.complexity}% Index</div>
          </div>
        </div>

        {/* Estimated budget output banner */}
        <div className="border border-black p-4 text-center bg-gray-100 rounded">
          <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Estimated construction cost range</div>
          <div className="text-3xl font-bold mt-1">
            ${results?.totalMin.toLocaleString()} - ${results?.totalMax.toLocaleString()}
          </div>
          <p className="text-[9px] text-gray-500 mt-1 leading-relaxed">
            Report values generated represent baseline construction cost allocations compiled via neural index pricing models.
          </p>
        </div>

        {/* Itemized ledger sheet */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase border-b border-gray-300 pb-1.5">Itemized cost allocations</h3>
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-gray-200 text-gray-600">
                <th className="py-2">Allocated Component</th>
                <th className="py-2 text-right">Ratio</th>
                <th className="py-2 text-right">Scope budget</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Cement & Aggregates", value: results?.breakdown.cement, percent: "14%" },
                { name: "Reinforced Steel Rebars", value: results?.breakdown.steel, percent: "15%" },
                { name: "Facing & Structural Bricks", value: results?.breakdown.bricks, percent: "8%" },
                { name: "Coarse & Fine Sand", value: results?.breakdown.sand, percent: "5%" },
                { name: "Site Labor Charges", value: results?.breakdown.labour, percent: "26%" },
                { name: "Interior Finishings", value: results?.breakdown.finishing, percent: "16%" },
                { name: "Electrical Cabling & Routing", value: results?.breakdown.electrical, percent: "7%" },
                { name: "Plumbing Fittings & Utilities", value: results?.breakdown.plumbing, percent: "5%" },
                { name: "Site Management & Miscellaneous", value: results?.breakdown.miscellaneous, percent: "4%" }
              ].map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-2 font-medium">{item.name}</td>
                  <td className="py-2 text-right text-gray-500">{item.percent}</td>
                  <td className="py-2 text-right font-bold">${item.value?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer sign off */}
        <div className="pt-12 text-center text-[10px] text-gray-400 border-t border-gray-200">
          <p>Report compiled by BuildWise AI cost scoping intelligence engines.</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} BuildWise AI. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
