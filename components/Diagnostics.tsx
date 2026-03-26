"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Stethoscope, Send, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { diagnoseSymptoms } from "@/lib/gemini";
import ReactMarkdown from "react-markdown";

export function Diagnostics() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDiagnose = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await diagnoseSymptoms(symptoms);
      setResult(response ?? "No diagnosis could be generated.");
    } catch (err) {
      console.error(err);
      setError("Failed to analyze symptoms. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-[#141414]/10 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-[#141414] rounded-2xl flex items-center justify-center text-white">
            <Stethoscope size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Symptom Diagnostic</h3>
            <p className="text-sm text-[#141414]/50 font-medium uppercase tracking-wider">AI-Powered Assessment</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-bold uppercase tracking-widest text-[#141414]/70">
            Record Symptoms
          </label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe the patient's symptoms (e.g., high fever, chills, cough, rapid breathing, lethargy)..."
            className="w-full h-40 p-6 bg-[#F5F5F0] border-none rounded-2xl focus:ring-2 focus:ring-[#141414] transition-all resize-none text-lg"
          />
          <button
            onClick={handleDiagnose}
            disabled={loading || !symptoms.trim()}
            className="w-full py-4 bg-[#141414] text-white rounded-full font-bold uppercase text-sm tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send size={18} />
                Run Diagnosis
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-4 text-red-700"
        >
          <AlertCircle size={24} />
          <p className="font-medium">{error}</p>
        </motion.div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#141414] text-white p-8 rounded-3xl shadow-xl"
        >
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
              <CheckCircle2 size={20} />
            </div>
            <h4 className="text-xl font-bold tracking-tight">Analysis Result</h4>
          </div>
          <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-headings:font-bold prose-headings:tracking-tight">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-white text-[#141414] rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white/90 transition-all">
              Save Record
            </button>
            <button className="px-6 py-3 border border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all">
              Share with District
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
