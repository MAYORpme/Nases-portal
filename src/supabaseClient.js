import { createClient } from "@supabase/supabase-js";

// These two values come from your Supabase project:
// Project Settings → API → Project URL / anon (publishable) key.
// The anon/publishable key is SAFE to keep here and ship to the browser —
// real protection comes from the Row Level Security rules set up in
// supabase/schema.sql, not from hiding this key.
//
// NEVER put the "service_role" / secret key in this file or anywhere
// in frontend code — that key bypasses all security rules.

const SUPABASE_URL = "https://aqrluubxiciypqjgppou.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_IRhQXLRqHf-_-Qjfi7RPhQ_GNJPh0I-";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
