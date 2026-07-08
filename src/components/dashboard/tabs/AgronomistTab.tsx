import React from "react";
import { Trash2, Volume2, VolumeX, Sparkles, Mic, MicOff, Send } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export function AgronomistTab({
  chatHistory,
  isChatTyping,
  handleClearChat,
  voiceActive,
  setVoiceActive,
  playClick,
  messagesEndRef,
  toggleListening,
  isListening,
  chatMessage,
  setChatMessage,
  handleSendMessage
}: any) {
  return (
    <>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          AI Agronom (Chat va Ovozli Yordamchi)
        </h1>
        <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-450 font-medium">
          Ekin parvarishi, mineral moddalar va suv tejash masalalari bo'yicha sun'iy intellektdan ovozli muloqot orqali maslahat oling.
        </span>
      </div>

      <GlassCard className="flex flex-col h-[500px] sm:h-[600px] lg:h-[calc(100vh-260px)] p-0 overflow-hidden relative border-white/20">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 bg-slate-100/50 dark:bg-slate-900/40 border-b border-slate-200/50 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white dark:border-slate-950" />
              <div className="bg-gradient-to-tr from-cyan-500 to-emerald-500 text-white p-2 rounded-xl">
                <Sparkles size={16} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">AquaMind AI Agronomist</span>
              <span className="text-[10px] text-slate-400">Faol (Gemini Pro)</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleClearChat}
              className="p-2 rounded-xl border border-white/25 dark:border-white/5 transition cursor-pointer text-xs flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-red-500 hover:border-red-500/20 hover:bg-red-500/5"
              title="Chat tarixini tozalash"
            >
              <Trash2 size={16} />
              <span className="hidden sm:inline">Tozalash</span>
            </button>

            <button
              onClick={() => {
                playClick();
                setVoiceActive(!voiceActive);
              }}
              className={`p-2 rounded-xl border transition cursor-pointer text-xs flex items-center gap-1.5 ${
                voiceActive 
                  ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-500" 
                  : "bg-white/40 dark:bg-slate-950/45 border-white/40 dark:border-white/5 text-slate-500 hover:text-cyan-500 hover:border-cyan-500/20"
              }`}
              title={voiceActive ? "Ovozli agronom faol" : "Ovozli agronom o'chirilgan"}
            >
              {voiceActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
              <span className="hidden sm:inline">{voiceActive ? "Ovoz Yoqilgan" : "Ovoz O'chirilgan"}</span>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-4">
          {chatHistory.map((msg: any, idx: number) => (
            <div
              key={idx}
              className={`flex flex-col max-w-[85%] sm:max-w-[80%] ${
                msg.role === "user" ? "self-end items-end" : "self-start items-start"
              }`}
            >
              <div
                className={`px-4 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm shadow-sm ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-tr-none"
                    : "liquid-glass border-white/20 text-slate-800 dark:text-slate-200 rounded-tl-none"
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-slate-400 mt-1 pl-1 pr-1">{msg.time}</span>
            </div>
          ))}

          {isChatTyping && (
            <div className="flex items-center gap-2 self-start bg-slate-100/50 dark:bg-slate-900/50 px-4 py-3 rounded-2xl rounded-tl-none">
              <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-200 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-200 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-200 rounded-full animate-bounce" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Box Input */}
        <div className="p-4 bg-slate-100/50 dark:bg-slate-900/40 border-t border-slate-200/50 dark:border-white/5 flex items-center gap-3">
          <button
            onClick={toggleListening}
            className={`p-3 rounded-xl border flex items-center justify-center transition cursor-pointer ${
              isListening
                ? "bg-red-500 border-red-500 text-white animate-pulse"
                : "bg-white/40 dark:bg-slate-950/45 border-white/40 dark:border-white/5 text-slate-500 hover:text-cyan-500 hover:border-cyan-500/20"
            }`}
            title="Ovoz orqali yozish"
          >
            {isListening ? <MicOff size={16} /> : <Mic size={16} />}
          </button>

          {isListening ? (
            <div className="flex-1 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm flex items-center justify-between">
              <span className="text-red-500 font-bold animate-pulse text-xs sm:text-sm">Ovozingizni eshityapman, gapiring...</span>
              <div className="flex items-center gap-1">
                <div className="w-1 h-3 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1 h-6 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1 h-4 bg-red-500 rounded-full animate-bounce" />
                <div className="w-1 h-5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.45s]" />
              </div>
            </div>
          ) : (
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendMessage();
              }}
              placeholder="AI Agronomdan so'rang..."
              className="flex-1 px-4 py-3 rounded-xl bg-white/40 dark:bg-slate-950/45 border border-white/40 dark:border-white/5 text-sm focus:outline-none focus:border-cyan-500/50"
            />
          )}
          <button
            onClick={() => handleSendMessage()}
            disabled={isListening}
            className="p-3 bg-cyan-500 hover:bg-cyan-400 transition-colors text-white rounded-xl flex items-center justify-center cursor-pointer shadow-md shadow-cyan-500/20 disabled:opacity-55"
          >
            <Send size={16} />
          </button>
        </div>
      </GlassCard>
    </>
  );
}
