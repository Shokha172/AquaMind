"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Phone, Clock, Search, ShoppingBag, Globe, Newspaper, BookOpen, ExternalLink, ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassInput } from "@/components/ui/glass-input";
import { GlassButton } from "@/components/ui/glass-button";

const MOCK_PHARMACIES = [
  {
    id: 1,
    name: "Agromir O'g'itlar Markazi",
    address: "Buxoro sh., G'ijduvon ko'chasi 45-uy",
    distance: "2.4 km",
    rating: 4.8,
    isOpen: true,
    phone: "+998 90 123 45 67",
    products: ["Karbamid", "Fosfor", "Hasharotlarga qarshi dorilar"]
  },
  {
    id: 2,
    name: "Dehqon Umidi - Agrodo'kon",
    address: "Buxoro sh., Karvon bozori yoni",
    distance: "3.8 km",
    rating: 4.5,
    isOpen: true,
    phone: "+998 93 987 65 43",
    products: ["Superfosfat", "G'o'za uchun defoliantlar", "Urug'liklar"]
  },
  {
    id: 3,
    name: "Baraka Agro Kimyo",
    address: "Vobkent tumani, Markaziy ko'cha",
    distance: "12.1 km",
    rating: 4.9,
    isOpen: false,
    phone: "+998 99 555 22 11",
    products: ["Fungitsidlar", "Biostimulyatorlar"]
  }
];

const MOCK_NEWS = [
  {
    id: 1,
    category: "global",
    title: "Yevropada 2026-yilgi qurg'oqchilik: Fermerlar qanday kurashmoqda?",
    source: "AgriTech Global",
    date: "2 kun oldin",
    description: "Yevropa bo'ylab kuzatilayotgan kutilmagan qurg'oqchilik davrida sun'iy intellekt va tomchilatib sug'orish orqali qanday qilib hosilni saqlab qolish sirlari.",
    tag: "Dolzarb"
  },
  {
    id: 2,
    category: "local",
    title: "O'zbekistonda yangi G'o'za navi kashf etildi: Suvsizlikka 3 barobar chidamli",
    source: "O'zbekiston Qishloq Xo'jaligi Vazirligi",
    date: "5 soat oldin",
    description: "Mahalliy seleksionerlar tomonidan iqlim isishiga chidamli bo'lgan yangi paxta navi sinovdan o'tkazildi. Hosildorlik gektariga 50 sentnerdan yuqori.",
    tag: "Yangi"
  },
  {
    id: 3,
    category: "articles",
    title: "Paxta va G'allada zang kasalligining oldini olish uchun TOP-5 fungitsidlar",
    source: "Fermerlar Tajribasi",
    date: "1 hafta oldin",
    description: "Bahorgi yog'ingarchiliklardan keyin zang kasalligi xavfi ortadi. Ushbu maqolada eng arzon va samarali 5 ta fungitsid haqida ma'lumot beriladi.",
    tag: "Foydali"
  },
  {
    id: 4,
    category: "global",
    title: "Isroil tajribasi: Sensorlarsiz qanday qilib tuproq namligini 95% aniqlikda bilish mumkin?",
    source: "OneSoil Insights",
    date: "Kuni kecha",
    description: "Sun'iy yo'ldosh NDVI ma'lumotlari va ob-havo API lari yordamida har bir gektar maydonning aniq namlik darajasini o'lchash texnologiyasi ommalashmoqda.",
    tag: "Texnologiya"
  }
];

export function MarketplaceMap() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNewsTab, setActiveNewsTab] = useState("all");

  const filteredPharmacies = MOCK_PHARMACIES.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.products.some(prod => prod.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredNews = activeNewsTab === "all" 
    ? MOCK_NEWS 
    : MOCK_NEWS.filter(news => news.category === activeNewsTab);

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <ShoppingBag className="text-cyan-500" size={28} />
            Agro Bozor va Dorixonalar
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ekinlaringiz uchun kerakli o'g'it va dorilarni eng yaqin nuqtadan toping
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar List */}
        <div className="col-span-1 flex flex-col gap-4">
          <GlassInput 
            icon={<Search size={18} />}
            placeholder="Dori yoki do'kon nomini qidiring..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="flex flex-col gap-4 h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredPharmacies.map((pharmacy) => (
              <GlassCard key={pharmacy.id} hoverEffect className="p-4 flex flex-col gap-3 cursor-pointer border-l-4 border-l-cyan-500">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-tight">
                    {pharmacy.name}
                  </h3>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                    ⭐ {pharmacy.rating}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin size={14} className="text-cyan-500" />
                  <span className="truncate">{pharmacy.address}</span>
                </div>

                <div className="flex items-center gap-4 text-xs font-medium">
                  <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                    <Navigation size={14} /> {pharmacy.distance}
                  </div>
                  <div className={`flex items-center gap-1 ${pharmacy.isOpen ? 'text-emerald-500' : 'text-red-500'}`}>
                    <Clock size={14} /> {pharmacy.isOpen ? 'Ochiq' : 'Yopiq'}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-1">
                  {pharmacy.products.map((prod, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                      {prod}
                    </span>
                  ))}
                </div>

                <div className="mt-2 pt-3 border-t border-slate-200/50 dark:border-white/5 flex gap-2">
                  <GlassButton variant="primary" className="flex-1 text-xs py-2">
                    <Navigation size={14} className="mr-1" /> Yo'nalish
                  </GlassButton>
                  <GlassButton variant="glass" className="flex-1 text-xs py-2">
                    <Phone size={14} className="mr-1" /> Qo'ng'iroq
                  </GlassButton>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Agro News & Articles */}
        <div className="col-span-1 lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Newspaper className="text-cyan-500" size={24} />
              Eng Sara Agro Yangiliklar
            </h3>
            
            <div className="flex bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-xl">
              <button 
                onClick={() => setActiveNewsTab('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeNewsTab === 'all' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Barchasi
              </button>
              <button 
                onClick={() => setActiveNewsTab('global')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeNewsTab === 'global' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Jahon
              </button>
              <button 
                onClick={() => setActiveNewsTab('local')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeNewsTab === 'local' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Mahalliy
              </button>
              <button 
                onClick={() => setActiveNewsTab('articles')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeNewsTab === 'articles' ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Maqolalar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredNews.map((news) => (
              <GlassCard key={news.id} hoverEffect className="p-5 flex flex-col gap-3 group cursor-pointer border-t-2 border-t-transparent hover:border-t-cyan-500 transition-all">
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                    news.category === 'global' ? 'bg-blue-500/10 text-blue-500' :
                    news.category === 'local' ? 'bg-emerald-500/10 text-emerald-500' :
                    'bg-purple-500/10 text-purple-500'
                  }`}>
                    {news.category === 'global' && <Globe size={10} className="inline mr-1" />}
                    {news.category === 'local' && <MapPin size={10} className="inline mr-1" />}
                    {news.category === 'articles' && <BookOpen size={10} className="inline mr-1" />}
                    {news.tag}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium bg-slate-100 dark:bg-slate-800/50 px-2 py-1 rounded-md">
                    {news.date}
                  </span>
                </div>
                
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base leading-tight group-hover:text-cyan-500 transition-colors">
                  {news.title}
                </h4>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                  {news.description}
                </p>

                <div className="flex items-center justify-between mt-2 pt-3 border-t border-slate-200/50 dark:border-white/5">
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    Manba: {news.source}
                  </span>
                  <span className="text-[11px] font-bold text-cyan-500 flex items-center group-hover:translate-x-1 transition-transform">
                    O'qish <ChevronRight size={14} />
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
