export interface Project {
  id?: string;
  title: string;
  link: string;
  image: string;
  images?: string[];
  description_tr: string;
  description_en: string;
  technologies: string[];
  year: string;
  tag: string;
  is_flagship?: boolean;
}

export interface SiteSettings {
  logo_url: string;
  seo_title_tr: string;
  seo_title_en: string;
  seo_desc_tr: string;
  seo_desc_en: string;
  whatsapp_phone: string;
  whatsapp_enabled: boolean;
  social_instagram: string;
  social_twitter: string;
  social_linkedin: string;
  social_facebook: string;
  theme: string;
}
