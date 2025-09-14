import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types für unsere Datenbank-Tabellen
export interface Store {
  id: string
  name: string
  description: string
  address: string
  phone: string
  email: string
  website?: string
  logo_url?: string
  created_at: string
  updated_at: string
}

export interface Deal {
  id: string
  store_id: string
  title: string
  description: string
  discount_percentage?: number
  discount_amount?: number
  original_price?: number
  deal_price?: number
  valid_from: string
  valid_until: string
  is_active: boolean
  image_url?: string
  terms_conditions?: string
  created_at: string
  updated_at: string
}
