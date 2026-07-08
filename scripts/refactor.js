const fs = require('fs');
const path = require('path');

const pagePath = path.join(__dirname, '../src/app/dashboard/page.tsx');
let content = fs.readFileSync(pagePath, 'utf8');

const importsToAdd = `
import { OverviewTab } from "@/components/dashboard/tabs/OverviewTab";
import { WateringTab } from "@/components/dashboard/tabs/WateringTab";
import { CropAnalysisTab } from "@/components/dashboard/tabs/CropAnalysisTab";
import { AgronomistTab } from "@/components/dashboard/tabs/AgronomistTab";
import { AnalyticsTab } from "@/components/dashboard/tabs/AnalyticsTab";
`;

if (!content.includes('OverviewTab')) {
    content = content.replace('import dynamic from "next/dynamic";', 'import dynamic from "next/dynamic";' + importsToAdd);
}

const newReturn = `
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070a13] text-slate-800 dark:text-slate-100 flex flex-col pt-16 relative overflow-hidden">
      
      {/* Background ambient glowing lights */}
      <div className="absolute top-24 left-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-24 right-1/4 w-[400px] h-[400px] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '12s' }} />
      
      {/* Top Navbar */}
      <Navbar showSidebarToggle={true} onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Dashboard Layout */}
      <div className="flex flex-1 relative">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />

        {/* Dynamic tab contents viewport */}
        <main
          className={\`flex-1 p-4 sm:p-8 transition-all duration-300 \${
            sidebarOpen ? "lg:pl-72" : "lg:pl-24"
          }\`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6"
            >
              {activeTab === "overview" && (
                <OverviewTab 
                  voiceActive={voiceActive} setVoiceActive={setVoiceActive} playClick={playClick}
                  waterEfficiency={waterEfficiency} moistureLevel={moistureLevel} droughtRisk={droughtRisk} overallYieldForecast={overallYieldForecast}
                  resolvedAddress={resolvedAddress} district={district} region={region} latitude={latitude} longitude={longitude}
                  valves={valves} handleToggleValve={handleToggleValve} weatherData={weatherData} weatherAdvice={weatherAdvice}
                  handleWeatherAIAdvice={handleWeatherAIAdvice} isWeatherAnalyzing={isWeatherAnalyzing}
                />
              )}

              {activeTab === "watering" && (
                <WateringTab
                  cropType={cropType} setCropType={setCropType} areaSize={areaSize} setAreaSize={setAreaSize}
                  lastWatered={lastWatered} setLastWatered={setLastWatered} region={region} handleRegionChange={handleRegionChange}
                  district={district} setDistrict={setDistrict} latitude={latitude} setLatitude={setLatitude} longitude={longitude} setLongitude={setLongitude}
                  handleGPSLocate={handleGPSLocate} isGPSLocating={isGPSLocating} handleWaterAnalyze={handleWaterAnalyze}
                  isWaterAnalyzing={isWaterAnalyzing} showWaterReport={showWaterReport} wateringReport={wateringReport}
                  waterLoaderStep={waterLoaderStep} waterLoaderSteps={waterLoaderSteps} handleDownloadPDF={handleDownloadPDF}
                  CROPS_DATA={CROPS_DATA} REGIONS_DATA={REGIONS_DATA} districtsList={districtsList} moistureLevel={moistureLevel}
                />
              )}

              {activeTab === "crop-analysis" && (
                <CropAnalysisTab
                  selectedImage={selectedImage} setSelectedImage={setSelectedImage} handleImageUpload={handleImageUpload}
                  cropTypeAnalysis={cropTypeAnalysis} setCropTypeAnalysis={setCropTypeAnalysis} handleCropAnalyze={handleCropAnalyze}
                  isCropAnalyzing={isCropAnalyzing} showCropReport={showCropReport} cropReport={cropReport}
                  cropLoaderStep={cropLoaderStep} cropLoaderSteps={cropLoaderSteps} handleDownloadPDF={handleDownloadPDF}
                  CROPS_DATA={CROPS_DATA}
                />
              )}

              {activeTab === "agronomist" && (
                <AgronomistTab
                  chatHistory={chatHistory} isChatTyping={isChatTyping} handleClearChat={handleClearChat}
                  voiceActive={voiceActive} setVoiceActive={setVoiceActive} playClick={playClick}
                  messagesEndRef={messagesEndRef} toggleListening={toggleListening} isListening={isListening}
                  chatMessage={chatMessage} setChatMessage={setChatMessage} handleSendMessage={handleSendMessage}
                />
              )}

              {activeTab === "analytics" && (
                <AnalyticsTab mockAnalyticsData={mockAnalyticsData} />
              )}

              {activeTab === "marketplace" && (
                <MarketplaceMap />
              )}

            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Toast Notification Banner overlay */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={\`fixed bottom-6 right-6 z-50 px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl flex items-center gap-3.5 max-w-sm \${
              toast.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/35 text-slate-800 dark:text-slate-200"
                : toast.type === "error"
                ? "bg-red-500/10 border-red-500/35 text-slate-800 dark:text-slate-200"
                : "bg-cyan-500/10 border-cyan-500/35 text-slate-800 dark:text-slate-200"
            }\`}
          >
            {toast.type === "success" ? (
              <CheckCircle size={20} className="text-emerald-500 shrink-0" />
            ) : toast.type === "error" ? (
              <AlertTriangle size={20} className="text-red-500 shrink-0" />
            ) : (
              <Droplets size={20} className="text-cyan-500 shrink-0" />
            )}
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-extrabold uppercase tracking-wider">
                {toast.type === "success" ? "Muvaffaqiyat" : toast.type === "error" ? "Xatolik" : "Eslatma"}
              </span>
              <span className="text-xs font-medium text-slate-650 dark:text-slate-300">{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default DashboardPage;
`;

const returnIndex = content.indexOf('  return (\n    <div className="min-h-screen');
if (returnIndex !== -1) {
    const startOfReturn = content.substring(0, returnIndex);
    fs.writeFileSync(pagePath, startOfReturn + newReturn);
    console.log('Successfully replaced return block!');
} else {
    console.log('Return block not found!');
}
