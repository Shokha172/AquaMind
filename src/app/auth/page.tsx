"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Mail, Lock, User } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { GlassInput } from "@/components/ui/glass-input";
import { useAudio } from "@/hooks/use-audio";

export default function AuthPage() {
  const { playClick, playSuccess } = useAudio();
  const [isLogin, setIsLogin] = useState(true);

  const toggleAuthMode = () => {
    playClick();
    setIsLogin(!isLogin);
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.5, type: "spring", bounce: 0.4 }
    },
    exit: { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.3 } }
  };

  const handleDemoAuth = (provider: string) => {
    playClick();
    alert(`${provider} orqali tizimga kirish tez kunda ulanadi!`);
  };

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccess();
    alert("Muvaffaqiyatli! Hozircha demo rejimidasiz.");
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-slate-50 dark:bg-[#070a13] text-slate-900 dark:text-white overflow-hidden p-4">
      {/* Deep Holographic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/20 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/20 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[30%] w-[20%] h-[20%] bg-blue-500/20 blur-[100px] rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: "4s" }} />
      </div>

      <Link 
        href="/" 
        className="absolute top-8 left-8 z-20 flex items-center gap-2 text-slate-500 hover:text-cyan-500 transition-colors"
        onClick={playClick}
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Bosh sahifaga qaytish</span>
      </Link>

      <div className="relative z-10 w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={isLogin ? "login" : "register"}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <GlassCard className="p-8 sm:p-10 border-white/20 dark:border-white/10 shadow-2xl backdrop-blur-2xl bg-white/40 dark:bg-slate-900/40 relative overflow-hidden">
              {/* Subtle glass reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />

              <div className="text-center mb-8 relative z-10">
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-emerald-500 mb-2">
                    AquaMind AI
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {isLogin ? "Platformaga xush kelibsiz" : "Yangi fermer hisobini yaratish"}
                  </p>
                </motion.div>
              </div>

              <form onSubmit={handleEmailAuth} className="flex flex-col gap-5 relative z-10">
                {!isLogin && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <GlassInput 
                      icon={<User size={18} />} 
                      placeholder="Ism va Familiya" 
                      required 
                    />
                  </motion.div>
                )}

                <GlassInput 
                  icon={<Mail size={18} />} 
                  type="email" 
                  placeholder="Elektron pochta" 
                  required 
                />
                
                <GlassInput 
                  icon={<Lock size={18} />} 
                  type="password" 
                  placeholder="Parol" 
                  required 
                />

                <GlassButton variant="primary" type="submit" glow className="w-full mt-2 font-bold text-base py-3">
                  {isLogin ? "Tizimga Kirish" : "Ro'yxatdan O'tish"}
                </GlassButton>
              </form>

              <div className="mt-8 flex items-center gap-4 relative z-10">
                <div className="h-px bg-slate-300 dark:bg-slate-700/50 flex-1" />
                <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">yoki</span>
                <div className="h-px bg-slate-300 dark:bg-slate-700/50 flex-1" />
              </div>

              <div className="mt-6 flex flex-col gap-3 relative z-10">
                <button 
                  type="button"
                  onClick={() => handleDemoAuth("Google")}
                  className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl bg-white/50 dark:bg-slate-800/50 hover:bg-white/80 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-200 font-medium transition-all duration-300 hover:shadow-lg group"
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google orqali {isLogin ? "kirish" : "ro'yxatdan o'tish"}
                </button>

                <button 
                  type="button"
                  onClick={() => handleDemoAuth("Apple")}
                  className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl bg-slate-900/50 dark:bg-black/50 hover:bg-slate-900/80 dark:hover:bg-black/80 border border-slate-800 dark:border-white/10 text-white font-medium transition-all duration-300 hover:shadow-lg group"
                >
                  <svg className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 384 512">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                  </svg>
                  Apple orqali {isLogin ? "kirish" : "ro'yxatdan o'tish"}
                </button>

                <button 
                  type="button"
                  onClick={() => handleDemoAuth("Telegram")}
                  className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl bg-[#2AABEE]/10 dark:bg-[#2AABEE]/20 hover:bg-[#2AABEE]/20 dark:hover:bg-[#2AABEE]/30 border border-[#2AABEE]/30 text-[#2AABEE] dark:text-[#2AABEE] font-medium transition-all duration-300 hover:shadow-lg group"
                >
                  <svg className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.42.91-4.02 2.66-.38.26-.73.39-1.06.38-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .24z"/>
                  </svg>
                  Telegram orqali {isLogin ? "kirish" : "ro'yxatdan o'tish"}
                </button>
              </div>

              <div className="mt-8 text-center relative z-10">
                <button 
                  type="button"
                  onClick={toggleAuthMode}
                  className="text-sm text-slate-500 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                >
                  {isLogin 
                    ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" 
                    : "Allaqachon hisobingiz bormi? Tizimga kiring"}
                </button>
              </div>

            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
