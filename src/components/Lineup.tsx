import { motion } from "motion/react";
import { ArrowRight, Mic, Map as MapIcon } from "lucide-react";
import { useState } from "react";

const artists = [
  {
    name: "ERYKAH BADU",
    time: "2:00 PM - 3:00 PM",
    genre: "Neo-Soul / R&B",
    image: "https://picsum.photos/seed/erykah/800/1000",
    color: "bg-resilience-green",
    height: "h-[500px]"
  },
  {
    name: "KAYTRANADA",
    time: "3:30 PM - 4:45 PM",
    genre: "Electronic / Hip-Hop",
    image: "https://picsum.photos/seed/kaytra/800/800",
    color: "bg-golden-hour",
    height: "h-[400px]"
  },
  {
    name: "THE ROOTS",
    time: "5:15 PM - 6:30 PM",
    genre: "Hip Hop / Jazz",
    image: "https://picsum.photos/seed/roots/800/1200",
    color: "bg-ashby-red",
    height: "h-[600px]"
  },
  {
    name: "H.E.R.",
    time: "7:00 PM - 8:00 PM",
    genre: "R&B / Soul",
    image: "https://picsum.photos/seed/her/800/700",
    color: "bg-onyx",
    height: "h-[350px]"
  },
  {
    name: "KENDRICK LAMAR",
    time: "8:30 PM - 10:00 PM",
    genre: "Headliner",
    image: "https://picsum.photos/seed/kendrick/800/900",
    color: "bg-resilience-green",
    height: "h-[450px]"
  }
];

export default function Lineup() {
  const [activeStage, setActiveStage] = useState("MAIN STAGE");

  return (
    <div className="flex flex-col lg:flex-row flex-1 w-full max-w-[1920px] mx-auto relative pb-20">
      {/* Sidebar */}
      <aside className="w-full lg:w-1/4 border-b-4 lg:border-b-0 lg:border-r-4 border-onyx bg-heritage-cream p-6 lg:p-10 lg:sticky lg:top-[80px] h-fit flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h2 className="font-bold uppercase tracking-widest text-sm text-onyx mb-2">Select Stage</h2>
          {["MAIN STAGE", "HERITAGE STAGE", "YOUTH TENT"].map((stage) => (
            <button
              key={stage}
              onClick={() => setActiveStage(stage)}
              className={`group w-full flex items-center justify-between border-4 border-onyx p-4 text-left transition-all ${
                activeStage === stage 
                  ? "bg-ashby-red text-heritage-cream shadow-brutal -translate-x-1 -translate-y-1" 
                  : "bg-transparent text-onyx hover:bg-ashby-red hover:text-heritage-cream"
              }`}
            >
              <span className="text-2xl font-heading">{stage}</span>
              <ArrowRight className={`${activeStage === stage ? "opacity-100" : "opacity-0 group-hover:opacity-100"} transition-opacity`} />
            </button>
          ))}
        </div>

        <div className="mt-auto hidden lg:block border-4 border-onyx bg-resilience-green p-6 shadow-brutal text-heritage-cream">
          <h3 className="font-heading text-3xl mb-2">FESTIVAL MAP</h3>
          <p className="font-medium mb-4">Find stages, food vendors, and facilities.</p>
          <button className="border-4 border-onyx bg-heritage-cream text-onyx px-4 py-2 font-bold uppercase tracking-widest w-full hover:bg-ashby-red hover:text-heritage-cream transition-colors">
            VIEW MAP
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <section className="w-full lg:w-3/4 p-6 lg:p-12">
        <div className="flex justify-between items-end mb-10 border-b-4 border-onyx pb-4">
          <h1 className="font-heading text-5xl lg:text-7xl text-onyx">LINEUP</h1>
          <p className="font-bold uppercase tracking-widest text-onyx hidden md:block">Showing: {activeStage}</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {artists.map((artist, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`break-inside-avoid relative border-4 border-onyx ${artist.color} shadow-brutal cursor-pointer overflow-hidden group ${artist.height}`}
            >
              <img 
                src={artist.image} 
                alt={artist.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end h-full z-10">
                <div className="bg-ashby-red text-heritage-cream inline-block px-3 py-1 font-bold uppercase tracking-widest border-4 border-onyx w-max mb-2 text-xs">
                  {artist.time}
                </div>
                <h3 className="font-heading text-4xl lg:text-5xl text-heritage-cream leading-none group-hover:scale-105 transition-transform origin-left">
                  {artist.name.split(' ').map((word, i) => (
                    <span key={i} className="block">{word}</span>
                  ))}
                </h3>
                <p className="text-golden-hour font-bold mt-2 text-lg">{artist.genre}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Status Bar */}
      <div className="fixed bottom-0 left-0 w-full border-t-4 border-onyx bg-onyx text-heritage-cream z-50 h-20 flex items-center shadow-[0px_-8px_0px_#D92525]">
        <div className="h-full bg-ashby-red flex items-center justify-center px-6 lg:px-10 border-r-4 border-onyx">
          <span className="font-heading text-xl lg:text-2xl whitespace-nowrap">NOW: 3:45 PM</span>
        </div>
        <div className="flex-1 overflow-hidden px-6 flex items-center">
          <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-8">
                <div className="flex items-center gap-4">
                  <Mic className="text-golden-hour" size={20} />
                  <span className="font-bold uppercase tracking-widest text-sm">
                    <span className="text-golden-hour">MAIN STAGE:</span> KAYTRANADA (3:30 - 4:45)
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Mic className="text-resilience-green" size={20} />
                  <span className="font-bold uppercase tracking-widest text-sm">
                    <span className="text-resilience-green">HERITAGE:</span> LOCAL POETS (3:00 - 4:00)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
