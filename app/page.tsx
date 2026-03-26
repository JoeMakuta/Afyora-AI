"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Stethoscope, 
  Camera, 
  AlertTriangle, 
  Activity, 
  Users, 
  ChevronRight,
  PlusCircle,
  Search,
  MapPin
} from "lucide-react";

import { Auth } from "@/components/Auth";
import { Diagnostics } from "@/components/Diagnostics";
import { MalnutritionScan } from "@/components/MalnutritionScan";
import { OutbreakAlerts } from "@/components/OutbreakAlerts";

export default function Home() {
  const [activeTab, setActiveTab] = useState("diagnostics");

  return (
    <main className="min-h-screen bg-[#F5F5F0] text-[#141414] font-sans">
      {/* Header */}
      <header className="border-b border-[#141414]/10 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#141414] rounded-full flex items-center justify-center text-white">
              <Activity size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight uppercase">AI for Health</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setActiveTab("diagnostics")}
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === "diagnostics" ? "text-[#141414]" : "text-[#141414]/50"}`}
            >
              Diagnostics
            </button>
            <button 
              onClick={() => setActiveTab("malnutrition")}
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === "malnutrition" ? "text-[#141414]" : "text-[#141414]/50"}`}
            >
              Malnutrition
            </button>
            <button 
              onClick={() => setActiveTab("outbreaks")}
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === "outbreaks" ? "text-[#141414]" : "text-[#141414]/50"}`}
            >
              Outbreaks
            </button>
          </nav>
          <div className="flex items-center gap-4">
            <Auth />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#141414]/50 mb-4 block">
              Community Health Volunteer Portal
            </span>
            <h2 className="text-6xl md:text-7xl font-bold leading-[0.9] tracking-tighter mb-8 italic serif">
              Rapid Diagnosis <br /> Saves Lives.
            </h2>
            <p className="text-lg text-[#141414]/70 max-w-md mb-10 leading-relaxed">
              Empowering rural health workers with AI-driven diagnostics for Malaria, Pneumonia, and Malnutrition detection.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setActiveTab("diagnostics")}
                className="px-8 py-4 bg-[#141414] text-white rounded-full font-bold uppercase text-sm tracking-widest hover:bg-black transition-all flex items-center gap-2"
              >
                <PlusCircle size={18} />
                New Assessment
              </button>
              <button className="px-8 py-4 border border-[#141414] rounded-full font-bold uppercase text-sm tracking-widest hover:bg-[#141414] hover:text-white transition-all">
                View Records
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-square rounded-3xl overflow-hidden bg-[#141414]/5 border border-[#141414]/10"
          >
            <img 
              src="https://picsum.photos/seed/health/1200/1200" 
              alt="Healthcare in rural area" 
              className="object-cover w-full h-full opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest">Live Alert: District 4</span>
              </div>
              <p className="text-sm font-medium">Suspected Malaria cluster detected in Northern District. Immediate response recommended.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Active Content Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-[#141414]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-32">
              <h3 className="text-3xl font-bold mb-8 tracking-tight italic serif">Tools & Services</h3>
              <div className="space-y-4">
                <button 
                  onClick={() => setActiveTab("diagnostics")}
                  className={`w-full p-6 text-left rounded-2xl border transition-all flex items-center justify-between group ${activeTab === "diagnostics" ? "bg-[#141414] text-white border-[#141414]" : "bg-white border-[#141414]/10 hover:border-[#141414]/30"}`}
                >
                  <div className="flex items-center gap-4">
                    <Stethoscope size={20} className={activeTab === "diagnostics" ? "text-white" : "text-[#141414]/50"} />
                    <span className="font-bold uppercase tracking-widest text-xs">Symptom Diagnostic</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform group-hover:translate-x-1 ${activeTab === "diagnostics" ? "text-white" : "text-[#141414]/20"}`} />
                </button>
                <button 
                  onClick={() => setActiveTab("malnutrition")}
                  className={`w-full p-6 text-left rounded-2xl border transition-all flex items-center justify-between group ${activeTab === "malnutrition" ? "bg-[#141414] text-white border-[#141414]" : "bg-white border-[#141414]/10 hover:border-[#141414]/30"}`}
                >
                  <div className="flex items-center gap-4">
                    <Camera size={20} className={activeTab === "malnutrition" ? "text-white" : "text-[#141414]/50"} />
                    <span className="font-bold uppercase tracking-widest text-xs">Malnutrition Scan</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform group-hover:translate-x-1 ${activeTab === "malnutrition" ? "text-white" : "text-[#141414]/20"}`} />
                </button>
                <button 
                  onClick={() => setActiveTab("outbreaks")}
                  className={`w-full p-6 text-left rounded-2xl border transition-all flex items-center justify-between group ${activeTab === "outbreaks" ? "bg-[#141414] text-white border-[#141414]" : "bg-white border-[#141414]/10 hover:border-[#141414]/30"}`}
                >
                  <div className="flex items-center gap-4">
                    <AlertTriangle size={20} className={activeTab === "outbreaks" ? "text-white" : "text-red-500"} />
                    <span className="font-bold uppercase tracking-widest text-xs">Outbreak Alerts</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform group-hover:translate-x-1 ${activeTab === "outbreaks" ? "text-white" : "text-[#141414]/20"}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {activeTab === "diagnostics" && <Diagnostics />}
              {activeTab === "malnutrition" && <MalnutritionScan />}
              {activeTab === "outbreaks" && <OutbreakAlerts />}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#141414] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2 tracking-tighter italic serif">24h</div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/40">Critical Window</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2 tracking-tighter italic serif">98%</div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/40">AI Accuracy</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2 tracking-tighter italic serif">500+</div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/40">Volunteers</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2 tracking-tighter italic serif">12</div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/40">Districts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#141414]/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <Activity size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">AI for Health © 2026</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-[#141414]/50 hover:text-[#141414] transition-colors">Privacy</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-[#141414]/50 hover:text-[#141414] transition-colors">Terms</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-[#141414]/50 hover:text-[#141414] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
