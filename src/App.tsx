import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Globe, 
  Building2, 
  Factory, 
  Home, 
  GraduationCap, 
  MapPin, 
  Menu,
  X,
  ChevronRight,
  Activity,
  Zap,
  LayoutDashboard,
  BarChart as BarChartIcon,
  Info,
  CheckCircle2,
  ShoppingCart,
  TrendingUp,
  ShieldCheck,
  Award,
  Maximize2,
  Users,
  BookOpen,
  FileText
} from 'lucide-react';
import { 
  BarChart,
  Bar,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  LabelList
} from 'recharts';
import { CASE_STUDIES, CaseStudy } from './types';

export default function App() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'comparison' | 'framework'>('home');

  useEffect(() => {
    // Simulate loading for the "sciencey" feel
    const timer = setTimeout(() => setIsLoading(false), 1000);
    
    return () => {
      clearTimeout(timer);
    };
  }, [selectedCase, activeTab]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Education': return <GraduationCap className="w-5 h-5" />;
      case 'Commercial': return <Building2 className="w-5 h-5" />;
      case 'Residential': return <Home className="w-5 h-5" />;
      case 'Industrial': return <Factory className="w-5 h-5" />;
      case 'Energy': return <Zap className="w-5 h-5" />;
      case 'Technology': return <Activity className="w-5 h-5" />;
      case 'FMCG': return <ShoppingCart className="w-5 h-5" />;
      default: return <Globe className="w-5 h-5" />;
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0a192f] border border-emerald-500/30 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-xs font-mono text-emerald-500 mb-2 uppercase tracking-widest">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
              <p className="text-sm font-medium text-white">
                {entry.name}: <span className="text-slate-300">{entry.value.toLocaleString()}</span>
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#0a192f] text-slate-300 font-sans selection:bg-emerald-500/30">
      {/* Background Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#64ffda 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}>
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-[#0a192f]/80 backdrop-blur-md border-b border-emerald-500/20 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
            <Leaf className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
              Eco<span className="text-emerald-400">Board</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-500/60 font-mono">Carbon Emission Tracking Dashboard</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-mono">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 transition-colors ${activeTab === 'home' ? 'text-emerald-400' : 'hover:text-emerald-400'}`}
          >
            <Home className="w-4 h-4" /> HOME
          </button>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 transition-colors ${activeTab === 'dashboard' ? 'text-emerald-400' : 'hover:text-emerald-400'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> DASHBOARD
          </button>
          <button 
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center gap-2 transition-colors ${activeTab === 'comparison' ? 'text-emerald-400' : 'hover:text-emerald-400'}`}
          >
            <BarChartIcon className="w-4 h-4" /> STANDINGS
          </button>
          <button 
            onClick={() => setActiveTab('framework')}
            className={`flex items-center gap-2 transition-colors ${activeTab === 'framework' ? 'text-emerald-400' : 'hover:text-emerald-400'}`}
          >
            <Info className="w-4 h-4" /> FRAMEWORK
          </button>
        </div>

        <button 
          className="md:hidden p-2 text-emerald-400"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <div className="flex h-[calc(100vh-73px)] overflow-hidden">
        {/* Sidebar */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside 
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className="w-80 bg-[#112240] border-r border-emerald-500/10 overflow-y-auto custom-scrollbar z-40"
            >
              <div className="p-6">
                <h2 className="text-xs uppercase tracking-[0.3em] text-emerald-500/50 mb-6 font-mono">Organizations</h2>
                <div className="space-y-3">
                  {CASE_STUDIES.map((study) => (
                    <button
                      key={study.id}
                      onClick={() => {
                        setSelectedCase(study);
                        setActiveTab('dashboard');
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all border group ${
                        selectedCase.id === study.id && activeTab === 'dashboard'
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-white shadow-[0_0_20px_rgba(16,185,129,0.05)]' 
                        : 'bg-transparent border-transparent hover:bg-emerald-500/5 hover:border-emerald-500/20'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${selectedCase.id === study.id && activeTab === 'dashboard' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                          {getCategoryIcon(study.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{study.name}</p>
                          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {study.location}
                          </p>
                        </div>
                        <ChevronRight className={`w-4 h-4 mt-1 transition-transform ${selectedCase.id === study.id && activeTab === 'dashboard' ? 'translate-x-1 text-emerald-400' : 'text-slate-600 group-hover:translate-x-1'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto p-6 border-t border-emerald-500/10">
                <div className="bg-emerald-500/5 rounded-xl p-4 border border-emerald-500/10">
                  <div className="flex items-center gap-2 text-emerald-400 mb-2">
                    <Activity className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-wider">System Status</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
                    <span className="text-xs text-slate-400">Data Verified</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar relative">
          <AnimatePresence mode="wait">
            {activeTab === 'home' ? (
              <motion.div
                key="home"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-4xl mx-auto space-y-12 pb-20"
              >
                {/* Hero Section with College Logo */}
                <div className="text-center space-y-6 py-8">
                  <div className="flex justify-center mb-4">
                    <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-[0_0_50px_rgba(52,211,153,0.1)] group transition-all hover:scale-[1.02] max-w-2xl mx-auto border border-emerald-500/10">
                      <img 
                        src="https://i.pinimg.com/736x/28/59/ff/2859ffb6a79f7a1ed1408f125fa676e8.jpg" 
                        alt="Easwari Engineering College Logo" 
                        className="h-24 md:h-32 w-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <h2 className="text-5xl font-bold text-white tracking-tight">
                    Carbon Emission Tracking <span className="text-emerald-400">Dashboard</span>
                  </h2>
                  <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Analyzing corporate environmental impact through the lens of spatial efficiency and carbon productivity.
                  </p>
                  <div className="flex justify-center pt-4">
                    <button 
                      onClick={() => setActiveTab('comparison')}
                      className="px-8 py-4 bg-emerald-500 text-[#0a192f] font-bold rounded-xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] flex items-center gap-2 group"
                    >
                      View Comparisons <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Introduction & Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-[#112240] p-8 rounded-3xl border border-emerald-500/10 space-y-4">
                    <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Introduction</h3>
                    <p className="text-slate-400 leading-relaxed">
                      This project focuses on analyzing leading global companies and their carbon emissions profiles. 
                      Our purpose is to study corporate sustainability efforts and evaluate how effectively organizations 
                      balance their physical operational footprint with their environmental impact.
                    </p>
                  </div>

                  <div className="bg-[#112240] p-8 rounded-3xl border border-emerald-500/10 space-y-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl w-fit text-blue-400">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Summary</h3>
                    <p className="text-slate-400 leading-relaxed">
                      A comprehensive case study of multiple organizations across diverse sectors. 
                      The project involves detailed comparison and analysis, utilizing a custom Carbon Productivity 
                      Framework to highlight key insights about environmental impact and strategic sustainability leadership.
                    </p>
                  </div>
                </div>

                {/* Team Information */}
                <div className="bg-[#112240]/50 p-8 rounded-3xl border border-emerald-500/10">
                  <div className="flex items-center gap-3 mb-8">
                    <Users className="w-6 h-6 text-emerald-400" />
                    <h3 className="text-xl font-bold text-white">Team</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="p-6 bg-slate-900/50 rounded-2xl border border-emerald-500/5">
                        <h4 className="text-lg font-bold text-white mb-1">Sreya S</h4>
                        <p className="text-emerald-400 text-sm font-mono mb-2">sreyasusmit1234@gmail.com</p>
                        <p className="text-xs text-slate-500 uppercase tracking-widest">First Year B.Tech Student</p>
                      </div>
                      <div className="p-6 bg-slate-900/50 rounded-2xl border border-emerald-500/5">
                        <h4 className="text-lg font-bold text-white mb-1">Krithi Yaragarla</h4>
                        <p className="text-emerald-400 text-sm font-mono mb-2">krithibloom@gmail.com</p>
                        <p className="text-xs text-slate-500 uppercase tracking-widest">First Year B.Tech Student</p>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center p-8 bg-emerald-500/5 rounded-3xl border border-emerald-500/10 text-center">
                      <GraduationCap className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                      <h4 className="text-xl font-bold text-white mb-2">Easwari Engineering College</h4>
                      <p className="text-slate-400 text-sm">Chennai, Tamil Nadu</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : activeTab === 'dashboard' ? (
              <motion.div
                key={selectedCase.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-6xl mx-auto space-y-8 pb-20"
              >
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono rounded border border-emerald-500/20 uppercase tracking-widest">
                        {selectedCase.category}
                      </span>
                      <span className="text-slate-600 text-xs font-mono">ID: {selectedCase.id.toUpperCase()}</span>
                    </div>
                    <h2 className="text-4xl font-bold text-white tracking-tight">{selectedCase.name}</h2>
                    <p className="text-slate-400 mt-2 max-w-2xl leading-relaxed">{selectedCase.description}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                      <p className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-widest mb-1">Peer Rank</p>
                      <p className="text-2xl font-bold text-white">
                        #{[...CASE_STUDIES].sort((a, b) => b.finalScore - a.finalScore).findIndex(s => s.id === selectedCase.id) + 1}
                        <span className="text-sm text-slate-500 font-normal ml-1">of {CASE_STUDIES.length}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics Overview Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-[#112240] p-6 rounded-2xl border border-emerald-500/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Maximize2 className="w-12 h-12 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-widest mb-1">Baseline Score</p>
                    <h3 className="text-3xl font-bold text-white">{selectedCase.baselineScore.toFixed(2)}</h3>
                    <p className="text-[10px] text-slate-500 mt-2">Area / Emissions</p>
                  </div>

                  <div className="bg-[#112240] p-6 rounded-2xl border border-emerald-500/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Zap className="w-12 h-12 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-widest mb-1">Energy (Me)</p>
                    <h3 className="text-3xl font-bold text-white">{selectedCase.energyMultiplier}x</h3>
                    <p className="text-[10px] text-slate-500 mt-2">Renewable Boost</p>
                  </div>

                  <div className="bg-[#112240] p-6 rounded-2xl border border-emerald-500/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <ShieldCheck className="w-12 h-12 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-widest mb-1">Strategic (Ma × Ms)</p>
                    <h3 className="text-3xl font-bold text-white">{(selectedCase.assetMultiplier * selectedCase.statusMultiplier).toFixed(2)}x</h3>
                    <p className="text-[10px] text-slate-500 mt-2">Asset & Status</p>
                  </div>

                  <div className="bg-[#112240] p-6 rounded-2xl border border-emerald-500/40 relative overflow-hidden group shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none"></div>
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Award className="w-12 h-12 text-emerald-400" />
                    </div>
                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1">Final Score</p>
                    <h3 className="text-3xl font-bold text-white">{selectedCase.finalScore.toFixed(2)}</h3>
                    <p className="text-[10px] text-emerald-500/60 mt-2">Adjusted Rank</p>
                  </div>
                </div>

                {/* Sector Insights Banner */}
                <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-6 flex gap-4 items-start">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 shrink-0">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-blue-400 font-mono text-xs uppercase tracking-widest mb-1">Sector Analysis</h4>
                    <p className="text-sm text-slate-300 leading-relaxed italic">"{selectedCase.sectorInsights}"</p>
                  </div>
                </div>

                {/* Strategic Drivers Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Multiplier Impact Chart */}
                  <div className="bg-[#112240]/50 p-8 rounded-3xl border border-emerald-500/10">
                    <div className="flex items-center gap-3 mb-8">
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                      <h4 className="text-xl font-semibold text-white">Multiplier Framework Analysis</h4>
                    </div>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          layout="vertical"
                          data={[
                            {
                              name: 'Baseline',
                              value: selectedCase.baselineScore,
                              fill: '#3b82f6'
                            },
                            {
                              name: 'Energy Boost',
                              value: selectedCase.baselineScore * (selectedCase.energyMultiplier - 1),
                              fill: '#10b981'
                            },
                            {
                              name: 'Strategic Boost',
                              value: (selectedCase.baselineScore * selectedCase.energyMultiplier) * (selectedCase.assetMultiplier * selectedCase.statusMultiplier - 1),
                              fill: '#8b5cf6'
                            }
                          ]}
                          margin={{ left: 40, right: 40 }}
                        >
                          <XAxis type="number" hide />
                          <YAxis 
                            dataKey="name" 
                            type="category" 
                            stroke="#64748b" 
                            fontSize={12} 
                            tickLine={false} 
                            axisLine={false}
                            width={100}
                          />
                          <Tooltip 
                            cursor={{ fill: '#1e293b', opacity: 0.4 }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-[#0a192f] border border-emerald-500/20 p-3 rounded-lg shadow-xl">
                                    <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-1">{payload[0].payload.name}</p>
                                    <p className="text-lg font-bold text-white">+{Number(payload[0].value).toFixed(2)} pts</p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={30}>
                            <LabelList dataKey="value" position="right" fill="#fff" fontSize={10} formatter={(v: number) => `+${v.toFixed(1)}`} />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-4 text-center font-mono uppercase tracking-widest">
                      Cumulative impact of strategic multipliers on final score
                    </p>
                  </div>

                  {/* Operational Efficiency Chart */}
                  <div className="bg-[#112240]/50 p-8 rounded-3xl border border-emerald-500/10">
                    <div className="flex items-center gap-3 mb-8">
                      <Activity className="w-6 h-6 text-emerald-400" />
                      <h4 className="text-xl font-semibold text-white">Operational Efficiency Ratio</h4>
                    </div>
                    <div className="flex flex-col items-center justify-center h-[300px] space-y-8">
                      <div className="relative w-48 h-48">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="96"
                            cy="96"
                            r="88"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            className="text-slate-800"
                          />
                          <circle
                            cx="96"
                            cy="96"
                            r="88"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={552.92}
                            strokeDashoffset={552.92 * (1 - Math.min(selectedCase.finalScore / 500, 1))}
                            className="text-emerald-500 transition-all duration-1000 ease-out"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-4xl font-bold text-white">{((selectedCase.finalScore / 500) * 100).toFixed(0)}%</span>
                          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Target Index</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-8 w-full">
                        <div className="text-center">
                          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Area (Sq Ft)</p>
                          <p className="text-lg font-bold text-white">{(selectedCase.areaMetric / 1000000).toFixed(1)}M</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Emissions (T)</p>
                          <p className="text-lg font-bold text-white">{(selectedCase.totalEmissions / 1000).toFixed(1)}k</p>
                        </div>
                      </div>

                      {/* Comparison Bar */}
                      <div className="w-full space-y-2">
                        <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                          <span className="text-slate-500">Global Average</span>
                          <span className="text-white">{(CASE_STUDIES.reduce((acc, s) => acc + s.finalScore, 0) / CASE_STUDIES.length).toFixed(1)}</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500/50" 
                            style={{ width: `${(CASE_STUDIES.reduce((acc, s) => acc + s.finalScore, 0) / CASE_STUDIES.length / 500) * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest pt-2">
                          <span className="text-emerald-500/60">{selectedCase.name}</span>
                          <span className="text-emerald-400">{selectedCase.finalScore.toFixed(1)}</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 shadow-[0_0_8px_#10b981]" 
                            style={{ width: `${(selectedCase.finalScore / 500) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Strategic Drivers Section */}
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-[#112240]/50 p-8 rounded-3xl border border-emerald-500/10">
                    <div className="flex items-center gap-3 mb-8">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      <h4 className="text-xl font-semibold text-white">Strategic Sustainability Drivers</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {selectedCase.drivers.map((driver, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl hover:border-emerald-500/30 transition-colors">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 shrink-0 shadow-[0_0_8px_#10b981]"></div>
                          <span className="text-slate-300 leading-relaxed">{driver}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : activeTab === 'comparison' ? (
              <motion.div
                key="comparison"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-6xl mx-auto space-y-8 pb-20"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <h2 className="text-4xl font-bold text-white tracking-tight">Final Adjusted Standings</h2>
                    <p className="text-slate-400 mt-2 max-w-2xl leading-relaxed">
                      Comparative analysis of organizations using the full Carbon Productivity Multiplier Framework.
                    </p>
                  </div>
                </div>

                {/* Ranking Chart */}
                <div className="bg-[#112240]/50 p-8 rounded-3xl border border-emerald-500/10">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Sustainability Rank by Organization</h4>
                      <p className="text-xs text-slate-500 mt-1 font-mono uppercase tracking-widest">Final Adjusted Scores</p>
                    </div>
                  </div>
                  
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[...CASE_STUDIES].sort((a, b) => b.finalScore - a.finalScore)}
                        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis 
                          dataKey="name" 
                          stroke="#64748b" 
                          fontSize={12} 
                          tickLine={false} 
                          axisLine={false}
                          angle={-45}
                          textAnchor="end"
                          interval={0}
                        />
                        <YAxis 
                          stroke="#64748b" 
                          fontSize={12} 
                          tickLine={false} 
                          axisLine={false}
                          label={{ value: 'Final Score', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#1e293b', opacity: 0.4 }} />
                        <Bar dataKey="finalScore" name="Final Score" radius={[4, 4, 0, 0]}>
                          {[...CASE_STUDIES].sort((a, b) => b.finalScore - a.finalScore).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#3b82f6'} />
                          ))}
                          <LabelList dataKey="finalScore" position="top" fill="#fff" fontSize={10} formatter={(v: number) => v.toFixed(1)} />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Organization List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {CASE_STUDIES.map((study) => (
                    <div key={study.id} className="bg-[#112240] rounded-3xl border border-emerald-500/10 p-8 hover:border-emerald-500/30 transition-all group">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 group-hover:scale-110 transition-transform">
                          {getCategoryIcon(study.category)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{study.name}</h3>
                          <p className="text-xs text-emerald-500/60 font-mono uppercase tracking-widest">{study.category}</p>
                        </div>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">{study.description}</p>
                      <div className="space-y-3">
                        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Key Drivers</p>
                        <div className="flex flex-wrap gap-2">
                          {study.drivers.map((driver, i) => (
                            <span key={i} className="px-3 py-1 bg-slate-800/50 border border-emerald-500/5 rounded-full text-[10px] text-slate-300">
                              {driver}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="framework"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-6xl mx-auto space-y-8 pb-20"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <h2 className="text-4xl font-bold text-white tracking-tight">Carbon Productivity Framework</h2>
                    <p className="text-slate-400 mt-2 max-w-2xl leading-relaxed">
                      The mathematical model and strategic deciders used to calculate the Final Adjusted Sustainability Rank.
                    </p>
                  </div>
                </div>

                {/* Methodology Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="bg-[#112240] p-8 rounded-3xl border border-emerald-500/10 space-y-4">
                    <div className="p-3 bg-emerald-500/10 rounded-xl w-fit text-emerald-400">
                      <Info className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Part 1: Baseline Formula</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Calculates spatial efficiency: how much physical operational space (Sq. Ft.) is managed for every one tonne of carbon emitted (Scopes 1, 2, and 3).
                    </p>
                    <div className="p-4 bg-slate-900/50 rounded-xl font-mono text-xs text-emerald-500 border border-emerald-500/5">
                      Score = Area / Total Emissions
                    </div>
                  </div>

                  <div className="bg-[#112240] p-8 rounded-3xl border border-emerald-500/10 space-y-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl w-fit text-blue-400">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Part 2: Strategic Multipliers</h4>
                    <ul className="text-sm text-slate-400 space-y-3">
                      <li className="flex gap-2">
                        <span className="text-emerald-400 font-bold">Me:</span> Energy Multiplier (1 + RE%)
                      </li>
                      <li className="flex gap-2">
                        <span className="text-emerald-400 font-bold">Ma:</span> Asset Multiplier (1.2x for LEED Platinum)
                      </li>
                      <li className="flex gap-2">
                        <span className="text-emerald-400 font-bold">Ms:</span> Status Multiplier (1.5x for Carbon Neutrality)
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[#112240] p-8 rounded-3xl border border-emerald-500/10 space-y-4">
                    <div className="p-3 bg-purple-500/10 rounded-xl w-fit text-purple-400">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Part 3: Final Operation</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      The final Adjusted Sustainability Rank is achieved by applying all multipliers to the baseline spatial efficiency score.
                    </p>
                    <div className="p-4 bg-slate-900/50 rounded-xl font-mono text-xs text-purple-400 border border-purple-500/5">
                      Final = Baseline × Me × Ma × Ms
                    </div>
                  </div>
                </div>

                {/* Framework Details */}
                <div className="bg-[#112240]/50 p-8 rounded-3xl border border-emerald-500/10">
                  <h4 className="text-white font-bold text-xl mb-6">Metric Ranking Deciders</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h5 className="text-emerald-400 font-mono text-xs uppercase tracking-widest">Denominator Scopes</h5>
                      <div className="space-y-3">
                        <div className="p-4 bg-slate-900/50 rounded-xl border border-emerald-500/5">
                          <p className="text-sm font-bold text-white mb-1">Scope 1 (Direct)</p>
                          <p className="text-xs text-slate-400">Emissions from things the company owns (e.g., diesel generators, company cars).</p>
                        </div>
                        <div className="p-4 bg-slate-900/50 rounded-xl border border-emerald-500/5">
                          <p className="text-sm font-bold text-white mb-1">Scope 2 (Indirect)</p>
                          <p className="text-xs text-slate-400">Emissions from the electricity the company buys from the grid.</p>
                        </div>
                        <div className="p-4 bg-slate-900/50 rounded-xl border border-emerald-500/5">
                          <p className="text-sm font-bold text-white mb-1">Scope 3 (Value Chain)</p>
                          <p className="text-xs text-slate-400">The "invisible" carbon from employee travel, commuting, and raw materials.</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h5 className="text-emerald-400 font-mono text-xs uppercase tracking-widest">Why this framework works</h5>
                      <ul className="space-y-4">
                        <li className="flex gap-3">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0"></div>
                          <p className="text-sm text-slate-400"><span className="text-white font-medium">Normalizes Scale:</span> Rewards "spatial efficiency" rather than just looking at total pollution.</p>
                        </li>
                        <li className="flex gap-3">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0"></div>
                          <p className="text-sm text-slate-400"><span className="text-white font-medium">Penalizes "Heavy" Industry:</span> Energy-intensive manufacturing with massive Scope 3 footprints rank lower relative to floor space.</p>
                        </li>
                        <li className="flex gap-3">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0"></div>
                          <p className="text-sm text-slate-400"><span className="text-white font-medium">Highlights Leaders:</span> Proves that strategic decisions (like 100% RE) significantly boost productivity.</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a192f;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #112240;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #1d2d50;
        }
      `}</style>
    </div>
  );
}
