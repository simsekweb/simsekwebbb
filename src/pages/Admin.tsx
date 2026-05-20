import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Settings, Search, BarChart3, Globe, Shield, LogOut, Save, Plus, Database, Cpu, MessageCircle, Share2, Layout, Lock, Eye, EyeOff, Globe2, Trash2, Edit2, Link as LinkIcon, Camera, Award, Briefcase } from "lucide-react";
import { supabase } from "../lib/supabase";
import { Project, SiteSettings } from "../types";

const Admin = ({ lang = 'tr', toggleLanguage, theme: currentTheme, setTheme, onSettingsChange }: { lang?: "tr" | "en", toggleLanguage?: () => void, theme: string, setTheme: (val: string) => void, onSettingsChange?: (newVal: SiteSettings) => void }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  
  const [activeTab, setActiveTab] = useState("themes");
  const [settings, setSettings] = useState<SiteSettings>({
    logo_url: "",
    seo_title_tr: "",
    seo_title_en: "",
    seo_desc_tr: "",
    seo_desc_en: "",
    whatsapp_phone: "",
    whatsapp_enabled: true,
    social_instagram: "",
    social_twitter: "",
    social_linkedin: "",
    social_facebook: "",
    theme: "nova"
  });
  
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchSettings();
      fetchProjects();
    }
  }, [isAuthenticated]);

  const fetchSettings = async () => {
    const { data, error } = await supabase.from('settings').select('*').single();
    if (data) {
      setSettings(data);
      if (data.theme) setTheme(data.theme);
    } else if (error && (error.code === 'PGRST116' || error.message?.includes('0 rows'))) {
      // Self-healing: Auto install default settings row if table exists but has no data
      const defaultSettings = {
        id: 1,
        logo_url: "",
        seo_title_tr: "Simsekweb Tasarım | Dijital Çözümler",
        seo_title_en: "Simsekweb Design | Digital Solutions",
        seo_desc_tr: "Minimalist tasarım anlayışıyla işletmenizi dijital dünyada konumlandırıyoruz.",
        seo_desc_en: "We position your business in the digital world with a minimalist design approach.",
        whatsapp_phone: "905XXXXXXXXX",
        whatsapp_enabled: true,
        social_instagram: "",
        social_twitter: "",
        social_linkedin: "",
        social_facebook: "",
        theme: "nova"
      };
      await supabase.from('settings').insert(defaultSettings);
      setSettings(defaultSettings);
      if (defaultSettings.theme) setTheme(defaultSettings.theme);
    }
  };

  const fetchProjects = async () => {
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (data) {
      // If QRMINI is not present in the DB, self-heal migrate it into DB instantly so the admin can edit or manage it!
      const hasQrmini = data.some(p => p.link === "https://www.qrmini.com.tr");
      if (!hasQrmini) {
        const defaultFlagship = {
          title: "QRMINI Restaurant QR Menu System",
          link: "https://www.qrmini.com.tr",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
          description_tr: "Amiral Gemilerimizden Biri: QRMINI, dünyadaki restoran ve cafe hizmetlerinin getirdiği üst düzey beklentiler baz alınarak hazırlanmış, yeni nesil temassız QR menü sipariş ve otomasyon sistemidir. İnternet sitemiz olan www.qrmini.com.tr üzerinden de incelenebilecek olan platformumuz; dinamik mutfak bilgi akışı, garson panelleri ve yüksek hızlı mobil menü ekranlarıyla yeme-içme işletmelerinin dijital operasyonlarını mükemmelleştirir. Çalışma ekran görüntülerinin paylaşılabileceği, her lokasyona tam uyumlu ve üstün seo altyapısına sahip lider sistemimizdir.",
          description_en: "One of Our Crowning Flagships: QRMINI is an elite contactless digital QR ordering and restaurant automation system modeled on peak cafe and dining operations globally. Accessible on www.qrmini.com.tr, this platform boasts state-of-the-art kitchen sheets, waiter notification hooks, and ultra-high-speed mobile menus to optimize catering facilities. Designed with premium responsive displays and rigid indexing SEO standards.",
          technologies: ["React Enterprise", "Tailwind CSS", "Supabase DB", "Realtime WebSockets", "Progressive Web App", "International SEO Engine"],
          year: "2024",
          tag: "Dijital Amiral Gemisi",
          is_flagship: true,
          images: [
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80"
          ]
        };
        
        // Try inserting with all fields
        let { error } = await supabase.from('projects').insert(defaultFlagship);
        
        // If modern columns like is_flagship or images don't exist yet in their Supabase schema, retry stripping them
        if (error && (error.code === '42703' || error.message?.toLowerCase().includes('column'))) {
          const payload: any = { ...defaultFlagship };
          const errMsg = error.message?.toLowerCase() || '';
          if (errMsg.includes('is_flagship') || errMsg.includes('flagship')) {
            delete payload.is_flagship;
          }
          if (errMsg.includes('images')) {
            delete payload.images;
          }
          if (payload.is_flagship !== undefined || payload.images !== undefined) {
            const { is_flagship, images, ...bareProject } = payload;
            await supabase.from('projects').insert(bareProject);
          } else {
            const { is_flagship, images, ...bareProject } = defaultFlagship as any;
            await supabase.from('projects').insert(bareProject);
          }
        }
        
        // Fetch again to display the newly integrated project
        const refetched = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (refetched.data) {
          setProjects(refetched.data);
          return;
        }
      }
      setProjects(data);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data, error } = await supabase.from('admin_config').select('password').single();
      
      if (error) {
        // PCRST116 or empty rows means the table exists but has no record.
        if (error.code === 'PGRST116' || error.message?.includes('0 rows')) {
          if (password === 'admin123') {
            // Self-healing: Insert default admin credentials automatically on correct first login!
            const { error: insertError } = await supabase.from('admin_config').insert({ id: 1, password: 'admin123' });
            if (!insertError) {
              setIsAuthenticated(true);
              setLoginError("");
              return;
            } else {
              setLoginError(`Kayıt oluşturulamadı: ${insertError.message}`);
              return;
            }
          } else {
            setLoginError("Boş veritabanı için varsayılan şifre: admin123");
            return;
          }
        }
        
        setLoginError(`Bağlantı Hatası: ${error.message} (Kod: ${error.code})`);
        console.error(error);
        return;
      }
      
      if (data && data.password === password) {
        setIsAuthenticated(true);
        setLoginError("");
      } else {
        setLoginError("Geçersiz şifre.");
      }
    } catch (err: any) {
      setLoginError(`Beklenmedik bir hata oluştu: ${err.message || err}`);
    }
  };

  const [isDraggingLogo, setIsDraggingLogo] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.includes('image/')) {
      alert("Lütfen geçerli bir görsel yükleyin.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setSettings(prev => {
          const updated = { ...prev, logo_url: result };
          if (onSettingsChange) onSettingsChange(updated);
          return updated;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingLogo(true);
  };

  const handleDragLeave = () => {
    setIsDraggingLogo(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingLogo(false);
    
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.type.includes('image/')) {
      alert("Lütfen geçerli bir görsel yükleyin.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setSettings(prev => {
          const updated = { ...prev, logo_url: result };
          if (onSettingsChange) onSettingsChange(updated);
          return updated;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const saveSettings = async () => {
    setIsSaving(true);
    const { error } = await supabase.from('settings').upsert({ id: 1, ...settings });
    setIsSaving(false);
    if (!error) {
      alert("Ayarlar başarıyla güncellendi.");
      if (onSettingsChange) {
        onSettingsChange(settings);
      }
    } else {
      alert(`Güncelleme hatası: ${error.message}`);
    }
  };

  const updatePassword = async (newPass: string) => {
    const { error } = await supabase.from('admin_config').update({ password: newPass }).eq('id', 1);
    if (!error) alert("Şifre güncellendi.");
  };

  const handleProjectSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    
    setIsSaving(true);
    
    // First try standard upsert with all modern fields (including images and is_flagship)
    let { error } = await supabase.from('projects').upsert(editingProject);
    
    // If it fails due to column not existing (code 42703 or 'column' error messages), retry with fallback stripping
    if (error && (error.code === '42703' || error.message?.toLowerCase().includes('column'))) {
      console.warn("Supabase database schema mismatch detected. Retrying with stripped columns...", error.message);
      
      const payload: any = { ...editingProject };
      const errMsg = error.message?.toLowerCase() || '';
      
      // If it specifically mentions is_flagship or flagship, strip it
      if (errMsg.includes('is_flagship') || errMsg.includes('flagship')) {
        delete payload.is_flagship;
      }
      // If it specifically mentions images, strip it
      if (errMsg.includes('images')) {
        delete payload.images;
      }
      
      // If none was specified explicitly but there was a column error, strip both to guarantee compatibility
      if (payload.is_flagship !== undefined || payload.images !== undefined) {
        const { is_flagship, images, ...bareProject } = payload;
        const retryResult = await supabase.from('projects').upsert(bareProject);
        error = retryResult.error;
      } else {
        const { is_flagship, images, ...bareProject } = editingProject as any;
        const retryResult = await supabase.from('projects').upsert(bareProject);
        error = retryResult.error;
      }
    }
    
    setIsSaving(false);
    
    if (!error) {
      setEditingProject(null);
      fetchProjects();
    } else {
      alert("Hata / Save Error: " + error.message);
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm("Emin misiniz?")) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) fetchProjects();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-paper flex flex-col items-center justify-center p-6 md:p-12 transition-colors duration-700">
        <div className="w-full max-w-md mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-12 border border-black/5 shadow-2xl space-y-10 w-full"
            id="login-card-container"
          >
            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-3xl font-serif font-bold tracking-tight">Yönetim Girişi</h1>
              <p className="text-xs text-black/40 font-light italic uppercase tracking-widest">Sistem Kontrol Erişimi</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-black/40">Giriş Anahtarı</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-black/5 border-b-2 border-black/10 focus:border-black outline-none px-5 py-3 font-mono text-sm transition-all"
                    placeholder="••••••••"
                    id="admin-password-input"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black/20 hover:text-black transition-colors"
                    id="toggle-pass-visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {loginError && (
                  <p className="text-red-500 text-[10px] uppercase font-bold tracking-widest leading-relaxed mt-2">
                    {loginError}
                  </p>
                )}
              </div>

              <button 
                type="submit" 
                className="w-full py-5 bg-black text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-neutral-800 transition-all shadow-xl"
                id="login-submit-button"
              >
                Sistemi Başlat
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  const themes = [
    { id: 'nova', name: 'Nova', desc: 'Siyah Kırık Gri Minimalist', colors: ['bg-black', 'bg-[#F3F4F6]'] },
    { id: 'vital', name: 'Vital', desc: 'Canlı & Profesyonel', colors: ['bg-[#4f46e5]', 'bg-[#ffffff]'] },
    { id: 'aura', name: 'Aura', desc: 'Modern Kurumsal Mavi', colors: ['bg-[#00aeef]', 'bg-[#f8fafc]'] },
    { id: 'monolith', name: 'Monolith', desc: 'Dark Industrial Tech', colors: ['bg-[#e31e24]', 'bg-[#1a1a1a]'] },
  ];

  const adm_t = {
    tr: {
      hub_title: "KÖK KONTROL MERKEZİ v2.7",
      panel: "Panel.",
      update_btn: "Sistemi Güncelle",
      updating: "Kaydediliyor...",
      logout_btn: "Çıkış",
      tab_themes: "Görsel Tasarım & Tema",
      tab_projects: "Portföy & Referanslar",
      tab_seo: "SEO ve Arama Motoru",
      tab_social: "Sosyal Medya & İletişim",
      tab_security: "Sistem ve Şifre"
    },
    en: {
      hub_title: "ROOT CONTROL CENTER v2.7",
      panel: "Control Hub.",
      update_btn: "Update Core System",
      updating: "Saving Configuration...",
      logout_btn: "Lock Access",
      tab_themes: "Branding & Visual Themes",
      tab_projects: "References Portfolio Library",
      tab_seo: "SEO & Search Engines",
      tab_social: "Social Media & Networks",
      tab_security: "Security Credentials"
    }
  }[lang];

  return (
    <div className="min-h-screen bg-white pt-24 pb-32 px-4 md:px-8 selection:bg-brand selection:text-paper">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b-2 border-black pb-12">
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-black/40 font-bold text-[10px] uppercase tracking-[0.4em]">
                <Shield className="w-4 h-4" /> {adm_t.hub_title}
             </div>
             <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter">{adm_t.panel}</h1>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            {toggleLanguage && (
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-3 px-8 py-5 border-2 border-black hover:bg-black hover:text-white transition-all text-xs font-bold uppercase tracking-widest text-brand-accent hover:border-black"
              >
                <Globe className="w-5 h-5" /> {lang === 'tr' ? "ENGLISH" : "TÜRKÇE"}
              </button>
            )}
            <button 
              onClick={saveSettings}
              disabled={isSaving}
              className="flex items-center gap-3 px-10 py-5 bg-black text-white hover:bg-neutral-800 transition-all text-xs font-bold uppercase tracking-widest shadow-2xl disabled:opacity-50"
            >
              <Save className="w-5 h-5" /> {isSaving ? adm_t.updating : adm_t.update_btn}
            </button>
            <button 
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center gap-3 px-10 py-5 border-2 border-black hover:bg-black hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
            >
              <LogOut className="w-5 h-5" /> {adm_t.logout_btn}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-20">
          {/* Sidebar */}
          <div className="space-y-2">
            {[
              { id: "themes", name: adm_t.tab_themes, icon: <Layout className="w-4 h-4" /> },
              { id: "projects", name: adm_t.tab_projects, icon: <Briefcase className="w-4 h-4" /> },
              { id: "seo", name: adm_t.tab_seo, icon: <Search className="w-4 h-4" /> },
              { id: "communication", name: adm_t.tab_social, icon: <Globe2 className="w-4 h-4" /> },
              { id: "security", name: adm_t.tab_security, icon: <Lock className="w-4 h-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-8 py-6 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                  ? "bg-black text-white shadow-xl" 
                  : "text-black/40 hover:text-black hover:bg-black/5"
                }`}
              >
                <div className="flex items-center gap-4">{tab.icon} {tab.name}</div>
                {activeTab === tab.id && <motion.div layoutId="dot" className="w-1.5 h-1.5 bg-brand-accent rounded-full" />}
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="min-h-[600px]">
            {activeTab === "themes" && (
              <div className="space-y-16">
                <div>
                   <h2 className="text-4xl font-serif font-bold italic">Tema & Atmosfer Yönetimi</h2>
                   <p className="text-xs text-black/40 font-bold uppercase tracking-widest mt-1">Kurumsal Kimlik Ayarları ve Dijital Atmosfer Yapılandırması</p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                  {/* Brand Logo & Media Manager Suite */}
                  <div className="p-10 border border-black/10 bg-neutral-50 rounded-xl space-y-8">
                    <div className="flex items-center gap-3 border-b border-black/5 pb-4">
                      <Camera className="w-5 h-5 text-brand-accent" />
                      <div>
                        <h3 className="font-serif font-bold text-xl">Marka Logosu</h3>
                        <p className="text-[9px] uppercase font-bold tracking-widest text-black/40">PNG, SVG veya Şeffaf Arka Planlı Marka Görseli</p>
                      </div>
                    </div>

                    {/* Drag-and-Drop Area */}
                    <div 
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => document.getElementById('logo-file-input')?.click()}
                      className={`border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition-all duration-300 ${
                        isDraggingLogo 
                          ? 'border-brand-accent bg-brand-accent/5' 
                          : 'border-black/10 hover:border-black/20 bg-white hover:shadow-md'
                      }`}
                    >
                      <input 
                        type="file" 
                        id="logo-file-input" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleLogoUpload} 
                      />
                      <div className="space-y-4">
                        <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mx-auto transition-transform group-hover:scale-110">
                          <Plus className="w-6 h-6 text-brand-accent" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold uppercase tracking-wider">PNG Logo Sürükleyin veya Seçin</p>
                          <p className="text-[10px] text-black/40">Dosyayı buraya bırakarak doğrudan sisteme yükleyebilirsiniz</p>
                        </div>
                      </div>
                    </div>

                    {/* Live Branding Contrast Simulator */}
                    {settings.logo_url ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-black/40">ZEMİN KONTRAST TESTİ (LIGHT / DARK SİMÜLASYONU)</span>
                          <button 
                            type="button"
                            onClick={() => {
                              setSettings(prev => {
                                const updated = { ...prev, logo_url: "" };
                                if (onSettingsChange) onSettingsChange(updated);
                                return updated;
                              });
                            }}
                            className="text-[9px] font-bold uppercase tracking-widest text-red-500 hover:underline"
                          >
                            Temizle & Sıfırla
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 rounded-xl overflow-hidden h-32 border border-black/5 shadow-inner">
                          {/* Light Background Simulator */}
                          <div className="bg-[#F3F4F6] p-4 flex flex-col justify-between items-center relative">
                            <span className="absolute top-2 left-2 text-[8px] font-mono font-bold text-black/20 uppercase tracking-widest">Kırık Gri Açık</span>
                            <div className="flex-grow flex items-center justify-center pt-2">
                              <img src={settings.logo_url} alt="Logo Light Test" className="max-h-12 w-auto object-contain" />
                            </div>
                            <span className="text-[8px] font-bold text-black/40 tracking-wider">OKUNUR</span>
                          </div>

                          {/* Dark Background Simulator */}
                          <div className="bg-neutral-900 p-4 flex flex-col justify-between items-center relative">
                            <span className="absolute top-2 left-2 text-[8px] font-mono font-bold text-white/20 uppercase tracking-widest">Koyu Zemin</span>
                            <div className="flex-grow flex items-center justify-center pt-2">
                              <img src={settings.logo_url} alt="Logo Dark Test" className="max-h-12 w-auto object-contain brightness-0 invert" />
                            </div>
                            <span className="text-[8px] font-bold text-white/40 tracking-wider">OTOMATİK BRIGHTNESS</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 bg-amber-500/5 border border-amber-500/20 text-[10px] leading-relaxed text-amber-800 rounded-lg">
                        <span className="font-bold">Öneri:</span> PNG veya şeffaf arka planlı bir logo yükleyerek, sitenizin en üst seviye kurumsal holding kimliğine bürünmesini sağlayabilirsiniz. Yüklenen logo anında tüm sayfalarda (Navbar ve Footer dâhil) güncellenir.
                      </div>
                    )}

                    {/* Fallback URL Input */}
                    <div className="space-y-2 border-t border-black/5 pt-6">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-black/50 block">Ya da Harici Web Görsel Linki</label>
                      <input 
                        type="text" 
                        value={settings.logo_url} 
                        onChange={e => {
                          setSettings(prev => {
                            const updated = { ...prev, logo_url: e.target.value };
                            if (onSettingsChange) onSettingsChange(updated);
                            return updated;
                          });
                        }}
                        placeholder="https://kurum-web-sitesi.com/assets/logo.png"
                        className="w-full bg-white border border-black/10 rounded px-4 py-3 text-xs outline-none font-mono focus:border-brand-accent transition-all"
                      />
                    </div>
                  </div>

                  {/* Themes Selection Area */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-black/5 pb-4">
                      <Layout className="w-5 h-5 text-brand-accent" />
                      <div>
                        <h3 className="font-serif font-bold text-xl">Renk & Atmosfer Seçimi</h3>
                        <p className="text-[9px] uppercase font-bold tracking-widest text-black/40">SİSTEM TEMASI SEÇİLİ RENK PALETİNİ AKTİF EDER</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {themes.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setTheme(t.id);
                            setSettings({ ...settings, theme: t.id });
                          }}
                          className={`p-8 border rounded-lg text-left space-y-4 transition-all group ${
                            settings.theme === t.id 
                              ? 'border-black bg-black text-white shadow-lg scale-[1.02]' 
                              : 'border-black/5 bg-[#FAFAFA] hover:border-black/20'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex gap-2">
                              <div className={`w-6 h-6 rounded-full ${t.colors[0]} border border-white/20`} />
                              <div className={`w-6 h-6 rounded-full ${t.colors[1]} border border-black/10`} />
                            </div>
                            {settings.theme === t.id && (
                              <span className="px-2.5 py-1 bg-brand-accent text-white text-[7px] font-mono font-bold uppercase tracking-widest rounded">
                                SEÇİLİ TEMA
                              </span>
                            )}
                          </div>
                          <div>
                            <h4 className="font-serif font-bold text-lg">{t.name}</h4>
                            <p className={`text-[9px] uppercase font-bold tracking-widest mt-1 ${settings.theme === t.id ? 'text-white/40' : 'text-black/40'}`}>
                              {t.desc}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "projects" && (
              <div className="space-y-12">
                <div className="flex justify-between items-center">
                  <h2 className="text-4xl font-serif font-bold italic">Portföy Kütüphanesi</h2>
                  <button 
                    onClick={() => setEditingProject({ title: "", link: "", image: "", images: [], description_tr: "", description_en: "", technologies: [], year: "2024", tag: "Web Tasarım", is_flagship: false })}
                    className="flex items-center gap-3 px-8 py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest"
                  >
                    <Plus className="w-5 h-5" /> Yeni Proje
                  </button>
                </div>

                {editingProject ? (
                  <form onSubmit={handleProjectSave} className="space-y-12 p-12 border-2 border-black bg-white shadow-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-6">
                        <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-black/40 border-b pb-4">Genel Bilgiler</h3>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase">Proje Başlığı</label>
                          <input type="text" value={editingProject.title || ""} onChange={e => setEditingProject({...editingProject, title: e.target.value})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-medium text-xl" placeholder="denizcilikakademisi.com" />
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase">Proje Linki</label>
                          <input type="text" value={editingProject.link || ""} onChange={e => setEditingProject({...editingProject, link: e.target.value})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-medium" placeholder="https://..." />
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase text-black/50 block">Ana Görsel (Kapak Resmi)</label>
                          
                          {editingProject.image ? (
                            <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-black/10 group">
                              <img src={editingProject.image} className="w-full h-full object-cover" alt="Main cover" />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                <button 
                                  type="button" 
                                  onClick={() => {
                                    const input = document.createElement('input');
                                    input.type = 'file';
                                    input.accept = 'image/*';
                                    input.onchange = (e: any) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        const r = new FileReader();
                                        r.onload = (ev) => {
                                          if (ev.target?.result) {
                                            setEditingProject(prev => prev ? { ...prev, image: ev.target?.result as string } : null);
                                          }
                                        };
                                        r.readAsDataURL(file);
                                      }
                                    };
                                    input.click();
                                  }}
                                  className="px-4 py-2 bg-black/75 hover:bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-md transition-all shadow-md"
                                >
                                  Görseli Değiştir
                                </button>
                                <button 
                                  type="button" 
                                  onClick={() => setEditingProject({ ...editingProject, image: "" })}
                                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-md transition-all shadow-md"
                                >
                                  Görseli Kaldır
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div 
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.onchange = (e: any) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const r = new FileReader();
                                    r.onload = (ev) => {
                                      if (ev.target?.result) {
                                        setEditingProject(prev => prev ? { ...prev, image: ev.target?.result as string } : null);
                                      }
                                    };
                                    r.readAsDataURL(file);
                                  }
                                };
                                input.click();
                              }}
                              className="border-2 border-dashed border-black/10 hover:border-black/20 rounded-lg p-8 text-center cursor-pointer bg-neutral-50 hover:bg-white transition-all flex flex-col items-center justify-center gap-2"
                            >
                              <Camera className="w-8 h-8 text-black/30" />
                              <span className="text-xs font-bold uppercase tracking-wider text-black/50">Kapak Resmi Yükle</span>
                              <span className="text-[9px] text-black/30">PNG veya JPEG • Görsel Seç veya Sürükle</span>
                            </div>
                          )}
                          <input 
                            type="text" 
                            value={editingProject.image || ""} 
                            onChange={e => setEditingProject({...editingProject, image: e.target.value})} 
                            className="w-full border-b border-black/10 focus:border-black outline-none py-2 text-[10px] font-mono text-neutral-450" 
                            placeholder="Veya harici bir görsel bağlantı adresi (URL) belirtin" 
                          />
                        </div>

                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase text-black/50 block">Slayt Görselleri (Slayt Resimleri Kütüphanesi)</label>
                          
                          <div className="grid grid-cols-4 gap-3">
                            {(Array.isArray(editingProject.images) ? editingProject.images : []).map((slideUrl, idx) => (
                              <div key={idx} className="relative aspect-video rounded-md overflow-hidden bg-neutral-100 border border-black/10 group">
                                <img src={slideUrl} className="w-full h-full object-cover" alt={`Slide ${idx + 1}`} />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updated = [...(editingProject.images || [])];
                                    updated.splice(idx, 1);
                                    setEditingProject({ ...editingProject, images: updated });
                                  }}
                                  className="absolute inset-0 bg-red-650/90 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-md bg-red-600/80"
                                  title="Slaytı Kaldır"
                                >
                                  <Trash2 className="w-4 h-4 text-white" />
                                </button>
                              </div>
                            ))}
                            
                            <button
                              type="button"
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.multiple = true;
                                input.onchange = (e: any) => {
                                  const files = e.target.files;
                                  if (files) {
                                    Array.from(files).forEach((file: any) => {
                                      const r = new FileReader();
                                      r.onload = (ev) => {
                                        if (ev.target?.result) {
                                          setEditingProject(prev => {
                                            if (!prev) return null;
                                            const currentImages = Array.isArray(prev.images) ? prev.images : [];
                                            return {
                                              ...prev,
                                              images: [...currentImages, ev.target?.result as string]
                                            };
                                          });
                                        }
                                      };
                                      r.readAsDataURL(file);
                                    });
                                  }
                                };
                                input.click();
                              }}
                              className="aspect-video rounded-md border-2 border-dashed border-black/10 hover:border-black/20 flex flex-col items-center justify-center bg-neutral-50 hover:bg-white transition-all text-black/40 hover:text-black"
                            >
                              <Plus className="w-4 h-4 text-brand-accent mb-1" />
                              <span className="text-[7px] font-bold uppercase tracking-widest">Slayt Ekle</span>
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                           <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase">Yıl</label>
                             <input type="text" value={editingProject.year || ""} onChange={e => setEditingProject({...editingProject, year: e.target.value})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-medium" />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase">Kategori</label>
                             <input type="text" value={editingProject.tag || ""} onChange={e => setEditingProject({...editingProject, tag: e.target.value})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-medium" />
                           </div>
                        </div>

                        {/* Amiral Gemisi Toggle Switch */}
                        <div className="p-4 bg-amber-500/5 hover:bg-amber-500/10 border border-brand-accent/20 rounded-xl flex items-center justify-between transition-colors gap-4">
                          <div className="space-y-1">
                            <div className="text-[10px] font-bold text-black font-sans tracking-widest uppercase flex items-center gap-1.5">
                              <Award className="w-4 h-4 text-brand-accent" />
                              <span>Dijital Amiral Gemisi (Flagship)</span>
                            </div>
                            <p className="text-[9px] text-neutral-500 font-sans">Bu projeyi en seçkin amiral gemisi olarak ana sayfada ve referanslarda en üstte vurgulayın.</p>
                          </div>
                          
                          <label className="relative inline-flex items-center cursor-pointer select-none font-sans">
                            <input 
                              type="checkbox" 
                              checked={!!editingProject.is_flagship} 
                              onChange={e => setEditingProject({...editingProject, is_flagship: e.target.checked})} 
                              className="sr-only peer" 
                            />
                            <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-accent"></div>
                          </label>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-black/40 border-b pb-4">İçerik & Detaylar</h3>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase">Açıklama (TR)</label>
                          <textarea rows={3} value={editingProject.description_tr || ""} onChange={e => setEditingProject({...editingProject, description_tr: e.target.value})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-light text-sm resize-none"></textarea>
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase">Açıklama (EN)</label>
                          <textarea rows={3} value={editingProject.description_en || ""} onChange={e => setEditingProject({...editingProject, description_en: e.target.value})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-light text-sm resize-none"></textarea>
                        </div>
                        <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase">Kullanılan Teknolojiler (Virgülle Ayırın)</label>
                          <input type="text" value={(editingProject.technologies || []).join(", ")} onChange={e => setEditingProject({...editingProject, technologies: e.target.value.split(",").map(i => i.trim())})} className="w-full border-b-2 border-black/10 focus:border-black outline-none py-3 font-mono text-xs" placeholder="React, Supabase, Tailwind, Node.js" />
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 pt-8">
                       <button type="submit" className="flex-grow py-5 bg-black text-white text-xs font-bold uppercase tracking-widest">Projeyi Kaydet</button>
                       <button type="button" onClick={() => setEditingProject(null)} className="px-12 py-5 border border-black text-xs font-bold uppercase tracking-widest text-black/40 hover:text-black">İptal</button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 gap-1">
                    {projects.map((proj) => (
                      <div key={proj.id} className="p-8 border border-black/5 flex justify-between items-center group hover:bg-black hover:text-white transition-all">
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-12 bg-black/5 overflow-hidden border border-black/10">
                              {proj.image && <img src={proj.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0" alt="" />}
                           </div>
                           <div className="space-y-1">
                             <div className="flex items-center gap-2.5 flex-wrap">
                               <h4 className="text-xl font-serif font-bold italic text-ink group-hover:text-white transition-colors duration-300">{proj.title}</h4>
                               {(proj.is_flagship || proj.tag === "Dijital Amiral Gemisi") && (
                                 <span className="inline-flex items-center gap-1 bg-amber-500/15 text-amber-600 group-hover:bg-amber-500 group-hover:text-black px-2 py-0.5 text-[8px] font-mono font-bold uppercase tracking-widest rounded-sm transition-all">
                                   <Award className="w-2.5 h-2.5 text-amber-500 group-hover:text-black" /> AMİRAL GEMİSİ
                                 </span>
                               )}
                             </div>
                             <p className="text-[10px] font-bold uppercase tracking-widest text-ink/40 group-hover:text-white/60 transition-colors duration-300">{proj.tag} • {proj.year}</p>
                           </div>
                        </div>
                        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all">
                           <button onClick={() => setEditingProject(proj)} className="p-3 bg-white/10 hover:bg-white/20"><Edit2 className="w-4 h-4" /></button>
                           <button onClick={() => proj.id && deleteProject(proj.id)} className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    ))}
                    {projects.length === 0 && (
                      <div className="py-32 text-center border-2 border-dashed border-black/5 text-black/20 italic font-light">Henüz hiç proje eklenmemiş.</div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === "seo" && (
              <div className="space-y-16">
                 <h2 className="text-4xl font-serif font-bold italic">Küresel SEO ve Çok Dilli Veri Yapılandırması</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-10">
                       <h3 className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-600">
                          <Globe className="w-4 h-4" /> Türkçe SEO Yapılandırması
                       </h3>
                       <div className="space-y-6">
                          <div className="space-y-3">
                             <label className="text-[10px] font-bold uppercase text-black/40">Sekme Başlığı / SEO Title (TR)</label>
                             <input type="text" value={settings.seo_title_tr} onChange={e => setSettings({...settings, seo_title_tr: e.target.value})} className="w-full bg-black/5 border-l-4 border-black px-6 py-4 font-medium outline-none focus:bg-white transition-all" />
                          </div>
                          <div className="space-y-3">
                             <label className="text-[10px] font-bold uppercase text-black/40">Site Açıklaması / Description (TR)</label>
                             <textarea rows={5} value={settings.seo_desc_tr} onChange={e => setSettings({...settings, seo_desc_tr: e.target.value})} className="w-full bg-black/5 border-l-4 border-black px-6 py-4 font-light text-sm outline-none focus:bg-white transition-all resize-none"></textarea>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-10">
                       <h3 className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-600">
                          <Globe className="w-4 h-4" /> İngilizce SEO Yapılandırması
                       </h3>
                       <div className="space-y-6">
                          <div className="space-y-3">
                             <label className="text-[10px] font-bold uppercase text-black/40">Sekme Başlığı / SEO Title (EN)</label>
                             <input type="text" value={settings.seo_title_en} onChange={e => setSettings({...settings, seo_title_en: e.target.value})} className="w-full bg-black/5 border-l-4 border-black px-6 py-4 font-medium outline-none focus:bg-white transition-all" />
                          </div>
                          <div className="space-y-3">
                             <label className="text-[10px] font-bold uppercase text-black/40">Site Açıklaması / Description (EN)</label>
                             <textarea rows={5} value={settings.seo_desc_en} onChange={e => setSettings({...settings, seo_desc_en: e.target.value})} className="w-full bg-black/5 border-l-4 border-black px-6 py-4 font-light text-sm outline-none focus:bg-white transition-all resize-none"></textarea>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === "communication" && (
              <div className="space-y-16">
                 <h2 className="text-4xl font-serif font-bold italic">İletişim & Sosyal Medya</h2>
                 
                 <div className="space-y-10">
                    <div className="p-12 border-2 border-black bg-black/[0.01] flex flex-col md:flex-row justify-between items-center gap-8">
                       <div className="space-y-3 max-w-md">
                          <div className="flex items-center gap-2 text-[#25D366]">
                             <MessageCircle className="w-5 h-5 fill-current" />
                             <span className="text-[10px] font-bold uppercase">WhatsApp Servis Durumu</span>
                          </div>
                          <h3 className="text-2xl font-serif font-bold">Yüzen İletişim Butonu</h3>
                          <p className="text-sm font-light text-black/40 leading-relaxed">Web sitesinin sağ alt köşesinde WhatsApp ikonunu gösterir. Müşterileriniz tek tıkla size ulaşabilir.</p>
                       </div>
                       <button 
                         onClick={() => setSettings({...settings, whatsapp_enabled: !settings.whatsapp_enabled})}
                         className={`px-12 py-5 text-[10px] font-bold uppercase tracking-widest transition-all ${settings.whatsapp_enabled ? 'bg-[#25D366] text-white shadow-xl' : 'bg-black/5 text-black/40'}`}
                       >
                          {settings.whatsapp_enabled ? 'KAPAT' : 'AÇ'}
                       </button>
                    </div>

                    <div className="space-y-3 max-w-md">
                       <label className="text-[10px] font-bold uppercase text-black/40">WhatsApp No (Ülke Kodlu, Örn: 905XXXXXXXXX)</label>
                       <input type="text" value={settings.whatsapp_phone} onChange={e => setSettings({...settings, whatsapp_phone: e.target.value})} placeholder="905321234567" className="w-full bg-black/5 border-b-2 border-black px-6 py-4 font-mono text-2xl tracking-widest" />
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t">
                    {['instagram', 'twitter', 'linkedin', 'facebook'].map(plat => (
                      <div key={plat} className="space-y-3">
                         <div className="flex items-center gap-3">
                            <Share2 className="w-4 h-4 text-black/40" />
                            <label className="text-[10px] font-bold uppercase text-black/40">{plat} URL</label>
                         </div>
                         <input 
                           type="text" 
                           value={(settings as any)[`social_${plat}`]} 
                           onChange={e => setSettings({...settings, [`social_${plat}`]: e.target.value} as any)} 
                           className="w-full bg-black/[0.02] border-b border-black/10 px-0 py-3 focus:border-black outline-none transition-all" 
                           placeholder={`https://${plat}.com/simsekweb`}
                          />
                      </div>
                    ))}
                 </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-12">
                 <h2 className="text-4xl font-serif font-bold italic">Sistem Güvenliği</h2>
                 <div className="max-w-md space-y-10 p-12 border border-black/5">
                    <div className="space-y-4">
                       <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center">
                          <Lock className="w-6 h-6" />
                       </div>
                       <h3 className="text-xl font-serif font-bold">Admin Şifresini Değiştir</h3>
                       <p className="text-xs text-black/40 font-light leading-relaxed italic">Şifre değişikliğinden sonra mevcut oturumunuz devam eder ancak yeni girişler yeni şifre ile yapılmalıdır.</p>
                    </div>
                    <div className="space-y-6">
                       <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase text-black/40">Yeni Şifre</label>
                          <input 
                            type="password" 
                            className="w-full bg-black/5 border-b-2 border-black px-6 py-4 font-mono transition-all outline-none focus:bg-white" 
                            placeholder="••••••••"
                            id="new_admin_pass"
                          />
                       </div>
                       <button 
                         onClick={() => {
                           const el = document.getElementById('new_admin_pass') as HTMLInputElement;
                           if (el.value.length < 6) return alert("Şifre en az 6 karakter olmalı.");
                           updatePassword(el.value);
                           el.value = "";
                         }}
                         className="w-full py-5 bg-black text-white text-xs font-bold uppercase tracking-widest shadow-xl"
                       >
                          Şifreyi Güncelle
                       </button>
                    </div>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;

