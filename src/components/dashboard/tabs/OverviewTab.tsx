import React from "react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { GlassCard } from "@/components/ui/glass-card";
import { Volume2, VolumeX, Droplets, Activity, AlertTriangle, TrendingUp, MapPin, FileDown } from "lucide-react";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("@/components/map/map-view"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] flex items-center justify-center bg-slate-100 dark:bg-slate-900/60 rounded-2xl animate-pulse">
      <span className="text-sm text-slate-500">Xarita yuklanmoqda...</span>
    </div>
  ),
});

export function OverviewTab({
  voiceActive,
  setVoiceActive,
  playClick,
  waterEfficiency,
  moistureLevel,
  droughtRisk,
  overallYieldForecast,
  resolvedAddress,
  district,
  region,
  latitude,
  longitude,
  valves,
  handleToggleValve,
  weatherData,
  weatherAdvice,
  handleWeatherAIAdvice,
  isWeatherAnalyzing,
  handleDownloadReport
}: any) {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Boshqaruv Paneli
          </h1>
          <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 font-medium">
            Salom, Fermer! AquaMind AI real-vaqt monitoring tizimi muvaffaqiyatli faol.
          </span>
        </div>

        <div className="flex items-center gap-3 bg-white/40 dark:bg-slate-950/40 border border-white/40 dark:border-white/10 p-1.5 rounded-2xl backdrop-blur-md">
          <button
            onClick={() => {
              playClick();
              if(handleDownloadReport) handleDownloadReport();
              else alert('PDF hisobot yuklanmoqda... (Tadbir uchun vizualizatsiya)');
            }}
            className="p-2.5 rounded-xl transition-all cursor-pointer bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:scale-105 flex items-center gap-2"
            title="Hisobotni PDF yuklash"
          >
            <FileDown size={16} />
            <span className="text-xs font-bold hidden sm:inline">PDF Hisobot</span>
          </button>
          <div className="w-px h-6 bg-slate-300 dark:bg-slate-700 mx-1"></div>
          <button
            onClick={() => {
              playClick();
              setVoiceActive(!voiceActive);
            }}
            className={`p-2.5 rounded-xl transition-all cursor-pointer ${
              voiceActive ? "bg-cyan-500 text-white shadow-sm" : "text-slate-400 dark:text-slate-500"
            }`}
            title={voiceActive ? "Ovozli agronom faol" : "Ovozli agronom o'chirilgan"}
          >
            {voiceActive ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Suv samaradorligi"
          value={waterEfficiency}
          suffix="%"
          trend={{ value: waterEfficiency > 85 ? 4.8 : 8.5, isPositive: waterEfficiency > 85 }}
          icon={<Droplets size={22} />}
        />
        <MetricCard
          title="Namlik Ko'rsatkichi"
          value={moistureLevel}
          suffix="%"
          trend={{ value: 1.2, isPositive: moistureLevel > 40 }}
          icon={<Activity size={22} />}
        />
        <MetricCard
          title="Qurg'oqchilik xavfi"
          value={droughtRisk}
          suffix="%"
          trend={{ value: 8.5, isPositive: droughtRisk < 40 }}
          icon={<AlertTriangle size={22} />}
        />
        <MetricCard
          title="Hosil Prognozi"
          value={overallYieldForecast}
          suffix="%"
          trend={{ value: 2.3, isPositive: true }}
          icon={<TrendingUp size={22} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-3">
          <div className="flex items-center justify-between pl-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Xarita orqali datchiklar nazorati (Tanlash uchun bosing)
            </span>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <MapPin size={14} className="text-cyan-500" /> {resolvedAddress || `${district || "HQ"}, ${region}`}
            </div>
          </div>
          <GlassCard hoverEffect={false} className="p-0 border-white/40 overflow-hidden shadow-md">
            <MapView latitude={latitude} longitude={longitude} />
          </GlassCard>

          <GlassCard className="border-cyan-500/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Activity size={18} className="text-cyan-500 animate-pulse" />
                <h3 className="font-bold text-sm text-slate-700 dark:text-slate-200">Aqlli Valflar (IoT) va Namlik Datchiklari</h3>
              </div>
              <span className="text-xs bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-3 py-1.5 rounded-full font-bold">
                Mavsumiy sug'orish
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {valves.map((valve: any) => (
                <div key={valve.id} className="flex flex-col p-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{valve.name}</span>
                    <button
                      onClick={() => handleToggleValve(valve.id)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
                        valve.open ? "bg-cyan-500" : "bg-slate-300 dark:bg-slate-700"
                      }`}
                    >
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          valve.open ? "translate-x-4.5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex items-end justify-between mt-1">
                    <span className="text-[10px] text-slate-400">Suv sarfi:</span>
                    <span className={`text-sm font-bold ${valve.open ? "text-cyan-600 dark:text-cyan-400" : "text-slate-400"}`}>
                      {valve.flow} L/soat
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="border-emerald-500/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-slate-700 dark:text-slate-200">AI Ob-Havo Tahlili</h3>
              <div className="p-1.5 bg-yellow-500/20 text-yellow-500 rounded-lg">
                <AlertTriangle size={16} />
              </div>
            </div>
            
            <div className="flex items-center justify-center py-6">
              <div className="flex items-center gap-4">
                <span className="text-4xl sm:text-5xl font-black text-slate-800 dark:text-white tracking-tighter">
                  {weatherData.temp}°C
                </span>
                <div className="flex flex-col text-xs font-medium text-slate-500 dark:text-slate-400 gap-1 border-l border-slate-200 dark:border-slate-800 pl-4">
                  <div className="flex items-center gap-1.5"><Droplets size={12} className="text-cyan-500" /> Yog'ingarchilik: {weatherData.rainChance}%</div>
                  <div className="flex items-center gap-1.5">MShamol: {weatherData.windSpeed} km/s</div>
                </div>
              </div>
            </div>

            <div className="mt-2 p-3 bg-slate-100/60 dark:bg-slate-900/60 rounded-xl text-xs text-slate-600 dark:text-slate-300 leading-relaxed border border-slate-200/50 dark:border-white/5 relative group cursor-pointer transition-all hover:bg-slate-200/50 hover:dark:bg-slate-800/60"
                 onClick={handleWeatherAIAdvice}>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer rounded-xl pointer-events-none" />
              <p>
                {weatherAdvice}
              </p>
              <div className="mt-2 flex items-center justify-end">
                <span className="text-[10px] text-cyan-600 dark:text-cyan-400 flex items-center gap-1 font-bold">
                  {isWeatherAnalyzing ? "Tahlil qilinmoqda..." : "Yangilash (AI)"} &rarr;
                </span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="border-blue-500/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-slate-700 dark:text-slate-200">Agro-Dronlar va IoT</h3>
              <div className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg animate-pulse">
                <Activity size={16} />
              </div>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg border border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">DJI Agras T40</span>
                </div>
                <span className="text-[10px] font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded flex items-center gap-1">Parvozda <Activity size={10}/></span>
              </div>
              <div className="flex justify-between items-center bg-slate-100 dark:bg-slate-900/50 p-2.5 rounded-lg border border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Tuproq Sensori (IoT)</span>
                </div>
                <span className="text-[10px] font-medium text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded">84% Batareya</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
