import { motion } from "motion/react";
import { X, MapPin, Coffee, Music, Info, Store } from "lucide-react";

interface MapProps {
  onClose: () => void;
}

export default function Map({ onClose }: MapProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-onyx/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-heritage-cream w-full max-w-6xl h-full max-h-[90vh] brutal-border flex flex-col relative overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b-4 border-onyx flex justify-between items-center bg-golden-hour">
          <h2 className="text-3xl md:text-4xl font-heading text-onyx">Festival Map</h2>
          <button 
            onClick={onClose}
            className="p-2 border-4 border-onyx bg-heritage-cream hover:bg-ashby-red hover:text-heritage-cream transition-colors"
          >
            <X size={32} />
          </button>
        </div>

        {/* Map Body */}
        <div className="flex-1 relative overflow-hidden bg-slate-200">
          {/* Abstract Map Representation */}
          <div className="absolute inset-0 p-10 flex items-center justify-center">
            <div className="relative w-full h-full border-4 border-dashed border-onyx/20 rounded-3xl flex items-center justify-center">
              
              {/* Adeline St */}
              <div className="absolute inset-x-0 h-20 bg-onyx/10 -rotate-12 flex items-center justify-center">
                <span className="font-heading text-onyx/20 text-4xl tracking-[1em]">ADELINE STREET</span>
              </div>

              {/* Locations */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-4xl relative z-10">
                
                {/* Main Stage */}
                <div className="brutal-border bg-ashby-red p-4 shadow-brutal transform -rotate-3 flex flex-col items-center gap-2">
                  <Music className="text-heritage-cream" size={32} />
                  <span className="font-heading text-heritage-cream text-center">MAIN STAGE</span>
                </div>

                {/* Vendors */}
                <div className="brutal-border bg-golden-hour p-4 shadow-brutal transform rotate-2 flex flex-col items-center gap-2">
                  <Store className="text-onyx" size={32} />
                  <span className="font-heading text-onyx text-center">MARKETPLACE</span>
                </div>

                {/* Heritage Stage */}
                <div className="brutal-border bg-resilience-green p-4 shadow-brutal transform -rotate-1 flex flex-col items-center gap-2">
                  <Music className="text-heritage-cream" size={32} />
                  <span className="font-heading text-heritage-cream text-center">HERITAGE STAGE</span>
                </div>

                {/* Food Yard */}
                <div className="brutal-border bg-ashby-red p-4 shadow-brutal transform rotate-3 flex flex-col items-center gap-2">
                  <Coffee className="text-heritage-cream" size={32} />
                  <span className="font-heading text-heritage-cream text-center">FOOD YARD</span>
                </div>

                {/* Youth Tent */}
                <div className="brutal-border bg-heritage-cream p-4 shadow-brutal transform -rotate-2 flex flex-col items-center gap-2">
                  <Info className="text-onyx" size={32} />
                  <span className="font-heading text-onyx text-center">YOUTH TENT</span>
                </div>

                {/* Entrance */}
                <div className="brutal-border bg-onyx p-4 shadow-brutal transform rotate-1 flex flex-col items-center gap-2">
                  <MapPin className="text-golden-hour" size={32} />
                  <span className="font-heading text-golden-hour text-center">ASHBY BART ENTRY</span>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="p-6 border-t-4 border-onyx bg-heritage-cream grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-ashby-red border-2 border-onyx"></div>
            <span className="font-bold text-xs uppercase">Performance</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-golden-hour border-2 border-onyx"></div>
            <span className="font-bold text-xs uppercase">Shopping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-resilience-green border-2 border-onyx"></div>
            <span className="font-bold text-xs uppercase">Community</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-onyx border-2 border-onyx"></div>
            <span className="font-bold text-xs uppercase">Entry/Exit</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
