'use client'

import { useState, useEffect } from 'react'
import { Store, Deal } from '@/types'
import StoreCard from '@/components/StoreCard'
import DealCard from '@/components/DealCard'
import Link from 'next/link'

export default function Home() {
  const [stores, setStores] = useState<Store[]>([])
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [storesResponse, dealsResponse] = await Promise.all([
          fetch('/api/stores'),
          fetch('/api/deals')
        ])

        const storesData = await storesResponse.json()
        const dealsData = await dealsResponse.json()

        setStores(storesData)
        setDeals(dealsData)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Daten...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Luva</h1>
              <p className="text-gray-600">Deals & Gutscheine für lokale Geschäfte</p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/stores"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Geschäfte verwalten
              </Link>
              <Link
                href="/deals"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Deals verwalten
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Aktuelle Deals */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Aktuelle Deals</h2>
            <Link
              href="/deals"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Alle Deals anzeigen →
            </Link>
          </div>
          
          {deals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deals.slice(0, 6).map((deal) => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  storeName={deal.stores?.name}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <p className="text-gray-500">Noch keine Deals verfügbar</p>
              <Link
                href="/deals"
                className="text-blue-600 hover:text-blue-700 font-medium mt-2 inline-block"
              >
                Ersten Deal erstellen
              </Link>
            </div>
          )}
        </section>

        {/* Lokale Geschäfte */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Lokale Geschäfte</h2>
            <Link
              href="/stores"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Alle Geschäfte anzeigen →
            </Link>
          </div>
          
          {stores.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stores.slice(0, 6).map((store) => (
                <Link key={store.id} href={`/stores/${store.id}`}>
                  <StoreCard store={store} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <p className="text-gray-500">Noch keine Geschäfte registriert</p>
              <Link
                href="/stores"
                className="text-blue-600 hover:text-blue-700 font-medium mt-2 inline-block"
              >
                Erstes Geschäft hinzufügen
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}