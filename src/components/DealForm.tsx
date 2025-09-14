'use client'

import { useState } from 'react'
import { Deal, Store } from '@/types'

interface DealFormProps {
  deal?: Deal
  stores: Store[]
  onSubmit: (deal: Omit<Deal, 'id' | 'created_at' | 'updated_at'>) => void
  onCancel: () => void
}

export default function DealForm({ deal, stores, onSubmit, onCancel }: DealFormProps) {
  const [formData, setFormData] = useState({
    store_id: deal?.store_id || '',
    title: deal?.title || '',
    description: deal?.description || '',
    discount_percentage: deal?.discount_percentage || '',
    discount_amount: deal?.discount_amount || '',
    original_price: deal?.original_price || '',
    deal_price: deal?.deal_price || '',
    valid_from: deal?.valid_from ? deal.valid_from.split('T')[0] : '',
    valid_until: deal?.valid_until ? deal.valid_until.split('T')[0] : '',
    is_active: deal?.is_active ?? true,
    image_url: deal?.image_url || '',
    terms_conditions: deal?.terms_conditions || ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const submitData = {
      ...formData,
      store_id: formData.store_id,
      discount_percentage: formData.discount_percentage ? Number(formData.discount_percentage) : undefined,
      discount_amount: formData.discount_amount ? Number(formData.discount_amount) : undefined,
      original_price: formData.original_price ? Number(formData.original_price) : undefined,
      deal_price: formData.deal_price ? Number(formData.deal_price) : undefined,
      valid_from: new Date(formData.valid_from).toISOString(),
      valid_until: new Date(formData.valid_until).toISOString(),
      is_active: formData.is_active
    }
    
    onSubmit(submitData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">
        {deal ? 'Deal bearbeiten' : 'Neuen Deal erstellen'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="store_id" className="block text-sm font-medium text-gray-700 mb-1">
            Geschäft *
          </label>
          <select
            id="store_id"
            name="store_id"
            value={formData.store_id}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Geschäft auswählen</option>
            {stores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Titel *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Beschreibung *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="discount_percentage" className="block text-sm font-medium text-gray-700 mb-1">
              Rabatt in %
            </label>
            <input
              type="number"
              id="discount_percentage"
              name="discount_percentage"
              value={formData.discount_percentage}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="discount_amount" className="block text-sm font-medium text-gray-700 mb-1">
              Rabatt in €
            </label>
            <input
              type="number"
              id="discount_amount"
              name="discount_amount"
              value={formData.discount_amount}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="original_price" className="block text-sm font-medium text-gray-700 mb-1">
              Ursprünglicher Preis (€)
            </label>
            <input
              type="number"
              id="original_price"
              name="original_price"
              value={formData.original_price}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="deal_price" className="block text-sm font-medium text-gray-700 mb-1">
              Deal Preis (€)
            </label>
            <input
              type="number"
              id="deal_price"
              name="deal_price"
              value={formData.deal_price}
              onChange={handleChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="valid_from" className="block text-sm font-medium text-gray-700 mb-1">
              Gültig ab *
            </label>
            <input
              type="date"
              id="valid_from"
              name="valid_from"
              value={formData.valid_from}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="valid_until" className="block text-sm font-medium text-gray-700 mb-1">
              Gültig bis *
            </label>
            <input
              type="date"
              id="valid_until"
              name="valid_until"
              value={formData.valid_until}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-1">
            Bild URL
          </label>
          <input
            type="url"
            id="image_url"
            name="image_url"
            value={formData.image_url}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="terms_conditions" className="block text-sm font-medium text-gray-700 mb-1">
            AGB / Bedingungen
          </label>
          <textarea
            id="terms_conditions"
            name="terms_conditions"
            value={formData.terms_conditions}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="is_active"
            name="is_active"
            checked={formData.is_active}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">
            Deal ist aktiv
          </label>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {deal ? 'Aktualisieren' : 'Erstellen'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Abbrechen
          </button>
        </div>
      </form>
    </div>
  )
}
