import { createClient } from "@supabase/supabase-js";

import { supabaseConfig } from "@/lib/site";

export function createSupabase() {
  return createClient(supabaseConfig.url, supabaseConfig.anonKey);
}
