import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Menu, X, Zap, Globe } from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";
import { translations } from "@/src/constants";

const Navbar = ({ lang, toggleLanguage, logoUrl }: { lang: "tr" | "en", toggleLanguage: () => void, logoUrl?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const t = translations[lang];

  const links = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.services, path: "/services" },
    { name: t.nav.references, path: "/references" },
    { name: t.nav.contact, path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full bg-paper/80 backdrop-blur-xl border-b border-ink/[0.03] transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3 group">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="h-10 w-auto object-contain" />
            ) : (
              <div className="flex -space-x-1 group-hover:scale-105 transition-all duration-500">
                <div className="w-6 h-6 bg-brand-accent" />
                <div className="w-6 h-6 bg-ink flex items-center justify-center text-paper font-serif font-bold text-xs">S</div>
                <div className="w-6 h-6 border border-ink/10 bg-paper" />
              </div>
            )}
            <span className="text-xl font-serif font-bold tracking-tighter text-ink transition-colors duration-700">SIMSEKWEB</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[10px] uppercase font-bold tracking-[0.2em] transition-all hover:text-ink",
                  location.pathname === link.path ? "text-ink" : "text-ink/40"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className="text-[10px] font-bold tracking-[0.2em] text-ink/40 hover:text-ink transition-all uppercase"
            >
              {lang}
            </button>

            <Link
              to="/contact"
              className="px-8 py-3 bg-brand text-paper text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-ink transition-all duration-700"
            >
              {t.nav.getOffer}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLanguage} className="p-2 text-xs font-bold uppercase">{lang}</button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-600 hover:text-brand transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-white border-b border-neutral-100"
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block px-4 py-3 rounded-xl text-base font-bold transition-colors",
                location.pathname === link.path ? "bg-neutral-50 text-brand" : "text-neutral-600"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center px-4 py-4 bg-brand text-white rounded-xl text-base font-bold"
          >
            {t.nav.getOffer}
          </Link>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
