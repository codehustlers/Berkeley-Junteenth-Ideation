import { motion } from "motion/react";
import { Check, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function Tickets() {
  const [ticketCount, setTicketCount] = useState(2);
  const [donationAmount, setDonationAmount] = useState("35");

  return (
    <main className="flex flex-1 flex-col lg:flex-row w-full h-full min-h-[calc(100vh-80px)]">
      {/* Left Panel: Donations */}
      <section className="w-full lg:w-1/2 bg-ashby-red p-8 md:p-16 flex flex-col justify-center order-2 lg:order-1 border-r-0 lg:border-r-4 border-onyx relative overflow-hidden">
        <div className="absolute -top-20 -left-20 text-black/10 font-heading text-[200px] leading-none select-none pointer-events-none transform -rotate-12">
          GIVE
        </div>
        
        <div className="max-w-md mx-auto w-full relative z-10">
          <h1 className="text-heritage-cream text-5xl md:text-7xl font-heading leading-none mb-4" style={{ textShadow: "4px 4px 0px #1B1B1E" }}>
            SUPPORT<br />THE LEGACY
          </h1>
          <p className="text-heritage-cream/90 text-xl font-medium mb-10 border-l-4 border-heritage-cream pl-4">
            Your contribution keeps the festival free, funds local Black artists, and honors 35 years of community joy.
          </p>
          
          <form className="space-y-8">
            <div className="grid grid-cols-3 gap-4">
              {["35", "50", "100"].map((amount) => (
                <label key={amount} className="cursor-pointer">
                  <input 
                    type="radio" 
                    name="donation" 
                    className="peer sr-only" 
                    checked={donationAmount === amount}
                    onChange={() => setDonationAmount(amount)}
                  />
                  <div className="h-16 flex items-center justify-center border-4 border-onyx bg-heritage-cream text-onyx font-heading text-2xl peer-checked:bg-onyx peer-checked:text-heritage-cream transition-colors hover:bg-golden-hour">
                    ${amount}
                  </div>
                </label>
              ))}
            </div>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-black text-onyx/50">$</span>
              <input 
                type="number" 
                placeholder="Other Amount" 
                className="w-full h-[60px] bg-heritage-cream text-onyx border-4 border-onyx rounded-none px-4 pl-8 text-lg font-medium outline-none focus:border-golden-hour"
              />
            </div>

            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full h-[60px] bg-heritage-cream text-onyx border-4 border-onyx rounded-none px-4 text-lg font-medium outline-none focus:border-golden-hour" />
              <input type="email" placeholder="Email Address" className="w-full h-[60px] bg-heritage-cream text-onyx border-4 border-onyx rounded-none px-4 text-lg font-medium outline-none focus:border-golden-hour" />
            </div>

            <button type="button" className="w-full h-[80px] border-4 border-onyx bg-heritage-cream text-onyx font-heading text-2xl brutal-shadow hover:bg-golden-hour">
              DONATE NOW
            </button>
          </form>
        </div>
      </section>

      {/* Right Panel: VIP Tickets */}
      <section className="w-full lg:w-1/2 bg-golden-hour p-8 md:p-16 flex flex-col justify-center order-1 lg:order-2 border-b-4 lg:border-b-0 border-onyx relative overflow-hidden">
        <div className="absolute -bottom-10 -right-10 text-onyx/5 font-heading text-[250px] leading-none select-none pointer-events-none">
          VIP
        </div>
        
        <div className="max-w-md mx-auto w-full relative z-10">
          <div className="inline-block bg-onyx text-golden-hour px-4 py-1 font-bold uppercase tracking-widest text-sm mb-4 border-4 border-onyx">
            Limited Availability
          </div>
          <h2 className="text-onyx text-5xl md:text-7xl font-heading leading-none mb-8">
            GET VIP<br />ACCESS
          </h2>

          <ul className="space-y-6 mb-12">
            {[
              { title: "Front Row Access", desc: "Premium viewing areas at all three main stages." },
              { title: "Exclusive Food Yard", desc: "Skip the lines with dedicated VIP vendor access and shaded seating." },
              { title: "Commemorative Merch", desc: "Includes the official 35th Anniversary heavy-weight tee." }
            ].map((perk, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="bg-resilience-green text-heritage-cream p-1 border-2 border-onyx">
                  <Check size={24} strokeWidth={4} />
                </div>
                <div>
                  <h3 className="font-heading text-xl">{perk.title}</h3>
                  <p className="font-medium text-onyx/80">{perk.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <form className="space-y-6">
            <div className="flex items-center justify-between border-4 border-onyx bg-heritage-cream p-4">
              <div className="font-heading text-xl">VIP Pass ($150)</div>
              <div className="flex items-center gap-4">
                <button 
                  type="button"
                  onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                  className="w-10 h-10 bg-onyx text-heritage-cream border-4 border-onyx flex items-center justify-center font-bold text-xl hover:bg-ashby-red transition-colors"
                >
                  <Minus size={20} strokeWidth={3} />
                </button>
                <span className="font-heading text-2xl w-8 text-center">{ticketCount}</span>
                <button 
                  type="button"
                  onClick={() => setTicketCount(ticketCount + 1)}
                  className="w-10 h-10 bg-onyx text-heritage-cream border-4 border-onyx flex items-center justify-center font-bold text-xl hover:bg-ashby-red transition-colors"
                >
                  <Plus size={20} strokeWidth={3} />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <input type="text" placeholder="Name on Ticket" className="w-full h-[60px] bg-heritage-cream text-onyx border-4 border-onyx rounded-none px-4 text-lg font-medium outline-none focus:border-ashby-red" />
              <input type="email" placeholder="Email for Delivery" className="w-full h-[60px] bg-heritage-cream text-onyx border-4 border-onyx rounded-none px-4 text-lg font-medium outline-none focus:border-ashby-red" />
            </div>

            <div className="flex justify-between items-end py-4 border-t-4 border-onyx mt-8">
              <span className="font-bold text-xl uppercase">Total Due</span>
              <span className="font-heading text-4xl">${ticketCount * 150}</span>
            </div>

            <button type="button" className="w-full h-[80px] border-4 border-onyx bg-onyx text-golden-hour font-heading text-2xl brutal-shadow hover:bg-ashby-red hover:text-heritage-cream">
              BUY VIP TICKETS
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
