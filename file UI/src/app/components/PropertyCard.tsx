import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { Property } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { formatVND } from '../utils/format';

interface PropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
  onSave?: (id: string) => void;
  isSaved?: boolean;
}

export default function PropertyCard({ property, onSelect, onSave, isSaved }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="relative" onClick={() => onSelect(property.id)}>
        <ImageWithFallback
          src={`https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop`}
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        {!property.available && (
          <div className="absolute top-2 left-2 px-3 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
            Đã cho thuê
          </div>
        )}
        {property.available && (
          <div className="absolute top-2 left-2 px-3 py-1 bg-green-600 text-white text-xs font-medium rounded-full">
            Còn trống
          </div>
        )}
        {onSave && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSave(property.id);
            }}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>
        )}
      </div>

      <div className="p-4" onClick={() => onSelect(property.id)}>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{property.title}</h3>
          <div className="text-right">
            <div className="text-xl font-bold text-blue-600">{formatVND(property.price)}</div>
            <div className="text-xs text-gray-500">/ tháng</div>
          </div>
        </div>

        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{property.location.address}, {property.location.city}</span>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-1" />
            <span>{property.bedrooms} phòng</span>
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-1" />
            <span>{property.bathrooms} WC</span>
          </div>
          <div className="flex items-center">
            <Square className="w-4 h-4 mr-1" />
            <span>{property.area} m²</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {property.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {amenity}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className="px-2 py-1 text-gray-500 text-xs">
              +{property.amenities.length - 3} khác
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
