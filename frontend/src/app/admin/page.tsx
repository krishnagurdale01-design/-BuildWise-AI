"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Settings, 
  Database, 
  Users, 
  Trash2, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  MapPin, 
  Layers,
  LogOut,
  RefreshCw,
  Sliders,
  CheckCircle,
  FileSpreadsheet,
  AlertTriangle
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from "recharts";

// Default pricing parameters
const DEFAULT_PRICING = {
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

export default function AdminPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);
  
  // Pricing configurations
  const [pricing, setPricing] = useState(DEFAULT_PRICING);
  
  // History logs
  const [estimates, setEstimates] = useState<any[]>([]);
  
  // Tab states
  const [activeSubTab, setActiveSubTab] = useState<"calibration" | "database" | "users">("calibration");
  const [toast, setToast] = useState<string | null>(null);

  // Authenticate and load data
  useEffect(() => {
    setMounted(true);
    const session = localStorage.getItem("buildwise_user");
    if (!session) {
      router.push("/login");
      return;
    }

    try {
      const user = JSON.parse(session);
      if (user.role !== "admin") {
        router.push("/dashboard");
        return;
      }
      setIsAdmin(true);
      setAdminUser(user);
      
      // Load pricing parameters
      const savedPricing = localStorage.getItem("buildwise_pricing_config");
      if (savedPricing) {
        setPricing(JSON.parse(savedPricing));
      } else {
        localStorage.setItem("buildwise_pricing_config", JSON.stringify(DEFAULT_PRICING));
      }
      
      // Load estimates history
      const savedEstimates = localStorage.getItem("buildwise_estimates_history");
      if (savedEstimates) {
        setEstimates(JSON.parse(savedEstimates));
      } else {
        // Seed mock data for beautiful initially visual graphs if empty
        const mockEstimates = [
          { id: "BW-982731", form: { area: 4500, buildingType: "Villa", location: "Dubai", materialQuality: "Luxury", floors: 2 }, results: { totalMin: 2200000, totalMax: 2600000, feasibility: 85, sustainability: 90, timestamp: "June 12, 2026" } },
          { id: "BW-382910", form: { area: 15000, buildingType: "Commercial", location: "Singapore", materialQuality: "Premium", floors: 6 }, results: { totalMin: 5500000, totalMax: 6500000, feasibility: 76, sustainability: 82, timestamp: "June 14, 2026" } },
          { id: "BW-482012", form: { area: 2800, buildingType: "Residential", location: "London", materialQuality: "Standard", floors: 1 }, results: { totalMin: 650000, totalMax: 780000, feasibility: 92, sustainability: 70, timestamp: "June 15, 2026" } },
          { id: "BW-102938", form: { area: 35000, buildingType: "Industrial", location: "Mumbai", materialQuality: "Economy", floors: 2 }, results: { totalMin: 3200000, totalMax: 3800000, feasibility: 80, sustainability: 55, timestamp: "June 16, 2026" } }
        ];
        localStorage.setItem("buildwise_estimates_history", JSON.stringify(mockEstimates));
        setEstimates(mockEstimates);
      }
    } catch (e) {
      router.push("/login");
    }
  }, [router]);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSavePricing = () => {
    localStorage.setItem("buildwise_pricing_config", JSON.stringify(pricing));
    triggerToast("Pricing coefficients calibrated successfully.");
  };

  const handleResetPricing = () => {
    setPricing(DEFAULT_PRICING);
    localStorage.setItem("buildwise_pricing_config", JSON.stringify(DEFAULT_PRICING));
    triggerToast("Pricing constants reset to factory defaults.");
  };

  const handleDeleteEstimate = (id: string) => {
    const updated = estimates.filter(est => est.id !== id);
    setEstimates(updated);
    localStorage.setItem("buildwise_estimates_history", JSON.stringify(updated));
    triggerToast(`Record ${id} permanently removed.`);
  };

  const handleLogout = () => {
    localStorage.removeItem("buildwise_user");
    window.dispatchEvent(new Event("storage"));
    router.push("/login");
  };

  // KPI calculations
  const totalEstimatesCount = estimates.length;
  
  const avgCost = totalEstimatesCount > 0 
    ? Math.round(estimates.reduce((acc, curr) => acc + (curr.results.totalMin + curr.results.totalMax) / 2, 0) / totalEstimatesCount)
    : 0;

  const popularType = totalEstimatesCount > 0
    ? Object.entries(
        estimates.reduce((acc: any, curr) => {
          acc[curr.form.buildingType] = (acc[curr.form.buildingType] || 0) + 1;
          return acc;
        }, {})
      ).sort((a: any, b: any) => b[1] - a[1])[0][0]
    : "None";

  const popularLocation = totalEstimatesCount > 0
    ? Object.entries(
        estimates.reduce((acc: any, curr) => {
          acc[curr.form.location] = (acc[curr.form.location] || 0) + 1;
          return acc;
        }, {})
      ).sort((a: any, b: any) => b[1] - a[1])[0][0]
    : "None";

  // Recharts Chart formats
  const getBuildingTypeChartData = (): { name: string; value: number }[] => {
    const data = estimates.reduce((acc: Record<string, number>, curr) => {
      const type = curr.form.buildingType;
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(data).map(([name, value]) => ({ name, value: Number(value) }));
  };

  const getLocationChartData = () => {
    const data = estimates.reduce((acc: any, curr) => {
      const loc = curr.form.location;
      const midCost = (curr.results.totalMin + curr.results.totalMax) / 2;
      if (!acc[loc]) {
        acc[loc] = { count: 0, sum: 0 };
      }
      acc[loc].count += 1;
      acc[loc].sum += midCost;
      return acc;
    }, {});

    return Object.entries(data).map(([name, val]: any) => ({
      name,
      "Average Cost ($)": Math.round(val.sum / val.count)
    }));
  };

  const COLORS = ["#d4af37", "#f3e5ab", "#aa7c11", "#64748b", "#3b82f6", "#10b981"];

  if (!mounted || !isAdmin) {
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
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 right-6 z-50 px-5 py-3 rounded-lg border border-primary/30 bg-dark-card/95 text-primary text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle className="w-4 h-4 text-primary" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto space-y-8 mt-2">
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-dark-border pb-6 gap-4">
          <div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
              <Settings className="w-3 h-3" />
              <span>Admin Center</span>
            </div>
            <h1 className="text-2xl sm:text-3.5xl font-serif font-bold text-white tracking-wide">
              System Control & <span className="text-gold-gradient">Calibrations</span>
            </h1>
            <p className="text-slate-400 text-xs mt-1.5 font-light">
              Welcome back, {adminUser?.name || "Administrator"}. Auditing and configuring baseline budget formulas.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="self-start sm:self-center px-4 py-2 border border-red-500/20 hover:bg-red-500/5 text-red-400 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Terminate Session</span>
          </button>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-panel rounded-xl p-5 border border-primary/10">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider">Total Scopes</span>
              <FileSpreadsheet className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-serif font-bold text-white">{totalEstimatesCount}</div>
            <p className="text-[8px] text-slate-500 mt-1 uppercase tracking-wider">Generated by Partners</p>
          </div>

          <div className="glass-panel rounded-xl p-5 border border-primary/10">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider">Avg Budget Scoped</span>
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-serif font-bold text-white">${avgCost.toLocaleString()}</div>
            <p className="text-[8px] text-slate-500 mt-1 uppercase tracking-wider">Mean complexity rate</p>
          </div>

          <div className="glass-panel rounded-xl p-5 border border-primary/10">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider">Popular Asset</span>
              <Building2 className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-serif font-bold text-white">{popularType}</div>
            <p className="text-[8px] text-slate-500 mt-1 uppercase tracking-wider">Highest demand type</p>
          </div>

          <div className="glass-panel rounded-xl p-5 border border-primary/10">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider">Primary Location</span>
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-serif font-bold text-white">{popularLocation}</div>
            <p className="text-[8px] text-slate-500 mt-1 uppercase tracking-wider">Most searched index</p>
          </div>
        </div>

        {/* Dashboard Visualizations */}
        {totalEstimatesCount > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 glass-panel rounded-2xl p-6 border border-primary/10">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4 font-serif">Average Estimations by Location</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getLocationChartData()} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                    <XAxis dataKey="name" stroke="#525252" fontSize={10} tickLine={false} />
                    <YAxis stroke="#525252" fontSize={10} tickLine={false} />
                    <Tooltip cursor={{ fill: "rgba(212, 175, 55, 0.03)" }} contentStyle={{ backgroundColor: "#121212", border: "1px solid #1e1e1e", fontSize: 11 }} />
                    <Bar dataKey="Average Cost ($)" fill="#d4af37" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-4 glass-panel rounded-2xl p-6 border border-primary/10 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4 font-serif">Estimates by Asset Type</h3>
                <div className="h-48 w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getBuildingTypeChartData()}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {getBuildingTypeChartData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#121212", border: "1px solid #1e1e1e", fontSize: 11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center text-[10px] text-slate-400 border-t border-dark-border pt-4">
                {getBuildingTypeChartData().map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span>{entry.name} ({entry.value})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-2xl p-12 text-center border border-primary/10 max-w-xl mx-auto space-y-4">
            <AlertTriangle className="w-8 h-8 text-primary/40 mx-auto" />
            <h3 className="text-sm font-bold uppercase text-slate-200">No Analytics Available</h3>
            <p className="text-xs text-slate-500 font-light leading-relaxed">
              No historical estimates have been scoped yet. Perform assessments in the Workspace for data tracking.
            </p>
          </div>
        )}

        {/* Workspace Administration controls */}
        <div className="glass-panel rounded-2xl border border-primary/10 overflow-hidden">
          {/* Sub Navigation */}
          <div className="flex border-b border-dark-border bg-dark-card/40">
            <button
              onClick={() => setActiveSubTab("calibration")}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
                activeSubTab === "calibration" 
                  ? "border-primary text-primary bg-primary/[0.02]" 
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Calibrator Workspace</span>
            </button>
            <button
              onClick={() => setActiveSubTab("database")}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
                activeSubTab === "database" 
                  ? "border-primary text-primary bg-primary/[0.02]" 
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Estimations Logs ({totalEstimatesCount})</span>
            </button>
            <button
              onClick={() => setActiveSubTab("users")}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
                activeSubTab === "users" 
                  ? "border-primary text-primary bg-primary/[0.02]" 
                  : "border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>User Base Management</span>
            </button>
          </div>

          <div className="p-6">
            {/* TAB 1: CALIBRATION */}
            {activeSubTab === "calibration" && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-dark-border pb-4">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200">Algorithmic Budgeting Calibrations</h4>
                    <p className="text-[10px] text-slate-500 font-light mt-0.5">Tweak baseline cost factors and indices. Changes persist in LocalStorage and immediately control dashboard estimations.</p>
                  </div>
                  <div className="flex gap-3 shrink-0">
                    <button
                      onClick={handleResetPricing}
                      className="px-4 py-2 border border-dark-border hover:bg-dark-card text-slate-400 hover:text-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleSavePricing}
                      className="px-4 py-2 bg-gold-gradient hover:bg-gold-gradient-hover text-black rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                    >
                      <span>Commit Changes</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Category 1: Base Rates */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 border-b border-dark-border/60 pb-2">
                      <Building2 className="w-4 h-4 text-primary" />
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Base Rates ($ per sq ft)</h5>
                    </div>
                    <div className="space-y-4">
                      {Object.keys(pricing.baseRates).map((key) => (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-medium text-slate-400">
                            <span>{key}</span>
                            <span className="text-primary font-bold">${pricing.baseRates[key as keyof typeof pricing.baseRates]} / sq ft</span>
                          </div>
                          <input
                            type="range"
                            min={50}
                            max={600}
                            step={10}
                            value={pricing.baseRates[key as keyof typeof pricing.baseRates]}
                            onChange={(e) => setPricing({
                              ...pricing,
                              baseRates: {
                                ...pricing.baseRates,
                                [key]: Number(e.target.value)
                              }
                            })}
                            className="w-full h-1 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category 2: Locations */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 border-b border-dark-border/60 pb-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Regional Multipliers</h5>
                    </div>
                    <div className="space-y-4">
                      {Object.keys(pricing.locationMultipliers).map((key) => (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-medium text-slate-400">
                            <span>{key}</span>
                            <span className="text-primary font-bold">{pricing.locationMultipliers[key as keyof typeof pricing.locationMultipliers].toFixed(2)}x</span>
                          </div>
                          <input
                            type="range"
                            min={0.5}
                            max={2.5}
                            step={0.05}
                            value={pricing.locationMultipliers[key as keyof typeof pricing.locationMultipliers]}
                            onChange={(e) => setPricing({
                              ...pricing,
                              locationMultipliers: {
                                ...pricing.locationMultipliers,
                                [key]: Number(e.target.value)
                              }
                            })}
                            className="w-full h-1 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category 3: Materials */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 border-b border-dark-border/60 pb-2">
                      <Layers className="w-4 h-4 text-primary" />
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Material Grade Factors</h5>
                    </div>
                    <div className="space-y-4">
                      {Object.keys(pricing.qualityMultipliers).map((key) => (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-medium text-slate-400">
                            <span>{key} Grade</span>
                            <span className="text-primary font-bold">{pricing.qualityMultipliers[key as keyof typeof pricing.qualityMultipliers].toFixed(2)}x</span>
                          </div>
                          <input
                            type="range"
                            min={0.5}
                            max={3.0}
                            step={0.05}
                            value={pricing.qualityMultipliers[key as keyof typeof pricing.qualityMultipliers]}
                            onChange={(e) => setPricing({
                              ...pricing,
                              qualityMultipliers: {
                                ...pricing.qualityMultipliers,
                                [key]: Number(e.target.value)
                              }
                            })}
                            className="w-full h-1 bg-dark-border rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: DATABASE */}
            {activeSubTab === "database" && (
              <div className="space-y-6">
                <div className="border-b border-dark-border pb-4 mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200">Historical Estimation Records</h4>
                  <p className="text-[10px] text-slate-500 font-light mt-0.5">Auditing developer search queries and saved project specifications.</p>
                </div>

                {estimates.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-dark-border text-[10px] font-bold uppercase tracking-widest text-slate-500">
                          <th className="py-3 px-4">Project ID</th>
                          <th className="py-3 px-4">Asset Specs</th>
                          <th className="py-3 px-4">Location Index</th>
                          <th className="py-3 px-4">Quality Grade</th>
                          <th className="py-3 px-4 text-right">Estimated Cost Range</th>
                          <th className="py-3 px-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {estimates.map((est) => (
                          <tr key={est.id} className="border-b border-dark-border hover:bg-dark-card/30 transition-colors">
                            <td className="py-4 px-4 font-mono font-bold text-primary">{est.id}</td>
                            <td className="py-4 px-4">
                              <div className="font-semibold text-slate-200">{est.form.buildingType}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5">{est.form.area.toLocaleString()} sq ft / {est.form.floors} floors</div>
                            </td>
                            <td className="py-4 px-4 font-medium text-slate-300">{est.form.location}</td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                                est.form.materialQuality === "Luxury" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                                est.form.materialQuality === "Premium" ? "bg-primary/10 text-primary border border-primary/20" :
                                est.form.materialQuality === "Standard" ? "bg-slate-500/10 text-slate-400 border border-slate-500/20" :
                                "bg-slate-700/10 text-slate-500 border border-slate-700/20"
                              }`}>
                                {est.form.materialQuality}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right font-serif font-bold text-slate-200">
                              ${est.results.totalMin.toLocaleString()} - ${est.results.totalMax.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <button
                                onClick={() => handleDeleteEstimate(est.id)}
                                className="p-2 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded transition-colors cursor-pointer"
                                title="Purge Record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-500 font-light">
                    No historical logs currently loaded in database.
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: USERS */}
            {activeSubTab === "users" && (
              <div className="space-y-6">
                <div className="border-b border-dark-border pb-4 mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200">Authorized Accounts</h4>
                  <p className="text-[10px] text-slate-500 font-light mt-0.5">Managing active developer partner tokens and access credentials.</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-dark-border text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <th className="py-3 px-4">Partner Name</th>
                        <th className="py-3 px-4">Email Address</th>
                        <th className="py-3 px-4">Authorization Role</th>
                        <th className="py-3 px-4">System Status</th>
                        <th className="py-3 px-4 text-right">Registered</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: "Executive Administrator", email: "admin@buildwise.com", role: "admin", status: "Active System", date: "May 20, 2026" },
                        { name: "Developer Partner", email: "user@buildwise.com", role: "partner", status: "Active System", date: "June 01, 2026" },
                        { name: "Sotheby Real Estate", email: "sotheby@buildwise.com", role: "partner", status: "Inactive", date: "June 10, 2026" },
                        { name: "Vance Architecture", email: "vance@buildwise.com", role: "partner", status: "Active System", date: "June 14, 2026" }
                      ].map((usr, i) => (
                        <tr key={usr.email} className="border-b border-dark-border hover:bg-dark-card/30 transition-colors">
                          <td className="py-4 px-4 font-semibold text-slate-200">{usr.name}</td>
                          <td className="py-4 px-4 font-mono text-slate-400">{usr.email}</td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                              usr.role === "admin" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-primary/10 text-primary border border-primary/20"
                            }`}>
                              {usr.role}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${usr.status === "Active System" ? "bg-emerald-500 animate-pulse" : "bg-slate-600"}`} />
                              <span className="font-medium text-slate-300">{usr.status}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right text-slate-500 font-light">{usr.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
