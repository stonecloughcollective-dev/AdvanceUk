import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://frjlojvvixtgcqhimyri.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZyamxvanZ2aXh0Z2NxaGlteXJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4MTEwOTMsImV4cCI6MjA3OTM4NzA5M30.-dnNFA7FRjDFSeTBJW1FS63fbsO7k3ddkm2D21_y7E8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type SupabaseSupporter = {
  id: number;
  name: string;
  email: string;
  village: string;
  priority_issue: string;
  support_type: string;
  source: string;
  created_at: string;
};
