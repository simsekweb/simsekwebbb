import { Mail, MapPin, Phone, Instagram, Facebook, Twitter, Linkedin, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { translations } from "@/src/constants";

const Footer = ({ lang, logoUrl }: { lang: "tr" | "en"; logoUrl?: string }) => {
  const t = translations[lang];

  return (
    <footer className="bg-black text-white py-32 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-12">
            <Link to="/" className="flex items-center gap-3 group">
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="h-10 w-auto object-contain brightness-0 invert" />
              ) : (
                <div className="flex -space-x-1 group-hover:scale-105 transition-all duration-500">
                  <div className="w-6 h-6 bg-brand-accent" />
                  <div className="w-6 h-6 bg-white flex items-center justify-center text-black font-serif font-bold text-xs">S</div>
                  <div className="w-6 h-6 border border-white/10 bg-neutral-900" />
                </div>
              )}
              <span className="text-xl font-serif font-bold tracking-tighter text-white">SIMSEKWEB</span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs font-light">
              2007'den beri dijital dünyada işletmelerin en güvenilir partneri. Flutter mobil uygulama ve modern web uzmanlığı.
            </p>
            <div className="flex items-center gap-6">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-white/20 hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">Navigasyon</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/" className="text-white/60 hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-white transition-colors">{t.nav.services}</Link></li>
              <li><Link to="/references" className="text-white/60 hover:text-white transition-colors">{t.nav.references}</Link></li>
              <li><Link to="/contact" className="text-white/60 hover:text-white transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">Hizmetler</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/services" className="text-white/60 hover:text-white transition-colors">{t.services.flutter}</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-white transition-colors">{t.services.nextjs}</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-white transition-colors">{t.services.firebase}</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-white transition-colors">{t.services.seo}</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">İletişim</h4>
            <ul className="space-y-6 text-sm font-light">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-white/20 shrink-0" />
                <span className="text-white/60">Büyükçekmece, İstanbul, Türkiye</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-white/20 shrink-0" />
                <span className="text-white/60">+90 5XX XXX XX XX</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-white/20 shrink-0" />
                <span className="text-white/60">info@simsekweb.net</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Local SEO Textual List for Canonical Strength */}
        <div className="py-12 border-t border-white/5">
           <div className="flex flex-wrap gap-x-6 gap-y-3 opacity-30 hover:opacity-100 transition-opacity">
              {t.seoDivisions.map((city, i) => (
                <span key={i} className="text-[10px] uppercase font-bold tracking-widest cursor-default">
                  {city}
                </span>
              ))}
           </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-neutral-500 text-[10px] uppercase tracking-widest font-bold">
          <p>© 2026 Simsekweb Tasarım. Tüm hakları saklıdır.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">KVKK</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
