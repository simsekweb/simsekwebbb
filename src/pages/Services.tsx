import { Smartphone, Code, Database, Search, Zap, ArrowRight, Monitor, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { translations } from "@/src/constants";

const Services = ({ lang }: { lang: "tr" | "en" }) => {
  const t = translations[lang];
  const services = [
    {
      title: t.services.flutter,
      desc: t.services.flutterDesc,
      icon: <Smartphone className="w-8 h-8" />,
      features: lang === 'tr' 
        ? ["iOS & Android", "Yerel Performans", "API & Veri Güvenliği"] 
        : ["iOS & Android", "Native Performance", "API & Data Security"],
    },
    {
      title: t.services.nextjs,
      desc: t.services.nextjsDesc,
      icon: <Code className="w-8 h-8" />,
      features: lang === 'tr'
        ? ["React / Next.js", "Ultra Hızlı SSR/ISR", "Arama Motoru Uyumlu"]
        : ["React / Next.js", "Ultra Fast SSR/ISR", "SEO Optimized Architecture"],
    },
    {
      title: t.services.firebase,
      desc: t.services.firebaseDesc,
      icon: <Database className="w-8 h-8" />,
      features: lang === 'tr'
        ? ["Gerçek Zamanlı Veritabanı", "Ölçeklenebilir Altyapı", "Güvenli Mimari"]
        : ["Realtime Databases", "Cloud Infinite Scaling", "Secure Encrypted Streams"],
    },
    {
      title: t.services.seo,
      desc: t.services.seoDesc,
      icon: <Search className="w-8 h-8" />,
      features: lang === 'tr'
        ? ["Teknik SEO Denetimi", "Küresel Sıralama Dominansı", "İçerik Otomasyonu"]
        : ["Technical SEO Performance", "Global Rank Domination", "Semantic Content Engineering"],
    }
  ];

  return (
    <div className="bg-paper pt-32 pb-32 selection:bg-brand selection:text-paper transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-4xl space-y-12 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-px bg-ink" />
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-ink">
              {lang === 'tr' ? "Hizmet Yelpazesi" : "Our Services"}
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif font-bold tracking-tight text-ink"
          >
            {lang === 'tr' ? "Dijital Mimari." : "Digital Architecture."}
          </motion.h1>
          <p className="text-2xl text-ink/40 font-light leading-relaxed max-w-2xl">
            {lang === 'tr' 
              ? "Sadece kod yazmıyoruz; markanızın dijital dünyadaki kalıcı izini yüksek standartlı teknolojilerle tasarlıyoruz."
              : "We do not merely write code; we architect your permanent mark on the global digital field with extreme fidelity."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-1 px-1 bg-ink/5 transition-colors duration-700">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-16 bg-paper flex flex-col justify-between h-[500px] border-ink/5 hover:bg-ink hover:text-paper transition-colors duration-700 group"
            >
              <div className="space-y-8">
                <div className="w-16 h-16 flex items-center justify-center border border-ink/10 group-hover:border-paper/20 transition-all text-ink group-hover:text-paper">
                  {service.icon}
                </div>
                <h2 className="text-4xl font-serif font-bold text-ink group-hover:text-paper transition-colors duration-500">{service.title}</h2>
                <p className="text-ink/60 group-hover:text-paper/70 leading-relaxed max-w-sm transition-colors duration-500">{service.desc}</p>
              </div>
              
              <div className="grid grid-cols-1 gap-4 pt-8">
                 {service.features.map((f, idx) => (
                   <div key={idx} className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-widest text-ink group-hover:text-paper transition-all duration-500">
                      <div className="w-1.5 h-1.5 bg-ink group-hover:bg-paper rounded-full transition-colors duration-500" />
                      {f}
                   </div>
                 ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA */}
        <div className="mt-32 p-12 md:p-20 bg-brand text-paper text-center space-y-12 transition-colors duration-700">
            <h3 className="text-4xl md:text-6xl font-serif font-bold italic">
               {lang === 'tr' ? "Dönüşüme hazır mısınız?" : "Ready for exponential growth?"}
            </h3>
            <div className="flex justify-center">
              <Link to="/contact" className="group relative px-16 py-8 bg-paper text-ink overflow-hidden inline-flex items-center gap-4 transition-colors">
                 <div className="absolute inset-0 bg-brand translate-x-full group-hover:translate-x-0 transition-transform duration-500 opacity-10" />
                 <span className="relative z-10 font-bold uppercase tracking-[0.2em] text-xs">
                   {lang === 'tr' ? "Projeyi Başlat" : "Initiate Discovery"}
                 </span>
                 <ArrowRight className="w-5 h-5 relative z-10" />
              </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
