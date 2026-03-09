import { motion } from "motion/react";
import { History as HistoryIcon, ArrowRight, Quote } from "lucide-react";

const timelineData = [
  {
    year: "1980s",
    title: "The Genesis",
    description: "It started as a block party. A radical act of taking up space and celebrating freedom in the heart of South Berkeley. The streets vibrated with the sounds of early hip-hop and the smell of barbecue.",
    image: "https://picsum.photos/seed/80s/800/600",
    rotate: "rotate-2"
  },
  {
    year: "1990s",
    title: "Expanding the Block",
    description: "As the community grew, so did the party. The 90s brought massive stages, local vendors setting up shop, and a formalized commitment to supporting Black-owned businesses.",
    image: "https://picsum.photos/seed/90s/800/600",
    rotate: "-rotate-2"
  },
  {
    year: "2000s",
    title: "Cultural Landmark",
    description: "Berkeley Juneteenth became more than an event; it became a cultural landmark. Generations of families gathered to honor history and build the future together.",
    image: "https://picsum.photos/seed/00s/800/600",
    rotate: "rotate-1"
  }
];

export default function History() {
  return (
    <main className="relative w-full overflow-x-hidden">
      {/* Horizontal Scroll Container (Simulated with vertical scroll for simplicity in this mockup) */}
      <div className="flex flex-col items-center py-20 px-6 gap-32 max-w-6xl mx-auto">
        
        {/* Intro */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center bg-heritage-cream p-10 border-4 border-onyx shadow-brutal rounded-sm relative max-w-3xl"
        >
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-ashby-red rounded-full border-4 border-onyx flex items-center justify-center shadow-brutal-sm">
            <HistoryIcon className="text-heritage-cream" size={40} />
          </div>
          <h1 className="text-ashby-red text-6xl md:text-8xl font-heading leading-none mb-6">35 Years<br />of Joy</h1>
          <p className="text-onyx text-xl font-medium leading-relaxed">
            A journey through the legacy, resilience, and unapologetic celebration of the Berkeley Juneteenth Festival. Scroll to explore.
          </p>
          <div className="mt-8 flex items-center gap-2 text-onyx animate-bounce">
            <ArrowRight className="rotate-90" />
            <span className="text-sm font-bold uppercase tracking-widest">Scroll Down</span>
          </div>
        </motion.section>

        {/* Timeline Nodes */}
        {timelineData.map((node, idx) => (
          <motion.section 
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className={`flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center w-full gap-12 relative`}
          >
            <div className="absolute -left-16 md:-left-32 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden lg:block">
              <span className="text-[200px] font-heading text-onyx uppercase" style={{ writingMode: 'vertical-rl' }}>
                {node.year}
              </span>
            </div>

            <div className="w-full md:w-1/2 z-10">
              <div className={`bg-ashby-red/10 border-4 border-onyx p-2 rounded-sm shadow-brutal ${node.rotate} transition-transform hover:rotate-0`}>
                <img 
                  src={node.image} 
                  alt={node.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-[4/3] object-cover rounded-sm grayscale contrast-125 border-2 border-onyx"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 bg-heritage-cream border-4 border-onyx p-8 rounded-sm shadow-brutal z-10">
              <h3 className="text-ashby-red text-4xl font-heading mb-4">{node.title}</h3>
              <p className="text-onyx text-lg font-medium leading-relaxed">
                {node.description}
              </p>
            </div>
          </motion.section>
        ))}

        {/* Quote */}
        <motion.section 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="max-w-3xl text-center bg-ashby-red text-heritage-cream p-12 border-4 border-onyx shadow-brutal rounded-sm transform -rotate-1"
        >
          <Quote className="mx-auto mb-4 opacity-50" size={60} />
          <p className="text-3xl md:text-5xl font-bold italic leading-tight mb-6">
            "We built this on resilience, rhythm, and the absolute refusal to be ignored."
          </p>
          <p className="text-xl font-heading border-t-2 border-heritage-cream/30 pt-4 inline-block">
            — Founder, 1989
          </p>
        </motion.section>

        {/* Final Call to Action */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center py-20"
        >
          <h2 className="text-5xl md:text-7xl font-heading mb-8">The Legacy Continues</h2>
          <button className="btn-primary h-20 px-12 text-2xl">
            BE PART OF HISTORY
          </button>
        </motion.section>
      </div>
    </main>
  );
}
