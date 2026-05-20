/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/src/lib/supabase";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import Home from "@/src/pages/Home";
import Services from "@/src/pages/Services";
import References from "@/src/pages/References";
import Contact from "@/src/pages/Contact";
import Admin from "@/src/pages/Admin";
import WhatsappButton from "@/src/components/WhatsappButton";
import { SiteSettings } from "./types";

export default function App() {
  const [lang, setLang] = useState<"tr" | "en">("tr");
  const [theme, setTheme] = useState<string>("nova");
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    // Dynamically update document language tag for Google SEO Crawlers
    document.documentElement.setAttribute('lang', lang);

    // Dynamically manage canonical elements
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const currentLoc = window.location.origin + window.location.pathname;
    canonical.setAttribute('href', `${currentLoc}?lang=${lang}`);

    const fetchSettings = async () => {
      const { data } = await supabase.from('settings').select('*').single();
      if (data) {
        setSettings(data);
        if (data.theme) setTheme(data.theme);
        
        // Update SEO Metadata
        const title = lang === 'tr' ? data.seo_title_tr : data.seo_title_en;
        const desc = lang === 'tr' ? data.seo_desc_tr : data.seo_desc_en;
        if (title) document.title = title;
        if (desc) {
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute('content', desc);
        }
      } else {
        // Fallback default enterprise SEO titles
        if (lang === 'tr') {
          document.title = "Simsekweb | Kurumsal Web Mühendisliği & Global SEO";
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute('content', "Simsekweb ile holdingler ve küresel markalar için ultra hızlı Next.js, React ve Flutter platform çözümleri. Google dostu teknik SEO ile küresel görünürlük.");
        } else {
          document.title = "Simsekweb | Enterprise Web Engineering & Global SEO";
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute('content', "Elite custom-built Next.js architectures and high-performance cross-platform Flutter systems by Simsekweb with global rank optimization.");
        }
      }
    };
    fetchSettings();
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleLanguage = () => {
    setLang(prev => (prev === "tr" ? "en" : "tr"));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-paper transition-colors duration-700">
        <Navbar lang={lang} toggleLanguage={toggleLanguage} logoUrl={settings?.logo_url} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/services" element={<Services lang={lang} />} />
            <Route path="/references" element={<References lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/kontrol" element={<Admin lang={lang} toggleLanguage={toggleLanguage} theme={theme} setTheme={setTheme} onSettingsChange={(newSettings) => setSettings(newSettings)} />} />
          </Routes>
        </main>
        <Footer lang={lang} logoUrl={settings?.logo_url} />
        {settings && (
          <WhatsappButton 
            phone={settings.whatsapp_phone} 
            isEnabled={settings.whatsapp_enabled} 
          />
        )}
      </div>
    </Router>
  );
}

