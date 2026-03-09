import { motion } from "motion/react";
import { Info as InfoIcon, MapPin, Clock, Shield, HelpCircle, Car } from "lucide-react";

const infoSections = [
  {
    title: "Location & Parking",
    icon: <MapPin className="text-ashby-red" />,
    content: "The festival takes place at Adeline Street & Alcatraz Avenue in South Berkeley. Street parking is limited; we highly recommend taking BART to the Ashby Station, which is right at the festival entrance."
  },
  {
    title: "Festival Hours",
    icon: <Clock className="text-golden-hour" />,
    content: "Sunday, June 21st, 2026. 11:00 AM to 7:00 PM. The opening ceremony begins at the Main Stage at 11:15 AM."
  },
  {
    title: "Safety & Accessibility",
    icon: <Shield className="text-resilience-green" />,
    content: "First aid stations are located near the Main Stage and the Youth Tent. The entire festival site is ADA accessible. Shaded seating is available in the VIP Food Yard and near the Heritage Stage."
  },
  {
    title: "Prohibited Items",
    icon: <XCircle className="text-ashby-red" />,
    content: "No alcohol, glass containers, or weapons of any kind. Bags are subject to search at entry points. Please help us keep the community safe."
  }
];

function XCircle({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}

export default function Info() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-16 border-b-4 border-onyx pb-8">
        <h1 className="text-onyx text-5xl md:text-7xl lg:text-8xl font-heading leading-none uppercase">
          Festival Info
        </h1>
        <p className="text-onyx text-xl md:text-2xl font-bold mt-6 max-w-3xl uppercase tracking-wider">
          Everything you need to know to have the best experience at the 35th Annual Berkeley Juneteenth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {infoSections.map((section, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="brutal-border p-8 bg-heritage-cream shadow-brutal hover:bg-golden-hour/10 transition-colors"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 border-4 border-onyx bg-heritage-cream shadow-brutal-sm">
                {section.icon}
              </div>
              <h2 className="text-3xl font-heading">{section.title}</h2>
            </div>
            <p className="text-lg font-medium leading-relaxed opacity-80">
              {section.content}
            </p>
          </motion.div>
        ))}
      </div>

      {/* FAQ Section */}
      <section className="mt-24">
        <h2 className="text-4xl font-heading mb-12 flex items-center gap-4">
          <HelpCircle size={40} className="text-ashby-red" />
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-6">
          {[
            { q: "Is the festival free?", a: "Yes! The Berkeley Juneteenth Festival is a free community event. We rely on donations and VIP ticket sales to keep it that way." },
            { q: "Can I bring my dog?", a: "Service animals are welcome. For the comfort and safety of all attendees, we recommend leaving pets at home due to large crowds and loud music." },
            { q: "Are there ATMs on site?", a: "Yes, ATMs are located near the Vendor Marketplace and the Information Booth." }
          ].map((faq, i) => (
            <details key={i} className="group brutal-border bg-heritage-cream cursor-pointer">
              <summary className="p-6 font-bold text-xl uppercase flex justify-between items-center list-none">
                {faq.q}
                <span className="group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="p-6 pt-0 border-t-4 border-onyx bg-onyx text-heritage-cream">
                <p className="text-lg">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Transport Callout */}
      <section className="mt-24 bg-ashby-red brutal-border p-12 text-heritage-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Car size={200} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-heading mb-6">Take the Train!</h2>
          <p className="text-xl font-medium mb-8">
            The Ashby BART station is located directly at the festival site. Avoid traffic and parking headaches—ride BART and walk right into the joy.
          </p>
          <button className="bg-heritage-cream text-onyx px-8 py-4 font-heading text-xl brutal-border shadow-brutal hover:bg-golden-hour transition-colors">
            PLAN YOUR TRIP
          </button>
        </div>
      </section>
    </main>
  );
}
