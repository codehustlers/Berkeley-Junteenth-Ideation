import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Music, Store, Info } from "lucide-react";

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

export default function Home({ setActiveTab }: HomeProps) {
  return (
    <main className="flex-grow flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full min-h-[70vh] flex flex-col items-center justify-center bg-golden-hour border-b-4 border-onyx overflow-hidden px-4 py-20">
        {/* Dotted Pattern */}
        <div 
          className="absolute inset-0 opacity-10" 
          style={{ 
            backgroundImage: "radial-gradient(#1B1B1E 2px, transparent 2px)", 
            backgroundSize: "30px 30px" 
          }}
        />
        
        <div className="relative z-10 text-center flex flex-col items-center gap-6 max-w-6xl mx-auto">
          <motion.h1 
            initial={{ rotate: -5, scale: 0.9, opacity: 0 }}
            animate={{ rotate: -2, scale: 1, opacity: 1 }}
            className="text-onyx text-6xl md:text-8xl lg:text-[120px] leading-[0.85] font-heading brutal-shadow bg-heritage-cream border-4 border-onyx p-4 md:p-8 inline-block"
          >
            BERKELEY<br />JUNETEENTH
          </motion.h1>
          
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-onyx text-heritage-cream font-bold text-xl md:text-2xl px-6 py-3 uppercase tracking-[0.1em] transform rotate-1 mt-4"
          >
            Celebrating 35 years of Black excellence, culture, and resilience.
          </motion.div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab("tickets")}
            className="mt-8 bg-heritage-cream text-onyx font-heading text-2xl px-8 py-5 w-full max-w-[300px] brutal-border brutal-shadow hover:bg-ashby-red hover:text-heritage-cream cursor-pointer flex items-center justify-center gap-2 group"
          >
            GET TICKETS
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </section>

      {/* Marquee */}
      <section className="marquee-container py-3">
        <div className="animate-marquee flex gap-4 text-heritage-cream font-heading text-4xl md:text-6xl tracking-tight">
          {[...Array(10)].map((_, i) => (
            <span key={i}>35 YEARS OF JOY • </span>
          ))}
        </div>
      </section>

      {/* Grid Section */}
      <section className="p-6 md:p-12 lg:p-16 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Lineup Card */}
          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => setActiveTab("lineup")}
            className="bg-resilience-green brutal-border brutal-shadow group aspect-square flex flex-col justify-between p-6 md:p-8 relative overflow-hidden text-heritage-cream cursor-pointer hover:bg-onyx transition-colors"
          >
            <div className="absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity">
              <Music size={48} />
            </div>
            <div>
              <h3 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4 group-hover:text-golden-hour transition-colors">LINEUP</h3>
              <p className="font-bold text-lg md:text-xl max-w-[80%]">Discover the main stage acts, heritage performers, and local talent lighting up the festival.</p>
            </div>
            <div className="flex items-center gap-2 font-heading text-xl group-hover:text-ashby-red transition-colors">
              VIEW LINEUP <ArrowUpRight />
            </div>
          </motion.div>

          {/* Vendors Card */}
          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => setActiveTab("vendors")}
            className="bg-golden-hour brutal-border brutal-shadow group aspect-square flex flex-col justify-between p-6 md:p-8 relative overflow-hidden text-onyx cursor-pointer hover:bg-ashby-red hover:text-heritage-cream transition-colors"
          >
            <div className="absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity">
              <Store size={48} />
            </div>
            <div>
              <h3 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4">FOOD YARD<br />& VENDORS</h3>
              <p className="font-bold text-lg md:text-xl max-w-[90%]">Support Black-owned businesses. From oxtail to art, explore our curated marketplace.</p>
            </div>
            <div className="flex items-center gap-2 font-heading text-xl">
              EXPLORE <ArrowUpRight />
            </div>
          </motion.div>

          {/* Info Card */}
          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => setActiveTab("info")}
            className="bg-heritage-cream brutal-border brutal-shadow group aspect-square flex flex-col justify-between p-6 md:p-8 relative overflow-hidden text-onyx cursor-pointer hover:bg-onyx hover:text-heritage-cream transition-colors"
          >
            <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-100 transition-opacity">
              <Info size={48} />
            </div>
            <div>
              <h3 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-4 group-hover:text-golden-hour">FESTIVAL<br />INFO</h3>
              <p className="font-bold text-lg md:text-xl max-w-[80%]">Everything you need to know: parking, maps, history, and schedules.</p>
            </div>
            <div className="flex items-center gap-2 font-heading text-xl group-hover:text-ashby-red">
              GET DETAILS <ArrowUpRight />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
