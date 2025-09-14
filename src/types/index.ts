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
  stores?: {
    name: string
  }
}

export interface StoreWithDeals extends Store {
  deals: Deal[]
}

