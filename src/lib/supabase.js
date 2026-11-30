import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('ไม่พบค่า VITE_SUPABASE_URL หรือ VITE_SUPABASE_PUBLISHABLE_KEY ในไฟล์ .env')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)