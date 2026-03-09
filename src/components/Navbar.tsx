import { motion } from "motion/react";
import { Ticket, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "lineup", label: "Lineup" },
    { id: "vendors", label: "Vendors" },
    { id: "history", label: "History" },
    { id: "info", label: "Info" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-heritage-cream border-b-4 border-onyx px-6 py-4 flex justify-between items-center">
      <div 
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setActiveTab("home")}
      >
        <div className="w-8 h-8 bg-onyx flex items-center justify-center text-heritage-cream font-heading text-xl leading-none pt-1">
          35
        </div>
        <h2 className="text-onyx font-heading text-xl tracking-tight leading-none mt-1 hidden sm:block">
          BERKELEY JUNETEENTH
        </h2>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`text-onyx font-bold text-lg uppercase tracking-wide hover:text-ashby-red transition-colors relative ${
              activeTab === item.id ? "text-ashby-red" : ""
            }`}
          >
            {item.label}
            {activeTab === item.id && (
              <motion.div
                layoutId="nav-underline"
                className="absolute -bottom-1 left-0 right-0 h-1 bg-ashby-red"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setActiveTab("tickets")}
          className="bg-ashby-red text-heritage-cream font-heading text-lg px-6 py-2 brutal-border brutal-shadow hover:bg-golden-hour hover:text-onyx cursor-pointer hidden sm:flex items-center gap-2"
        >
          <Ticket size={20} />
          GET TICKETS
        </button>
        
        <button 
          className="md:hidden text-onyx"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-heritage-cream border-b-4 border-onyx p-6 flex flex-col gap-4 md:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className="text-onyx font-bold text-xl uppercase tracking-wide text-left py-2"
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => {
              setActiveTab("tickets");
              setIsOpen(false);
            }}
            className="bg-ashby-red text-heritage-cream font-heading text-xl px-6 py-4 brutal-border brutal-shadow text-center mt-4"
          >
            GET TICKETS
          </button>
        </motion.div>
      )}
    </header>
  );
}
