import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ 
      status: "ok", 
      time: new Date().toISOString(),
      vite_url_defined: !!process.env.VITE_SUPABASE_URL,
      vite_url: process.env.VITE_SUPABASE_URL ? `${process.env.VITE_SUPABASE_URL.substring(0, 15)}...` : null,
      vite_key_defined: !!process.env.VITE_SUPABASE_ANON_KEY,
    });
  });

  // Example API for settings (to be connected with Supabase later)
  app.get("/api/settings", (req: Request, res: Response) => {
    res.json({
      siteName: "Simsekweb Tasarım",
      seoTitle: "Simsekweb Tasarım | Kurumsal Web Tasarım & SEO",
      seoDescription: "2007'den beri kurumsal web tasarım, e-ticaret, logo ve SEO çözümleri sunan profesyonel dijital ajans.",
      keywords: "Büyükçekmece Web Tasarım, İstanbul Web Tasarım, E-ticaret Sistemleri, Logo Tasarımı, SEO Alt Yapısı"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
