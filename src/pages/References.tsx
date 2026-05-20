import { ArrowRight, ExternalLink, X, Calendar, Tag, Cpu, Globe, ChevronLeft, ChevronRight, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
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

const References = ({ lang }: { lang: "tr" | "en" }) => {
  const t = translations[lang];
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("Tümü");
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

      // Merge: main flagship fallback, custom database flagships and standard projects
      const merged = [
        ...(hasDbQrmini ? [] : [FLAGSHIP_QRMINI]),
        ...flagships,
        ...standard
      ];
      setProjects(merged);
    };
    fetchProjects();
  }, []);

  // Extract unique categories (tags) for filtering
  const filters = ["Tümü", ...Array.from(new Set(projects.map(p => p.tag || "Kurumsal Web")))];

  const filteredProjects = activeFilter === "Tümü" 
    ? projects 
    : projects.filter(p => (p.tag || "Kurumsal Web") === activeFilter);

  // Full-Page Immersive Reference Detailed View Swapping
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
              {lang === 'tr' ? "TÜM REFERANSLARA GERİ DÖN" : "RETURN TO ALL PROJECTS"}
            </button>
            <div className="text-[10px] uppercase font-mono tracking-widest text-black/40 flex items-center gap-2">
              <span>{lang === 'tr' ? "REFERANS DETAYLARI" : "PROJECT DETAILS"}</span>
              <span>/</span>
              <span className="text-brand-accent font-bold truncate max-w-[150px]">{selectedProject.title}</span>
            </div>
          </div>

          {/* Project Editorial Branding Header */}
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
                    <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-white/15 font-serif italic text-3xl">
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
          {/* "...altida aciklama .. site bilgisi linki olabilir. site özelikleride..." */}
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
              {lang === 'tr' ? "← REFERANSLARA GERİ DÖN" : "← BACK TO ALL PORTFOLIO"}
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper pt-32 pb-48 selection:bg-brand selection:text-paper transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="max-w-4xl space-y-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-px bg-brand-accent h-[2px]" />
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-accent">
              {lang === 'tr' ? "SEÇKİN REFERANSLAR" : "ELITE PORTFOLIO"}
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-serif font-bold tracking-tight text-ink"
          >
            {lang === 'tr' ? <>Düşlenen Dijital <br />Başyapıtlar.</> : <>Envisioned Digital <br />Masterpieces.</>}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-ink/50 font-light leading-relaxed max-w-3xl"
          >
            {lang === 'tr' 
              ? "Sadece kod yazmıyoruz; işletmenizin vizyonuna yakışır, en modern teknolojilerle örülü ve üst seviye tasarıma sahip yaşayan platformlar inşa ediyoruz. Projeleri tıklayarak detaylı inceleyebilirsiniz."
              : "We do not merely write lines of code; we craft premium, high-integrity digital experiences worthy of your vision, powered by modern technologies. Click any project to explore details."}
          </motion.p>
        </div>

        {/* Dynamic Category/Filter Pill Selector */}
        {projects.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-2.5 mb-16 border-b border-black/5 pb-8"
            id="category-filters-container"
          >
            {filters.map((filter, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all rounded-full ${
                  activeFilter === filter 
                    ? "bg-brand text-paper shadow-lg scale-102" 
                    : "bg-black/[0.03] text-ink/60 hover:text-ink hover:bg-black/[0.07]"
                }`}
              >
                {filter === "Tümü" && lang === 'en' ? "All" : filter}
              </button>
            ))}
          </motion.div>
        )}

        {/* Re-designed Dynamic Visible Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12" id="portfolio-references-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.5 }}
                key={project.id || i}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-white border border-black/5 hover:border-black/20 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden relative"
                id={`project-card-${project.id || i}`}
              >
                <div>
                  {/* Hover Image Zoom Frame */}
                  <div className="aspect-video bg-black/5 overflow-hidden relative border-b border-black/5">
                    {project.image ? (
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-white/10 font-serif italic text-3xl">
                        Simsekweb
                      </div>
                    )}
                    
                    {/* Floating pill indicators */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-brand text-white px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest backdrop-blur-md bg-opacity-80 rounded-sm">
                        {project.tag || "Corporate"}
                      </span>
                      {(project.is_flagship || project.tag === "Dijital Amiral Gemisi") && (
                        <span className="bg-amber-500 text-black px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-sm flex items-center gap-1 shadow-md">
                          <Award className="w-3 h-3 text-black" /> AMİRAL GEMİSİ
                        </span>
                      )}
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="bg-white/80 text-ink px-3 py-1.5 text-[9px] font-mono font-bold tracking-widest backdrop-blur-sm rounded-sm">
                        {project.year || "2024"}
                      </span>
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <span className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        {lang === 'tr' ? "Projeyi Detaylı İncele" : "Explore Project Details"} <ArrowRight className="w-4 h-4 animate-pulse" />
                      </span>
                    </div>
                  </div>

                  {/* Info Frame */}
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-serif font-bold text-ink group-hover:text-brand-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink/50 font-light leading-relaxed line-clamp-3">
                      {lang === 'tr' ? project.description_tr : project.description_en}
                    </p>
                  </div>
                </div>

                {/* Footer Badges & Triggers */}
                <div className="px-8 pb-8 pt-4 border-t border-black/[0.03] flex justify-between items-center bg-black/[0.01]">
                  <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                    {project.technologies && project.technologies.slice(0, 2).map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="text-[8px] font-mono font-bold uppercase tracking-widest px-2 py-1 bg-black/5 text-ink/70 rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies && project.technologies.length > 2 && (
                      <span className="text-[8px] font-mono font-bold tracking-widest px-2 py-1 bg-black/5 text-ink/40">
                        +{project.technologies.length - 2}
                      </span>
                    )}
                  </div>
                  
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent group-hover:underline underline-offset-4 flex items-center gap-1.5">
                    {lang === 'tr' ? "İncele" : "Explore"} ↗
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="col-span-full py-40 text-center border-2 border-dashed border-ink/5 text-ink/30 italic font-light font-serif">
              {lang === 'tr' ? "Bu kategoride henüz çalışma eklenmemiş veya kütüphane yükleniyor..." : "No items listed in this segment yet..."}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default References;
