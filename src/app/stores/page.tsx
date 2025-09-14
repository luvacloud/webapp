'use client'

import { useState, useEffect } from 'react'
import { Store } from '@/types'
import StoreCard from '@/components/StoreCard'
import StoreForm from '@/components/StoreForm'
import Link from 'next/link'

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingStore, setEditingStore] = useState<Store | undefined>()

  useEffect(() => {
    fetchStores()
  }, [])

  const fetchStores = async () => {
    try {
      const response = await fetch('/api/stores')
      const data = await response.json()
      setStores(data)
    } catch (error) {
      console.error('Error fetching stores:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateStore = async (storeData: Omit<Store, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const response = await fetch('/api/stores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(storeData),
      })

      if (response.ok) {
        await fetchStores()
        setShowForm(false)
      }
    } catch (error) {
      console.error('Error creating store:', error)
    }
  }

  const handleUpdateStore = async (storeData: Omit<Store, 'id' | 'created_at' | 'updated_at'>) => {
    if (!editingStore) return

    try {
      const response = await fetch(`/api/stores/${editingStore.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(storeData),
      })

      if (response.ok) {
        await fetchStores()
        setShowForm(false)
        setEditingStore(undefined)
      }
    } catch (error) {
      console.error('Error updating store:', error)
    }
  }

  const handleDeleteStore = async (storeId: string) => {
    if (!confirm('Sind Sie sicher, dass Sie dieses Geschäft löschen möchten?')) {
      return
    }

    try {
      const response = await fetch(`/api/stores/${storeId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchStores()
      }
    } catch (error) {
      console.error('Error deleting store:', error)
    }
  }

  const handleEditStore = (store: Store) => {
    setEditingStore(store)
    setShowForm(true)
  }

  const handleCancelForm = () => {
    setShowForm(false)
    setEditingStore(undefined)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Geschäfte...</p>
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
              <Link href="/" className="text-blue-600 hover:text-blue-700">
                ← Zurück zur Startseite
              </Link>
              <h1 className="text-3xl font-bold text-gray-900 mt-2">Geschäfte verwalten</h1>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Neues Geschäft hinzufügen
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showForm ? (
          <div className="mb-8">
            <StoreForm
              store={editingStore}
              onSubmit={editingStore ? handleUpdateStore : handleCreateStore}
              onCancel={handleCancelForm}
            />
          </div>
        ) : null}

        {/* Geschäfte Liste */}
        <section>
          {stores.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stores.map((store) => (
                <div key={store.id} className="relative">
                  <Link href={`/stores/${store.id}`}>
                    <StoreCard store={store} />
                  </Link>
                  
                  {/* Action Buttons */}
                  <div className="absolute top-2 right-2 flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        handleEditStore(store)
                      }}
                      className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
                      title="Bearbeiten"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        handleDeleteStore(store.id)
                      }}
                      className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                      title="Löschen"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <p className="text-gray-500 mb-4">Noch keine Geschäfte registriert</p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Erstes Geschäft hinzufügen
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
