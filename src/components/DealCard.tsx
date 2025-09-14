import { Deal } from '@/types'
import Image from 'next/image'

interface DealCardProps {
  deal: Deal
  storeName?: string
  onClick?: () => void
}

export default function DealCard({ deal, storeName, onClick }: DealCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('de-DE')
  }

  const getDiscountText = () => {
    if (deal.discount_percentage) {
      return `${deal.discount_percentage}% Rabatt`
    }
    if (deal.discount_amount) {
      return `${formatPrice(deal.discount_amount)} Rabatt`
    }
    if (deal.original_price && deal.deal_price) {
      const savings = deal.original_price - deal.deal_price
      return `Spare ${formatPrice(savings)}`
    }
    return 'Sonderangebot'
  }

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      {deal.image_url && (
        <div className="w-full h-48 relative">
          <Image
            src={deal.image_url}
            alt={deal.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      <div className="p-4">
        {storeName && (
          <p className="text-sm text-gray-500 mb-1">{storeName}</p>
        )}
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {deal.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {deal.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {deal.original_price && deal.deal_price && (
              <>
                <span className="text-lg font-bold text-green-600">
                  {formatPrice(deal.deal_price)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(deal.original_price)}
                </span>
              </>
            )}
          </div>
          
          <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {getDiscountText()}
          </span>
        </div>
        
        <div className="text-xs text-gray-500">
          <p>Gültig bis: {formatDate(deal.valid_until)}</p>
        </div>
        
        {!deal.is_active && (
          <div className="mt-2 bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
            Nicht mehr aktiv
          </div>
        )}
      </div>
    </div>
  )
}
