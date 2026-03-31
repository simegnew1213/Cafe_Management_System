import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'http://localhost:54321'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key-here'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Database configuration
export const DB_CONFIG = {
  name: 'cafe_management',
  password: 'Dagi@12',
  host: 'localhost',
  port: 5432,
  user: 'postgres' // default PostgreSQL user
}