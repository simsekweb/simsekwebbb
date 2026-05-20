import { createClient } from '@supabase/supabase-js';

const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

function getSupabaseUrlFromKey(anonKey: string): string | null {
  try {
    const parts = anonKey.split('.');
    if (parts.length < 2) return null;
    const payloadBase64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonStr = typeof window !== 'undefined'
      ? atob(payloadBase64)
      : Buffer.from(payloadBase64, 'base64').toString();
    const payload = JSON.parse(jsonStr);
    if (payload && payload.ref) {
      return `https://${payload.ref}.supabase.co`;
    }
  } catch (e) {
    console.error('Error decoding project ref from anon key:', e);
  }
  return null;
}

let rawUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
// Robust cleansing helper: extract pure host up to supabase.co or clean any trailing paths / slash
if (rawUrl) {
  // If user entered /rest/v1 at the end, clean it up
  rawUrl = rawUrl.replace(/\/rest\/v1\/?$/, "");
  // Trim trailing slashes
  rawUrl = rawUrl.replace(/\/+$/, "");
}

// Reconstruct correct URL from JWT anon key if possible, falling back to clean original URL
const supabaseUrl = getSupabaseUrlFromKey(supabaseAnonKey) || rawUrl;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase configuration missing. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment settings.");
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co', 
  supabaseAnonKey || 'placeholder'
);
