import { Mail, MapPin, Phone, Send, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { translations } from "@/src/constants";

const Contact = ({ lang }: { lang: "tr" | "en" }) => {
  const t = translations[lang];

  return (
    <div className="bg-paper pt-32 pb-32 selection:bg-brand selection:text-paper min-h-screen transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Left Column - Info */}
          <div className="space-y-20">
            <div className="space-y-12">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-px bg-ink" />
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-ink">
                  {lang === 'tr' ? "İletişime Geçin" : "GET IN TOUCH"}
                </span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-6xl md:text-8xl font-serif font-bold tracking-tight text-ink"
              >
                {lang === 'tr' ? <>Geleceği <br /> Konuşalım.</> : <>Let's Outline <br /> the Future.</>}
              </motion.h1>
              <p className="text-2xl text-ink/40 font-light leading-relaxed max-w-xl">
                 {lang === 'tr' 
                   ? "İstanbul'daki premium merkezimizden tüm dünyaya yüksek hızlı kurumsal teknoloji altyapıları sunuyoruz."
                   : "Providing bleeding-edge technology frameworks from our premium Turkey tech hub to global targets."}
              </p>
            </div>

            <div className="space-y-12 divide-y divide-ink/5">
               <div className="pt-0 py-10 space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-ink/20">
                    {lang === 'tr' ? "HQ Ofisimiz" : "HQ Office"}
                  </span>
                  <p className="text-xl font-serif font-bold italic text-ink">Istanbul, Turkey</p>
               </div>
               <div className="py-10 space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-ink/20">
                    {lang === 'tr' ? "Direkt İrtibat" : "Direct Dial"}
                  </span>
                  <p className="text-xl font-serif font-bold italic text-ink">+90 532 000 00 00</p>
               </div>
               <div className="py-10 space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-ink/20">E-Posta</span>
                  <p className="text-xl font-serif font-bold italic text-ink">hello@simsekweb.net</p>
               </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative">
             <div className="p-12 md:p-20 border border-ink/5 bg-ink/[0.01] space-y-12">
                <h2 className="text-4xl font-serif font-bold tracking-tight italic text-ink">
                  {lang === 'tr' ? "Ücretsiz Teklif Alın" : "Inquire Consultation"}
                </h2>
                
                <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-ink/40">
                            {lang === 'tr' ? "Adınız" : "Full Name"}
                          </label>
                          <input type="text" className="w-full bg-transparent border-b border-ink/10 focus:border-ink outline-none py-4 transition-colors font-medium text-ink text-sm" placeholder={lang === 'tr' ? "Erkan Şimşek" : "Jonathan Doe"} />
                       </div>
                       <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-ink/40">E-Posta</label>
                          <input type="email" className="w-full bg-transparent border-b border-ink/10 focus:border-ink outline-none py-4 transition-colors font-medium text-ink text-sm" placeholder="hello@company.com" />
                       </div>
                    </div>

                    <div className="space-y-3">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-ink/40">
                         {lang === 'tr' ? "Seçenekler" : "Service Stream"}
                       </label>
                       <select className="w-full bg-transparent border-b border-ink/10 focus:border-ink outline-none py-4 transition-colors font-medium appearance-none cursor-pointer text-ink text-sm">
                          {lang === 'tr' ? (
                            <>
                              <option className="text-black">Kurumsal Web Sitesi</option>
                              <option className="text-black">E-Ticaret Sistemleri</option>
                              <option className="text-black">Özel Tasarım Web Siteleri</option>
                              <option className="text-black">Flutter Enterprise Mobil Uygulama</option>
                              <option className="text-black">Next.js Web Mimari / React</option>
                              <option className="text-black">Uluslararası SEO & Skalalama</option>
                              <option className="text-black">Sistem Mimari & Bulut Güvenliği</option>
                            </>
                          ) : (
                            <>
                              <option className="text-black">Corporate Web Engineering</option>
                              <option className="text-black">Enterprise E-Commerce Systems</option>
                              <option className="text-black">Tailored Custom-Design Websites</option>
                              <option className="text-black">Flutter Enterprise Mobile System</option>
                              <option className="text-black">Next.js Web / React Architecture</option>
                              <option className="text-black">Global SEO & Search Positioning</option>
                              <option className="text-black">Cloud Microservices & Safe Integration</option>
                            </>
                          )}
                       </select>
                    </div>

                    <div className="space-y-3">
                       <label className="text-[10px] font-bold uppercase tracking-widest text-ink/40">
                         {lang === 'tr' ? "Detaylar" : "Inquiry Description"}
                       </label>
                       <textarea rows={4} className="w-full bg-transparent border-b border-ink/10 focus:border-ink outline-none py-4 transition-colors font-medium resize-none text-ink text-sm" placeholder={lang === 'tr' ? "Ortak hayalinizden ve hedeflerden bahsedin..." : "Provide context about goals, scale, and timelines..."}></textarea>
                    </div>

                    <button className="w-full group relative px-12 py-8 bg-brand text-paper overflow-hidden flex items-center justify-center gap-4 transition-all hover:shadow-2xl">
                       <div className="absolute inset-x-0 bottom-0 h-0 group-hover:h-full bg-ink opacity-10 transition-all duration-500" />
                       <span className="relative z-10 font-bold uppercase tracking-[0.2em] text-xs">
                         {lang === 'tr' ? "Teklif İsteğini Gönder" : "Transmit Inquiry Request"}
                       </span>
                       <Send className="w-4 h-4 relative z-10 animate-pulse" />
                    </button>
                </form>
             </div>

             {/* Aesthetic floating decoration */}
             <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand flex items-center justify-center text-paper font-serif italic text-4xl shadow-2xl hidden md:flex">
                S
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
