import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { WaterChart } from "@/components/dashboard/water-chart";
import { Banknote, Landmark, Wheat, CheckCircle2, AlertCircle } from "lucide-react";

export function AnalyticsTab({ mockAnalyticsData }: any) {
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Tahlil & Statistika
        </h1>
        <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-450 font-medium">
          Oylik suv sarfi dinamikasi, moliyaviy bashorat va kredit reytingi.
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main chart */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <WaterChart title="Oylik Suv Sarfi va Optimizatsiyasi" data={mockAnalyticsData} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard hoverEffect className="p-6 border-emerald-500/20 shadow-emerald-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-xl">
                  <Wheat size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">Hosil Bashorati (AI)</h3>
                  <span className="text-xs text-slate-500">Mavsum yakuni uchun</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Kutilayotgan hosil:</span>
                  <span className="font-extrabold text-lg text-emerald-500">45 snt / ga</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Daromad prognozi:</span>
                  <span className="font-extrabold text-lg text-emerald-500">~$15,400</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
                  AI xulosasi: Suvni 45% ga tejash va zang kasalligini oldini olish evaziga daromad o'tgan yilgiga nisbatan 30% ko'proq bo'lishi kutilmoqda.
                </p>
              </div>
            </GlassCard>

            <GlassCard hoverEffect className="p-6 border-blue-500/20 shadow-blue-500/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500/10 text-blue-500 p-2.5 rounded-xl">
                  <Landmark size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">Agro-Kredit Reytingi</h3>
                  <span className="text-xs text-slate-500">Bank tizimi integratsiyasi</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Sizning balingiz:</span>
                  <span className="font-extrabold text-lg text-blue-500 flex items-center gap-1">850 / 1000 <CheckCircle2 size={16}/></span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-300">Kredit statusi:</span>
                  <span className="font-bold text-sm text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">Tasdiqlangan (8%)</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
                  Sizning yerni raqamli boshqarish tarixingiz AgroBank tomonidan yuqori baholandi. Siz imtiyozli kredit olishga tayyorsiz.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Sensor log list */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 pl-1">
            Dala Datchiklari Logs
          </span>
          <GlassCard className="flex flex-col gap-4">
            <h4 className="font-extrabold text-xs text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-white/5 pb-2">
              Sensorlar Statusi
            </h4>
            
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Buxoro-1 (Tuproq namligi)</span>
                    <span className="text-[10px] text-slate-400">Status: Faol & Sog'lom</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-150">48.2%</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Buxoro-2 (Harorat datchigi)</span>
                    <span className="text-[10px] text-slate-400">Status: Faol & Sog'lom</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-150">37.8°C</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Buxoro-3 (Oqim hisoblagich)</span>
                    <span className="text-[10px] text-slate-400">Status: Kalibratsiya talab etiladi</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-150">28 L/min</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Buxoro-4 (Tuzlanish datchigi)</span>
                    <span className="text-[10px] text-slate-400">Status: Aloqa uzilgan</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle size={10}/> Noma'lum</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
