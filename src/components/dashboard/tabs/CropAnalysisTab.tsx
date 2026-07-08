import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Sprout, Sparkles, AlertTriangle, Clock, FileDown } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassSelect } from "@/components/ui/glass-select";
import { GlassButton } from "@/components/ui/glass-button";
import { AnalysisLoader } from "@/components/ui/loader";

export function CropAnalysisTab({
  selectedImage,
  setSelectedImage,
  handleImageUpload,
  cropTypeAnalysis,
  setCropTypeAnalysis,
  handleCropAnalyze,
  isCropAnalyzing,
  showCropReport,
  cropReport,
  cropLoaderStep,
  cropLoaderSteps,
  handleDownloadPDF,
  CROPS_DATA
}: any) {
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Ekin Kasalliklari Diagnostikasi (Plantix uslubi)
        </h1>
        <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-450 font-medium">
          Zararlangan barg yoki ekin rasmini yuklang. Gemini AI Vision orqali qanday kasallik ekanligini aniqlang.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Image Drag and Drop */}
        <div className="lg:col-span-1">
          <GlassCard className="flex flex-col gap-6">
            <h3 className="font-extrabold text-base border-b border-slate-100 dark:border-white/5 pb-3">
              Rasm Yuklash
            </h3>

            <div className="relative w-full h-52 border-2 border-dashed border-slate-300 dark:border-white/10 hover:border-cyan-500/50 rounded-2xl flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 overflow-hidden bg-slate-100/25 dark:bg-slate-950/25">
              {selectedImage ? (
                <>
                  <img
                    src={selectedImage}
                    alt="Selected Leaf"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition-colors shadow-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </>
              ) : (
                <label className="flex flex-col items-center gap-2 cursor-pointer w-full h-full justify-center">
                  <Upload size={32} className="text-cyan-500 animate-bounce" />
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Ekin bargi rasmini tanlang
                  </span>
                  <span className="text-[10px] text-slate-400">
                    PNG, JPG formatlar (maks 5MB)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>

            <GlassSelect
              label="Ekin Turi"
              value={cropTypeAnalysis}
              onChange={(e) => setCropTypeAnalysis(e.target.value)}
              options={Object.keys(CROPS_DATA).map(c => ({ value: c, label: c }))}
            />

            <GlassButton
              variant="primary"
              className="w-full font-bold uppercase"
              onClick={handleCropAnalyze}
              disabled={isCropAnalyzing}
              glow
            >
              Tahlilni Boshlash <Sparkles size={16} />
            </GlassButton>
          </GlassCard>
        </div>

        {/* Diagnosis display */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {!showCropReport && !isCropAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[430px] rounded-2xl border border-dashed border-slate-300 dark:border-white/10 flex flex-col items-center justify-center text-center p-8 bg-slate-100/30 dark:bg-slate-900/10"
              >
                <div className="bg-emerald-500/10 text-emerald-500 p-4 rounded-full mb-4 animate-bounce">
                  <Sprout size={32} />
                </div>
                <h4 className="font-extrabold text-slate-800 dark:text-slate-200 mb-2">
                  Tashxis Natijalari Kutish Rejimida
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-550 max-w-sm">
                  Ekin rasmini yuklab, "Tahlilni Boshlash" tugmasini bosing va Gemini Vision tashxisini ko'ring.
                </p>
              </motion.div>
            )}

            {showCropReport && cropReport && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col gap-6"
              >
                {/* Diagnosis detail card */}
                <GlassCard className="border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.05)] overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 dark:border-white/5 pb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="bg-red-500/10 p-2.5 rounded-xl text-red-500">
                        <AlertTriangle size={20} />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Kasallik Aniqlash Tahlili</span>
                        <h3 className="font-bold text-lg text-slate-950 dark:text-white">
                          {cropReport.disease}
                        </h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-3 py-1 rounded-lg bg-red-500/10 text-red-500">
                        {cropReport.riskLevel} Risk
                      </span>
                      <span className="text-xs font-bold px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-500">
                        {Math.round(cropReport.confidence * 100)}% Ishonchlilik
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Professional Agronomik Tavsiyalar</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {cropReport.recommendations.map((rec: string, index: number) => (
                        <div key={index} className="p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-white/5 flex flex-col">
                          <div className="flex items-center gap-2 mb-2">
                            {index === 0 ? (
                              <Clock size={16} className="text-cyan-500" />
                            ) : index === 1 ? (
                              <Sprout size={16} className="text-emerald-500" />
                            ) : (
                              <Sparkles size={16} className="text-yellow-500" />
                            )}
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              Tavsiya #{index + 1}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400">{rec}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2 text-xs text-slate-400 bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-150 dark:border-white/5 leading-relaxed">
                      {cropReport.description}
                    </div>
                  </div>
                </GlassCard>

                <button
                  onClick={() => handleDownloadPDF("crop")}
                  className="w-full py-2.5 bg-red-500 hover:bg-red-600 transition text-white font-black text-xs uppercase rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-red-500/10"
                >
                  <FileDown size={14} /> PDF Diagnostika Hisobotini Yuklash
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      <AnalysisLoader
        isLoading={isCropAnalyzing}
        steps={cropLoaderSteps}
        currentStepIndex={cropLoaderStep}
      />
    </>
  );
}
