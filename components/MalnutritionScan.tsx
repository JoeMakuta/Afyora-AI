"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Camera, RefreshCw, AlertCircle, CheckCircle2, Loader2, Upload } from "lucide-react";
import { detectMalnutrition } from "@/lib/gemini";
import ReactMarkdown from "react-markdown";

export function MalnutritionScan() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImage(base64String);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      // Extract base64 part
      const base64Data = image.split(",")[1];
      const response = await detectMalnutrition(base64Data);
      setResult(response ?? "No analysis could be generated.");
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-[#141414]/10 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-[#141414] rounded-2xl flex items-center justify-center text-white">
            <Camera size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Malnutrition Scan</h3>
            <p className="text-sm text-[#141414]/50 font-medium uppercase tracking-wider">Computer Vision Analysis</p>
          </div>
        </div>

        <div className="space-y-6">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-video bg-[#F5F5F0] border-2 border-dashed border-[#141414]/20 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:bg-[#141414]/5 transition-all group"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <Upload size={24} className="text-[#141414]/50" />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#141414]/50">Upload or Capture Image</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-[#141414]/10">
                <img src={image} alt="Patient" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-[#141414] hover:bg-white transition-all shadow-lg"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
              <button
                onClick={handleScan}
                disabled={loading}
                className="w-full py-4 bg-[#141414] text-white rounded-full font-bold uppercase text-sm tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Analyzing Image...
                  </>
                ) : (
                  <>
                    <Camera size={18} />
                    Scan for Malnutrition
                  </>
                )}
              </button>
            </div>
          )}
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
            <h4 className="text-xl font-bold tracking-tight">Vision Analysis Result</h4>
          </div>
          <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-headings:font-bold prose-headings:tracking-tight">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-white text-[#141414] rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white/90 transition-all">
              Save Scan
            </button>
            <button className="px-6 py-3 border border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-all">
              Report Case
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
