import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Map as MapIcon, Utensils, ShoppingBag, Palette } from "lucide-react";

const vendors = [
  { name: "MAMA'S KITCHEN", category: "FOOD YARD", color: "bg-ashby-red", text: "text-heritage-cream", icon: <Utensils /> },
  { name: "SOUL THREADS", category: "MERCH", color: "bg-golden-hour", text: "text-onyx", icon: <ShoppingBag /> },
  { name: "ROOTS APOTHECARY", category: "ARTISANS", color: "bg-resilience-green", text: "text-heritage-cream", icon: <Palette /> },
  { name: "THE SMOKE PIT", category: "FOOD YARD", color: "bg-ashby-red", text: "text-heritage-cream", icon: <Utensils /> },
  { name: "BLACK JOY BOOKS", category: "ARTISANS", color: "bg-golden-hour", text: "text-onyx", icon: <ShoppingBag /> },
  { name: "SUGAR RUSH", category: "FOOD YARD", color: "bg-resilience-green", text: "text-heritage-cream", icon: <Utensils /> },
  { name: "VIBE VINYL", category: "MERCH", color: "bg-ashby-red", text: "text-heritage-cream", icon: <ShoppingBag /> },
  { name: "JUICE JOINT", category: "FOOD YARD", color: "bg-golden-hour", text: "text-onyx", icon: <Utensils /> },
];

const categories = ["ALL", "FOOD YARD", "ARTISANS", "MERCH"];

export default function Vendors() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredVendors = activeCategory === "ALL" 
    ? vendors 
    : vendors.filter(v => v.category === activeCategory);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 border-b-4 border-onyx pb-8">
        <h1 className="text-onyx text-5xl md:text-7xl lg:text-[100px] font-heading leading-none break-words uppercase">
          Vendors & Food
        </h1>
        <p className="text-onyx text-xl md:text-2xl font-bold mt-6 max-w-3xl uppercase tracking-wider">
          Explore the culinary yard, local artisans, and exclusive merch from Black-owned businesses.
        </p>
      </div>

      <div className="sticky top-[84px] z-30 bg-heritage-cream pt-4 pb-6 mb-8 flex flex-wrap gap-4 items-center justify-start border-b-4 border-onyx">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`brutal-border font-bold uppercase tracking-widest py-3 px-6 text-sm md:text-base transition-all ${
              activeCategory === cat 
                ? "bg-ashby-red text-heritage-cream shadow-brutal -translate-x-1 -translate-y-1" 
                : "bg-heritage-cream text-onyx hover:bg-golden-hour shadow-brutal-sm"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredVendors.map((vendor, idx) => (
            <motion.div
              layout
              key={vendor.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="group perspective-1000 aspect-square cursor-pointer"
            >
              <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d group-hover:rotate-y-180 brutal-border brutal-shadow ${vendor.color}`}>
                {/* Front */}
                <div className="absolute inset-0 backface-hidden flex items-center justify-center p-6 text-center">
                  <h3 className={`font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl break-words w-full ${vendor.text}`}>
                    {vendor.name}
                  </h3>
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-onyx text-heritage-cream flex flex-col items-center justify-center p-6 text-center">
                  <div className="text-golden-hour mb-4">
                    {vendor.icon}
                  </div>
                  <h4 className="text-xl font-bold uppercase tracking-widest mb-2 text-golden-hour">
                    {vendor.category}
                  </h4>
                  <p className="text-sm font-medium leading-relaxed">
                    Supporting local Black excellence since day one.
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Floating Map Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 brutal-border brutal-shadow bg-onyx text-heritage-cream py-4 px-6 md:px-8 hover:bg-ashby-red transition-colors group"
        >
          <MapIcon className="group-hover:scale-110 transition-transform" />
          <span className="font-heading text-xl md:text-2xl">VIEW MAP</span>
        </motion.button>
      </div>
    </main>
  );
}
