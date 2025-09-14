'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { StoreWithDeals } from '@/types'
import DealCard from '@/components/DealCard'
import Link from 'next/link'
import Image from 'next/image'

export default function StoreDetailPage() {
  const params = useParams()
  const [store, setStore] = useState<StoreWithDeals | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchStore()
    }
  }, [params.id])

  const fetchStore = async () => {
    try {
      const response = await fetch(`/api/stores/${params.id}`)
      const data = await response.json()
      setStore(data)
    } catch (error) {
      console.error('Error fetching store:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Geschäft...</p>
        </div>
      </div>
    )
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Geschäft nicht gefunden</p>
          <Link href="/stores" className="text-blue-600 hover:text-blue-700 mt-2 inline-block">
            Zurück zu den Geschäften
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <Link href="/stores" className="text-blue-600 hover:text-blue-700">
              ← Zurück zu den Geschäften
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Geschäft Info */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-start space-x-6">
            {store.logo_url ? (
              <div className="w-24 h-24 relative flex-shrink-0">
                <Image
                  src={store.logo_url}
                  alt={`${store.name} Logo`}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
            ) : (
              <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-bold text-gray-500">
                  {store.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{store.name}</h1>
              <p className="text-gray-600 mb-4">{store.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-600">{store.address}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Kontakt</h3>
                  <p className="text-gray-600">📞 {store.phone}</p>
                  <p className="text-gray-600">✉️ {store.email}</p>
                  {store.website && (
                    <p className="text-gray-600">
                      🌐 <a href={store.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                        {store.website}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deals */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Aktuelle Deals ({store.deals?.length || 0})
            </h2>
            <Link
              href="/deals"
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
            >
              Neuen Deal erstellen
            </Link>
          </div>
          
          {store.deals && store.deals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {store.deals.map((deal) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  storeName={store.name}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <p className="text-gray-500 mb-4">Noch keine Deals für dieses Geschäft</p>
              <Link
                href="/deals"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Ersten Deal erstellen
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
