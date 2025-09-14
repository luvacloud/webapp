import { Store } from '@/types'
import Image from 'next/image'

interface StoreCardProps {
  store: Store
  onClick?: () => void
}

export default function StoreCard({ store, onClick }: StoreCardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer p-6"
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        {store.logo_url ? (
          <div className="w-16 h-16 relative flex-shrink-0">
            <Image
              src={store.logo_url}
              alt={`${store.name} Logo`}
              fill
              className="rounded-lg object-cover"
            />
          </div>
        ) : (
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-gray-500">
              {store.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {store.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {store.description}
          </p>
          <div className="mt-2 text-xs text-gray-500">
            <p>{store.address}</p>
            {store.phone && <p>📞 {store.phone}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

