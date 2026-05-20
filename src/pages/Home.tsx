import { ArrowRight, Smartphone, Zap, Code, ShieldCheck, ChevronRight, X, Calendar, Tag, Cpu, Globe, ExternalLink, ChevronLeft, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { translations } from "@/src/constants";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Project } from "../types";

const FLAGSHIP_QRMINI: Project = {
  id: "qrmini-flagship",
  title: "QRMINI Restaurant QR Menu System",
  link: "https://www.qrmini.com.tr",
  image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  description_tr: "Amiral Gemilerimizden Biri: QRMINI, dünyadaki restoran ve cafe hizmetlerinin getirdiği üst düzey beklentiler baz alınarak hazırlanmış, yeni nesil temassız QR menü sipariş ve otomasyon sistemidir. İnternet sitemiz olan www.qrmini.com.tr üzerinden de incelenebilecek olan platformumuz; dinamik mutfak bilgi akışı, garson panelleri ve yüksek hızlı mobil menü ekranlarıyla yeme-içme işletmelerinin dijital operasyonlarını mükemmelleştirir. Çalışma ekran görüntülerinin paylaşılabileceği, her lokasyona tam uyumlu ve üstün seo altyapısına sahip lider sistemimizdir.",
  description_en: "One of Our Crowning Flagships: QRMINI is an elite contactless digital QR ordering and restaurant automation system modeled on peak cafe and dining operations globally. Accessible on www.qrmini.com.tr, this platform boasts state-of-the-art kitchen sheets, waiter notification hooks, and ultra-high-speed mobile menus to optimize catering facilities. Designed with premium responsive displays and rigid indexing SEO standards.",
  technologies: ["React Enterprise", "Tailwind CSS", "Supabase DB", "Realtime WebSockets", "Progressive Web App", "International SEO Engine"],
  year: "2024",
  tag: "Dijital Amiral Gemisi",
  images: [
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80"
  ]
};

const Home = ({ lang }: { lang: "tr" | "en" }) => {
  const t = translations[lang];
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedProject]);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      
      const fetched = data || [];
      const parsed = fetched.map(p => {
        let imagesList: string[] = [];
        if (p.images) {
          if (Array.isArray(p.images)) {
            imagesList = p.images;
          } else if (typeof p.images === 'string') {
            try {
              imagesList = JSON.parse(p.images);
            } catch {
              imagesList = p.images.split(',').map((s: string) => s.trim()).filter(Boolean);
            }
          }
        }
        return {
          ...p,
          images: imagesList.length > 0 ? imagesList : [p.image || p.image_url]
        };
      });

      // Check if DB already has QRMINI (by checking link or ID)
      const hasDbQrmini = parsed.some(p => p.link === "https://www.qrmini.com.tr");
      
      // Filter out duplicate hardcoded QRMINI if it's already in DB under its own ID
      const filteredDb = parsed.filter(p => p.id !== 'qrmini-flagship');
      
      // Extract other flagships (either is_flagship column true or specific flagship tag)
      const flagships = filteredDb.filter(p => p.is_flagship === true || p.tag === "Dijital Amiral Gemisi");
      const standard = filteredDb.filter(p => !(p.is_flagship === true || p.tag === "Dijital Amiral Gemisi"));

      // Merge: main flagship fallback, custom database flagships, and standard projects, showing up to 6 on homepage
      const merged = [
        ...(hasDbQrmini ? [] : [FLAGSHIP_QRMINI]),
        ...flagships,
        ...standard
      ].slice(0, 6);

      setFeaturedProjects(merged);
    };
    fetchProjects();
  }, []);

  const services = [
    {
      title: t.services.flutter,
      desc: t.services.flutterDesc,
      icon: <Smartphone className="w-6 h-6 text-brand-accent transition-colors" />,
      tag: "Mobil Geliştirme",
      color: "from-black/[0.01] to-black/[0.03] hover:border-brand-accent/30",
      glowColor: "group-hover:bg-brand-accent/10"
    },
    {
      title: t.services.nextjs,
      desc: t.services.nextjsDesc,
      icon: <Code className="w-6 h-6 text-brand-accent transition-colors" />,
      tag: "Ön Yüz & Web",
      color: "from-black/[0.01] to-black/[0.03] hover:border-brand-accent/30",
      glowColor: "group-hover:bg-brand-accent/10"
    },
    {
      title: t.services.firebase,
      desc: t.services.firebaseDesc,
      icon: <ShieldCheck className="w-6 h-6 text-brand-accent transition-colors" />,
      tag: "Bulut & Veritabanı",
      color: "from-black/[0.01] to-black/[0.03] hover:border-brand-accent/30",
      glowColor: "group-hover:bg-brand-accent/10"
    },
    {
      title: t.services.seo,
      desc: t.services.seoDesc,
      icon: <Zap className="w-6 h-6 text-brand-accent transition-colors" />,
      tag: "SEO Optimizasyonu",
      color: "from-black/[0.01] to-black/[0.03] hover:border-brand-accent/30",
      glowColor: "group-hover:bg-brand-accent/10"
    }
  ];

  // If a project is selected, render its editorial detail view with absolute alignment,
  // integrated naturally without takeover so Header & Footer are wonderfully visible!
  if (selectedProject) {
    const projectImages = selectedProject.images && selectedProject.images.length > 0
      ? selectedProject.images
      : (selectedProject.image ? [selectedProject.image] : []);

    return (
      <div className="bg-paper pt-32 pb-48 selection:bg-brand selection:text-paper min-h-screen transition-all duration-500 animate-[fadeIn_0.5s_ease-out-east]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          
          {/* Top Breadcrumb Navigation & Smooth Return */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-black/5 pb-8">
            <button 
              onClick={() => {
                setSelectedProject(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-ink hover:text-brand-accent transition-all select-none self-start"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1.5 transition-transform text-brand-accent" />
              {lang === 'tr' ? "ANA SAYFAYA GERİ DÖN" : "RETURN TO HOME"}
            </button>
            <div className="text-[10px] uppercase font-mono tracking-widest text-black/40 flex items-center gap-2">
              <span>{lang === 'tr' ? "PROJE SAYFASI" : "PROJECT PORTRAIT"}</span>
              <span>/</span>
              <span className="text-brand-accent font-bold truncate max-w-[150px]">{selectedProject.title}</span>
            </div>
          </div>

          {/* Title & Category Badge Row */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-brand-accent text-white px-3 py-1.5 text-[9px] font-mono font-bold uppercase tracking-widest rounded-sm">
                {selectedProject.tag || (lang === 'tr' ? "Dijital Amiral Gemisi" : "Digital Flagship")}
              </span>
              <span className="bg-black/5 text-ink/75 px-3 py-1.5 text-[9px] font-mono font-bold tracking-widest rounded-sm">
                {selectedProject.year || "2024"}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight leading-tight text-ink">
              {selectedProject.title}
            </h1>
          </div>

          {/* Core Visual Banner Aspect Box [Aspect ratio stays perfectly 2:1 which matches 800x400 layout, aligned with logo container bounds] */}
          {/* "...en üste görseller mesela 800 - 400 px görsell slide olabilir..." */}
          <div className="w-full">
            <div className="aspect-[2/1] w-full bg-neutral-900 rounded-xl overflow-hidden relative border border-black/10 shadow-2xl group/slider">
              
              {/* Dynamic Images */}
              <div className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                  {projectImages.length > 0 ? (
                    <motion.img 
                      key={activeImageIdx}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4 }}
                      src={projectImages[activeImageIdx]} 
                      alt={`${selectedProject.title} mockup frame`}
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-white/11 font-serif italic text-3xl">
                      Simsekweb
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom black visual backdrop mask */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />

              {/* Slider Arrows if multiple image paths exist */}
              {projectImages.length > 1 && (
                <>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIdx(prev => prev === 0 ? projectImages.length - 1 : prev - 1);
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/55 hover:bg-black/95 text-white rounded-full p-2.5 transition-all hover:scale-110 active:scale-95 border border-white/15 backdrop-blur-md"
                    aria-label={lang === 'tr' ? "Önceki" : "Previous"}
                  >
                    <ChevronLeft className="w-5 h-5 text-brand-accent" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIdx(prev => prev === projectImages.length - 1 ? 0 : prev + 1);
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/55 hover:bg-black/95 text-white rounded-full p-2.5 transition-all hover:scale-110 active:scale-95 border border-white/15 backdrop-blur-md"
                    aria-label={lang === 'tr' ? "Sonraki" : "Next"}
                  >
                    <ChevronRight className="w-5 h-5 text-brand-accent" />
                  </button>
                </>
              )}

              {/* Top counter index overlay */}
              {projectImages.length > 1 && (
                <div className="absolute bottom-4 right-4 z-20 bg-black/65 text-white px-3 py-1.5 text-[9px] font-mono tracking-widest rounded backdrop-blur-sm border border-white/5 font-bold">
                  {activeImageIdx + 1} / {projectImages.length}
                </div>
              )}
            </div>

            {/* Thumbnail Navigation Indicators if slider activated */}
            {projectImages.length > 1 && (
              <div className="flex justify-center gap-2 mt-4 overflow-x-auto py-2 selection:bg-transparent" id="detailed-project-thumbnails" style={{ scrollbarWidth: 'none' }}>
                {projectImages.map((imgUrl, uIdx) => (
                  <button
                    key={uIdx}
                    onClick={() => setActiveImageIdx(uIdx)}
                    className={`w-16 h-10 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 relative ${
                      activeImageIdx === uIdx 
                        ? 'border-brand-accent scale-105 opacity-100 shadow-md' 
                        : 'border-black/5 opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dynamic Specs, Site Links & Information Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 items-start">
            
            {/* Left side column: Main Detailed Narrative text (8 span) */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent">
                  {lang === 'tr' ? "PROJE DETAYLARI VE VİZYONU" : "PROJECT OVERVIEW & SYSTEM HIGHLIGHTS"}
                </h3>
                <div className="w-20 h-[2px] bg-brand-accent" />
              </div>
              
              <div className="text-ink/85 text-base md:text-lg font-light leading-relaxed whitespace-pre-line border-l-2 border-brand-accent/20 pl-6 space-y-6">
                {lang === 'tr' ? selectedProject.description_tr : selectedProject.description_en}
              </div>
            </div>

            {/* Right side column: Sidebar Technical specs checklist card (4 span) */}
            <div className="lg:col-span-4 bg-black/[0.02] border border-black/5 rounded-2xl p-8 space-y-6">
              <div className="border-b border-black/5 pb-3">
                <h4 className="text-xs font-black uppercase tracking-widest text-ink">
                  {lang === 'tr' ? "PROJE VE SİSTEM ALTYAPISI" : "TECHNICAL METRICS"}
                </h4>
              </div>

              {/* Simple metrics */}
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-black/[0.03]">
                  <span className="text-black/45">{lang === 'tr' ? "Hizmet Segmenti" : "Service Segment"}</span>
                  <span className="font-bold text-ink">{selectedProject.tag || (lang === 'tr' ? "Kurumsal Çözüm" : "Enterprise Solution")}</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-black/[0.03]">
                  <span className="text-black/45">{lang === 'tr' ? "Yayına Alınış" : "Launch Year"}</span>
                  <span className="font-bold text-ink">{selectedProject.year || "2024"}</span>
                </div>
                {selectedProject.link && (
                  <div className="flex justify-between items-center text-xs py-1.5 border-b border-black/[0.03]">
                    <span className="text-black/45">{lang === 'tr' ? "Güvenli Alan Adı" : "Secure Domain"}</span>
                    <span className="font-mono text-brand-accent font-bold truncate max-w-[150px]" title={selectedProject.link}>
                      {selectedProject.link.replace('https://', '').replace('http://', '').replace('www.', '')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center text-xs py-1.5">
                  <span className="text-black/45">{lang === 'tr' ? "Geliştirici" : "Build Integrity"}</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Simsekweb
                  </span>
                </div>
              </div>

              {/* System Features list (Özellikleri) */}
              {selectedProject.technologies && selectedProject.technologies.length > 0 && (
                <div className="space-y-3 pt-3">
                  <div className="flex items-center gap-2 text-ink">
                    <Cpu className="w-4 h-4 text-brand-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{lang === 'tr' ? "SİSTEM ÖZELLİKLERİ" : "ARCHITECTURE FEATURES"}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] font-mono font-medium tracking-wide bg-white text-ink border border-black/5 px-2.5 py-1.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Outbound Link Section */}
              {selectedProject.link && (
                <div className="pt-4 border-t border-black/5">
                  <a 
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-brand text-paper hover:bg-neutral-800 text-white font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 shadow rounded-sm group/launch"
                  >
                    <Globe className="w-4 h-4 text-brand-accent" />
                    {lang === 'tr' ? "SİTEYİ GÖRÜNTÜLE" : "VISIT LIVE WEBPAGE"}
                    <ExternalLink className="w-3.5 h-3.5 group-hover/launch:translate-x-1 transition-transform" />
                  </a>
                </div>
              )}
            </div>

          </div>

          {/* Elegant Return Shortcuts Footer */}
          <div className="border-t border-black/5 pt-12 flex justify-center">
            <button 
              onClick={() => {
                setSelectedProject(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-10 py-5 bg-black/5 text-ink hover:bg-black hover:text-white transition-all text-xs font-bold uppercase tracking-widest rounded-lg"
            >
              {lang === 'tr' ? "← ANA SAYFAYA GERİ DÖN" : "← GET BACK TO HOME"}
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper transition-colors duration-700 relative overflow-x-hidden min-h-screen">
      
      {/* Dynamic Ambient Blur Orbs (Visual Energy / elegant unified soft tone) */}
      <div className="absolute top-20 left-1/10 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-1/10 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-brand/5 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 overflow-hidden border-b border-black/[0.03]">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-px h-full bg-black/[0.02]" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-black/[0.02]" />
          <div className="absolute top-1/3 left-0 w-full h-px bg-black/[0.02]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-4 group cursor-default inline-flex"
              >
                <div className="w-12 h-[2px] bg-brand-accent group-hover:w-20 transition-all duration-700" />
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-accent">
                  KURUMSAL DİJİTAL SİNERJİ • EST. 2007
                </span>
              </motion.div>
              
              <h1 className="text-5xl md:text-[7rem] font-serif font-bold tracking-tight leading-[0.95] text-ink">
                Dijital Dünyada<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 via-brand-accent to-neutral-700 block mt-2">
                  İz Bırakan Eserler.
                </span>
              </h1>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 pt-4">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-lg md:text-xl text-ink/65 font-light max-w-2xl leading-relaxed"
              >
                {t.hero.desc} İstanbul genelinde yüksek hızlı, üst seviye tasarımlı kurumsal platformlar ve mobil uygulamalar geliştiriyoruz.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-wrap items-center gap-4 shrink-0"
              >
                <Link 
                  to="/contact" 
                  className="group relative px-10 py-5 bg-black text-white hover:bg-brand-accent overflow-hidden transition-all duration-300 shadow-xl rounded"
                >
                  <span className="relative z-10 font-bold uppercase tracking-widest text-xs flex items-center gap-3">
                    {t.hero.ctaPrimary} <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </Link>
                <Link 
                  to="/references" 
                  className="px-8 py-5 border border-black/10 hover:border-black/40 text-black font-bold uppercase tracking-widest text-[10px] bg-white/40 backdrop-blur-md rounded hover:bg-white transition-all"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Core Stats Micro Dashboard (More Alive, Vibrant Section) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-black/[0.05]"
            id="hero-stats-strip"
          >
            {[
              { num: "20+", label: "Yıllık Tecrübe", color: "text-brand-accent" },
              { num: "150+", label: "Tamamlanan Proje", color: "text-brand-accent" },
              { num: "100%", label: "Müşteri Memnuniyeti", color: "text-brand-accent" },
              { num: "24/7", label: "Aktif Destek & Bakım", color: "text-brand-accent" }
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-white/40 backdrop-blur-md border border-black/[0.03] space-y-1.5 rounded-lg shadow-sm">
                <div className={`text-4xl font-serif font-black ${stat.color}`}>{stat.num}</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-ink/50">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section with Glowing Vibrant Cards */}
      <section className="py-32 px-4 border-b border-black/[0.03] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-8 sticky top-32">
             <div className="flex items-center gap-4">
                <div className="w-10 h-[2px] bg-brand-accent" />
                <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-accent">NELER YAPIYORUZ?</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-ink leading-tight">İşletmenizi Geleceğe Taşıyacak Teknolojiler.</h2>
             <p className="text-base md:text-lg text-ink/60 leading-relaxed font-light">
               Teknoloji dünyası sürekli yenileniyor. Biz de Simsekweb olarak en güncel, modern ve hızlı altyapılarla işinizi güçlendiriyoruz. Web sitelerinizi ve uygulamalarınızı en yüksek standartlarda üretiyoruz.
             </p>
             <div className="pt-4">
               <Link to="/services" className="group text-xs font-bold uppercase tracking-widest text-brand-accent inline-flex items-center gap-2 hover:gap-4 transition-all">
                  Tüm Servis Detaylarını İncele <ArrowRight className="w-4 h-4" />
               </Link>
             </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6" id="glowing-services-grid">
            {services.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className={`bg-white hover:bg-[#F3F4F6] p-8 border border-black/[0.05] rounded-xl flex flex-col justify-between h-[360px] transition-all duration-300 shadow-md group`}
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] uppercase font-bold tracking-widest px-3 py-1 bg-black/5 text-ink/65 rounded">
                      {service.tag}
                    </span>
                    <div className={`p-4 bg-black/5 hover:bg-black/10 rounded-lg transition-colors border border-black/5 shadow-sm group-hover:scale-110 duration-300`}>
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-bold transition-all text-ink">{service.title}</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-ink/65 group-hover:text-ink/90 transition-all">{service.desc}</p>
                  <div className="flex items-center gap-2 p-1 text-[10px] font-bold uppercase tracking-widest text-brand-accent opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Hizmeti İncele</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach Promo and SEO scale-up division */}
      <section className="py-24 bg-gradient-to-br from-neutral-900 to-black text-white px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[size:32px_32px]" />
        </div>
        
        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
               <span className="text-[9px] uppercase font-bold tracking-[0.4em] text-brand-accent">
                 {lang === 'tr' ? "KÜRESEL ETKİ & SINIRSIZ YAYILIM" : "GLOBAL IMPACT & LIMITLESS EXPANSION"}
               </span>
               <h2 className="text-4xl md:text-6xl font-serif font-bold italic leading-tight text-white">
                  {lang === 'tr' 
                    ? "“Uluslararası Arama Motoru Altyapısıyla Dünya Geneli Görünürlük.”" 
                    : "“Worldwide Traffic Optimization with International SEO Engineering.”"}
               </h2>
            </div>
            <p className="text-base md:text-lg text-white/60 font-light leading-relaxed">
               {lang === 'tr' 
                 ? "Entegre çok dilli SEO yapısı, optimize edilmiş JSON-LD yapılandırılmış veriler, canonical bağlantılar ve küresel CDN mimarisiyle, en prestijli kurumlar ve holdingler arama sonuçlarında en üst sırada yer alır."
                 : "Through dynamic multilingual content optimization, optimized Structured Schema JSON-LD metadata, canonical definitions, and global ultra-low-latency edge caching, enterprise networks and conglomerates dominate google indexing worldwide."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3" id="seo-zones-pills">
             {t.seoDivisions.map((division, i) => (
               <motion.div 
                key={i}
                whileHover={{ scale: 1.05, borderColor: "rgba(165, 146, 117, 0.5)" }}
                className="px-6 py-3.5 border border-white/10 hover:border-brand-accent bg-white/5 hover:bg-brand-accent/10 hover:text-brand-accent transition-all cursor-default rounded-md text-white/80"
               >
                 <span className="text-[10px] font-mono font-bold uppercase tracking-widest">{division}</span>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Featured Projects with prominent re-design and interactive Detail Modal */}
      <section className="py-32 px-4 bg-white" id="featured-references-space">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-black/10 pb-8">
            <div className="space-y-4">
               <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent">
                  <span className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-ping" /> SEÇKİN WEB ÇALIŞMALARIMIZ
               </div>
               <h2 className="text-4xl md:text-6xl font-serif font-bold text-ink">Dijital Amiral Gemilerimiz</h2>
            </div>
            <Link to="/references" className="text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all mb-2 text-brand-accent hover:underline underline-offset-4">
               TÜM PORTFÖYÜ GÖR <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Responsive Grid where cards open dynamic modal detail view */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {featuredProjects.map((proj, i) => (
              <div 
                key={proj.id || i}
                onClick={() => setSelectedProject(proj)}
                className="group cursor-pointer bg-neutral-50 border border-black/5 hover:border-black/20 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden relative rounded-lg"
                id={`featured-proj-card-${proj.id || i}`}
              >
                <div>
                  <div className="aspect-video bg-black/5 overflow-hidden relative">
                    {proj.image ? (
                      <img 
                        src={proj.image} 
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700" 
                        alt={proj.title} 
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-white/5 font-serif italic text-3xl">
                        Simsekweb
                      </div>
                    )}
                    
                    {/* Floating Info Pills */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-brand text-white px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest backdrop-blur-md bg-opacity-80 rounded-sm">
                        {proj.tag || "Kurumsal Web"}
                      </span>
                      {(proj.is_flagship || proj.tag === "Dijital Amiral Gemisi") && (
                        <span className="bg-amber-500 text-black px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-sm flex items-center gap-1 shadow-md">
                          <Award className="w-3 h-3 text-black" /> AMİRAL GEMİSİ
                        </span>
                      )}
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="bg-white text-ink px-3 py-1 text-[9px] font-mono font-bold tracking-widest rounded shadow-sm">
                        {proj.year || "2024"}
                      </span>
                    </div>

                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <span className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        Detaylı İncele ve Aç <ArrowRight className="w-4 h-4 animate-pulse" />
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-serif font-bold text-ink group-hover:text-brand-accent transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-ink/60 font-light leading-relaxed line-clamp-3">
                      {lang === 'tr' ? proj.description_tr : proj.description_en}
                    </p>
                  </div>
                </div>

                {/* Footer specs widget */}
                <div className="px-8 pb-8 pt-4 border-t border-black/[0.03] flex justify-between items-center bg-black/[0.01]">
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies && proj.technologies.slice(0, 2).map((tech, idx) => (
                      <span key={idx} className="text-[8px] font-mono font-bold uppercase tracking-widest px-2 py-1 bg-black/5 text-ink/75">
                        {tech}
                      </span>
                    ))}
                    {proj.technologies && proj.technologies.length > 2 && (
                      <span className="text-[8px] font-mono font-bold text-ink/30 px-2 py-1 bg-black/5">
                        +{proj.technologies.length - 2}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent group-hover:underline flex items-center gap-1">
                    İncele ↗
                  </span>
                </div>
              </div>
            ))}
            
            {featuredProjects.length === 0 && (
               <div className="col-span-full py-32 text-center border-2 border-dashed border-black/5 text-ink/20 italic font-light rounded-lg">
                  Referanslarımız yükleniyor...
               </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
