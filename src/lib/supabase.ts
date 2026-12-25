import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://myiqlqecnlszotkygiqb.supabase.co';
const FALLBACK_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15aXFscWVjbmxzem90a3lnaXFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxOTc0MjIsImV4cCI6MjExMzc3MzQyMn0.lucCkBLNocalCVnBkRhuqj0Gw9XrMJmCubEZ1pVPndE';

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || FALLBACK_URL;
export const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || FALLBACK_ANON_KEY;

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const enquiryFunctionUrl = supabaseUrl.replace(/\/$/, '') + '/functions/v1/send-enquiry';
