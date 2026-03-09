import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Lineup from "./components/Lineup";
import Vendors from "./components/Vendors";
import History from "./components/History";
import Tickets from "./components/Tickets";
import Info from "./components/Info";
import Map from "./components/Map";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [isMapOpen, setIsMapOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Home setActiveTab={setActiveTab} />;
      case "lineup":
        return <Lineup />;
      case "vendors":
        return <Vendors />;
      case "history":
        return <History />;
      case "tickets":
        return <Tickets />;
      case "info":
        return <Info />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-ashby-red selection:text-heritage-cream">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {/* Global Map Modal Trigger - can be called from anywhere via state if needed */}
      <AnimatePresence>
        {isMapOpen && <Map onClose={() => setIsMapOpen(false)} />}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-onyx text-heritage-cream p-12 border-t-4 border-onyx">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="font-heading text-2xl mb-4">Berkeley Juneteenth</h2>
            <p className="opacity-70">Celebrating 35 years of Black excellence, culture, and resilience.</p>
            <button 
              onClick={() => setIsMapOpen(true)}
              className="mt-6 flex items-center gap-2 font-bold uppercase tracking-widest text-golden-hour hover:text-ashby-red transition-colors"
            >
              <span className="border-b-2 border-golden-hour">View Festival Map</span>
            </button>
          </div>
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <button onClick={() => setActiveTab("lineup")} className="text-left hover:text-ashby-red transition-colors">Lineup</button>
              <button onClick={() => setActiveTab("vendors")} className="text-left hover:text-ashby-red transition-colors">Vendors</button>
              <button onClick={() => setActiveTab("history")} className="text-left hover:text-ashby-red transition-colors">History</button>
              <button onClick={() => setActiveTab("tickets")} className="text-left hover:text-ashby-red transition-colors">Tickets</button>
              <button onClick={() => setActiveTab("info")} className="text-left hover:text-ashby-red transition-colors">Info</button>
            </div>
          </div>
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-4">Newsletter</h3>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-heritage-cream text-onyx p-2 flex-1 border-2 border-onyx outline-none focus:border-ashby-red" 
              />
              <button className="bg-ashby-red px-4 font-heading border-2 border-onyx hover:bg-golden-hour hover:text-onyx transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-heritage-cream/10 text-center opacity-50 text-sm">
          © 2026 Berkeley Juneteenth Festival. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
