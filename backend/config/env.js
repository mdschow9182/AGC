import { fileURLToPath } from 'node:url';
import path from 'node:path';
import dotenv from 'dotenv';
import process from 'node:process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });

const resolvedSupabaseUrl = process.env.SUPABASE_URL || '';
const resolvedSupabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';

console.log(`[env] Loaded .env from: ${envPath}`);
console.log(`[env] SUPABASE_URL loaded: ${resolvedSupabaseUrl ? 'Yes' : 'No'}`);
console.log(`[env] SUPABASE_ANON_KEY loaded: ${resolvedSupabaseAnonKey ? 'Yes' : 'No'}`);

if (!resolvedSupabaseUrl || !resolvedSupabaseAnonKey) {
  const missing = [];
  if (!resolvedSupabaseUrl) missing.push('SUPABASE_URL');
  if (!resolvedSupabaseAnonKey) missing.push('SUPABASE_ANON_KEY');

  console.error(`[env] Missing required Supabase environment variable(s): ${missing.join(', ')}`);
}

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || 'development',
  supabaseUrl: resolvedSupabaseUrl,
  supabaseAnonKey: resolvedSupabaseAnonKey,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:8080',
  mongoUri: process.env.MONGODB_URI || '',
};