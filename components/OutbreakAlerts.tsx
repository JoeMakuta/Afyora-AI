"use client";

import { motion } from "motion/react";
import { AlertTriangle, MapPin, Users, Activity, ChevronRight, Bell } from "lucide-react";

const MOCK_ALERTS = [
  {
    id: 1,
    district: "Northern District",
    type: "Malaria Cluster",
    severity: "High",
    cases: 12,
    time: "2 hours ago",
    status: "Active"
  },
  {
    id: 2,
    district: "Eastern District",
    type: "Pneumonia Spike",
    severity: "Medium",
    cases: 8,
    time: "5 hours ago",
    status: "Monitoring"
  },
  {
    id: 3,
    district: "Central District",
    type: "Malnutrition Trend",
    severity: "Low",
    cases: 24,
    time: "1 day ago",
    status: "Resolved"
  }
];

export function OutbreakAlerts() {
  return (
    <div className="space-y-8">
      <div className="bg-[#141414] text-white p-8 rounded-3xl shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center text-red-500">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Outbreak Alerts</h3>
              <p className="text-sm text-white/50 font-medium uppercase tracking-wider">Real-time District Monitoring</p>
            </div>
          </div>
          <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#141414]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-2 text-white/50">
              <Activity size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Active Cases</span>
            </div>
            <div className="text-3xl font-bold italic serif">44</div>
          </div>
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-2 text-white/50">
              <MapPin size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Hotspots</span>
            </div>
            <div className="text-3xl font-bold italic serif">03</div>
          </div>
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-2 text-white/50">
              <Users size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Volunteers Active</span>
            </div>
            <div className="text-3xl font-bold italic serif">128</div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Recent Alerts</h4>
          {MOCK_ALERTS.map((alert) => (
            <motion.div
              key={alert.id}
              whileHover={{ x: 10 }}
              className="p-6 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className={`w-2 h-12 rounded-full ${
                  alert.severity === "High" ? "bg-red-500" : 
                  alert.severity === "Medium" ? "bg-orange-500" : "bg-green-500"
                }`} />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold tracking-tight">{alert.type}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                      alert.severity === "High" ? "bg-red-500/20 text-red-400" : 
                      alert.severity === "Medium" ? "bg-orange-500/20 text-orange-400" : "bg-green-500/20 text-green-400"
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-white/40">
                    <span className="flex items-center gap-1"><MapPin size={10} /> {alert.district}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-bold italic serif">{alert.cases} Cases</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">{alert.status}</div>
                </div>
                <ChevronRight size={20} className="text-white/20 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-white border border-[#141414]/10 rounded-3xl">
          <h3 className="text-xl font-bold mb-4 tracking-tight">District Response Plan</h3>
          <p className="text-sm text-[#141414]/60 leading-relaxed mb-6">
            Automated protocols for district officials based on AI-detected outbreak patterns.
          </p>
          <button className="w-full py-4 border border-[#141414] rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#141414] hover:text-white transition-all">
            View Protocols
          </button>
        </div>
        <div className="p-8 bg-white border border-[#141414]/10 rounded-3xl">
          <h3 className="text-xl font-bold mb-4 tracking-tight">Resource Allocation</h3>
          <p className="text-sm text-[#141414]/60 leading-relaxed mb-6">
            Predictive modeling for medical supply distribution to high-risk areas.
          </p>
          <button className="w-full py-4 border border-[#141414] rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#141414] hover:text-white transition-all">
            Manage Supplies
          </button>
        </div>
      </div>
    </div>
  );
}
