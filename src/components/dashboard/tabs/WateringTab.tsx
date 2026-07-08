import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Sparkles, Compass, CheckCircle, FileDown, Activity } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import { GlassSelect } from "@/components/ui/glass-select";
import { GlassButton } from "@/components/ui/glass-button";
import { AnalysisLoader } from "@/components/ui/loader";

export function WateringTab({
  cropType,
  setCropType,
  areaSize,
  setAreaSize,
  lastWatered,
  setLastWatered,
  region,
  handleRegionChange,
  district,
  setDistrict,
  latitude,
  setLatitude,
  longitude,
  setLongitude,
  handleGPSLocate,
  isGPSLocating,
  handleWaterAnalyze,
  isWaterAnalyzing,
  showWaterReport,
  wateringReport,
  waterLoaderStep,
  waterLoaderSteps,
  handleDownloadPDF,
  CROPS_DATA,
  REGIONS_DATA,
  districtsList,
  moistureLevel
}: any) {
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Aqlli Sug'orish Tizimi va Virtual Datchik
        </h1>
        <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-450 font-medium">
          Ekin va iqlim ma'lumotlarini kiriting va AI orqali optimal sug'orish muddatini hisoblang. OpenWeather + CropX Virtual Sensor integratsiyasi faol.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* User inputs card */}
        <div className="lg:col-span-1">
          <GlassCard className="flex flex-col gap-6">
            <h3 className="font-extrabold text-base border-b border-slate-100 dark:border-white/5 pb-3">
              Dala Parametrlari
            </h3>

            <GlassSelect
              label="Ekin Turi"
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              options={Object.keys(CROPS_DATA).map(c => ({ value: c, label: c }))}
            />

            <GlassInput
              label="Maydon Hajmi (Gektar)"
              type="number"
              value={areaSize}
              onChange={(e) => setAreaSize(e.target.value)}
              placeholder="Masalan, 12"
            />

            <GlassInput
              label="Oxirgi Sug'orilgan Sana"
              type="date"
              value={lastWatered}
              onChange={(e) => setLastWatered(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-4">
              <GlassSelect
                label="Viloyat"
                value={region}
                onChange={(e) => handleRegionChange(e.target.value)}
                options={Object.keys(REGIONS_DATA).map(r => ({ value: r, label: r }))}
              />

              <GlassSelect
                label="Tuman"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                options={districtsList.map((d: string) => ({ value: d, label: d }))}
              />
            </div>

            {/* Latitude & Longitude manual inputs with GPS locator */}
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 pl-1">
                Koordinatalar (Xaritadan yoki GPS)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <GlassInput
                  type="text"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  placeholder="Kenglik"
                />
                <GlassInput
                  type="text"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  placeholder="Uzoqlik"
                />
              </div>
              <button
                onClick={handleGPSLocate}
                disabled={isGPSLocating}
                className="mt-2 text-xs font-bold text-cyan-500 hover:text-cyan-400 transition cursor-pointer flex items-center justify-center gap-1.5 py-2 rounded-xl bg-cyan-500/5 border border-cyan-500/10"
              >
                <Compass size={14} className={isGPSLocating ? "animate-spin" : ""} />
                {isGPSLocating ? "GPS aniqlanmoqda..." : "GPS Joylashuvni Aniqlash"}
              </button>
            </div>

            <GlassButton
              variant="primary"
              className="w-full font-bold uppercase mt-2"
              onClick={handleWaterAnalyze}
              disabled={isWaterAnalyzing}
              glow
            >
              Tahlil Qilish <Sparkles size={16} />
            </GlassButton>
          </GlassCard>
        </div>

        {/* Result panel */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Virtual Moisture Sensor Widget (CropX style) */}
          <GlassCard className="border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.05)] overflow-hidden">
             <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-2">
                 <Activity size={20} className="text-emerald-500" />
                 <h3 className="font-extrabold text-slate-800 dark:text-white">Virtual Tuproq Namligi Datchigi</h3>
               </div>
               <span className="text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full font-bold">IoT API Jonli</span>
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
               <div className="flex flex-col gap-2">
                 <span className="text-sm text-slate-500 dark:text-slate-400">Joriy tuproq namligi (Sun'iy yo'ldosh tahlili)</span>
                 <div className="flex items-end gap-2">
                    <span className="text-5xl font-black text-slate-800 dark:text-white">{moistureLevel}</span>
                    <span className="text-2xl font-bold text-emerald-500 mb-1">%</span>
                 </div>
                 <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3 mt-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${moistureLevel}%` }} 
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`h-3 rounded-full ${moistureLevel < 35 ? 'bg-red-500' : moistureLevel < 50 ? 'bg-yellow-500' : 'bg-emerald-500'}`}
                    />
                 </div>
                 <p className="text-xs text-slate-500 mt-2">
                   Evapotranspiratsiya formulasidan foydalanib OpenWeather ma'lumotlari orqali hisoblandi.
                 </p>
               </div>
               
               <div className="flex flex-col gap-3 p-4 bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/50 dark:border-white/5">
                 <div className="flex justify-between items-center border-b border-slate-200 dark:border-white/10 pb-2">
                   <span className="text-xs text-slate-500">Ildiz zonasi holati</span>
                   <span className={`text-xs font-bold ${moistureLevel < 40 ? 'text-red-500' : 'text-emerald-500'}`}>
                     {moistureLevel < 40 ? "Stress ostida" : "Optimal"}
                   </span>
                 </div>
                 <div className="flex justify-between items-center border-b border-slate-200 dark:border-white/10 pb-2">
                   <span className="text-xs text-slate-500">Tavsiya qilinadigan suv qatlami</span>
                   <span className="text-xs font-bold text-cyan-500">45 mm / ga</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-xs text-slate-500">Filtrlanish darajasi (Infiltration)</span>
                   <span className="text-xs font-bold text-slate-700 dark:text-slate-300">12 mm/soat</span>
                 </div>
               </div>
             </div>
          </GlassCard>

          <AnimatePresence mode="wait">
            {!showWaterReport && !isWaterAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[300px] rounded-2xl border border-dashed border-slate-300 dark:border-white/10 flex flex-col items-center justify-center text-center p-8 bg-slate-100/30 dark:bg-slate-900/10"
              >
                <div className="bg-cyan-500/10 text-cyan-500 p-4 rounded-full mb-4 animate-bounce">
                  <Droplets size={32} />
                </div>
                <h4 className="font-extrabold text-slate-800 dark:text-slate-200 mb-2">
                  Tahlil Natijalari Kutish Rejimida
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-550 max-w-sm">
                  Parametrlarni kiritib, "Tahlil Qilish" tugmasini bosing va sun'iy intellekt tavsiyalarini oling.
                </p>
              </motion.div>
            )}

            {showWaterReport && wateringReport && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <GlassCard className="border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)] overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 dark:border-white/5 pb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="bg-cyan-500/10 p-2.5 rounded-xl text-cyan-500">
                        <CheckCircle size={20} />
                      </div>
                      <div className="flex flex-col">
                        <h2 className="text-lg font-black text-slate-800 dark:text-white uppercase tracking-wider">Tahlil Yakunlandi</h2>
                        <span className="text-xs text-slate-400 font-medium">Optimal sug'orish jadvali tuzildi</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-white/5">
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">Navbatdagi Sug'orish Sana</span>
                      <span className="text-lg sm:text-2xl font-black text-cyan-600 dark:text-cyan-400">{wateringReport.nextWatering}</span>
                    </div>

                    <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-white/5">
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">Tavsiya Qilingan Suv Hajmi</span>
                      <span className="text-lg sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">{wateringReport.recommendedVolumeLiters.toLocaleString()} <span className="text-sm">Litr</span></span>
                    </div>

                    <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-white/5">
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">Tejaladigan Suv (AI)</span>
                      <span className="text-lg sm:text-2xl font-black text-amber-500">{wateringReport.waterSavingPotential}% <span className="text-sm">Kamroq</span></span>
                    </div>

                    <div className="flex flex-col gap-1 p-4 rounded-xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-white/5">
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">Xavf Darajasi</span>
                      <span className="text-lg sm:text-2xl font-black text-rose-500">{wateringReport.riskLevel}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Agronomik Tavsiya (Raison D'etre)</h4>
                    <div className="text-xs sm:text-sm text-slate-400 bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-150 dark:border-white/5 leading-relaxed">
                      {wateringReport.aiRaisonDtre}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleDownloadPDF("watering")}
                      className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-600 transition text-white font-black text-xs uppercase rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-cyan-500/20"
                    >
                      <FileDown size={14} /> PDF Hisobotni Yuklash
                    </button>
                    <button
                      onClick={() => handleDownloadPDF("esg")}
                      className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-600 transition text-white font-black text-xs uppercase rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-500/10"
                    >
                      <Sparkles size={12} /> Yashil Sertifikatni Yuklash
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>

          <AnalysisLoader
            isLoading={isWaterAnalyzing}
            steps={waterLoaderSteps}
            currentStepIndex={waterLoaderStep}
          />
        </div>
      </div>
    </>
  );
}
