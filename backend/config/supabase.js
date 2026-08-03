import { createClient } from '@supabase/supabase-js';
import { WebSocket } from 'ws';
import { env } from './env.js';

if (!globalThis.WebSocket) {
  globalThis.WebSocket = WebSocket;
}

const createSupabaseClient = (url, key) => {
  if (!url || !key) {
    const missing = [];
    if (!url) missing.push('SUPABASE_URL');
    if (!key) missing.push('SUPABASE_ANON_KEY');

    console.error(`[supabase] Unable to initialize Supabase client. Missing: ${missing.join(', ')}`);
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

export const supabase = createSupabaseClient(env.supabaseUrl, env.supabaseAnonKey);
export const serviceSupabase = createSupabaseClient(env.supabaseUrl, env.supabaseServiceRoleKey) ?? supabase;
