import { X, MapPin, Bed, Bath, Square, Calendar, Mail, Phone } from 'lucide-react';
import { Property, mockUsers } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { formatVND } from '../utils/format';

interface PropertyDetailsProps {
  property: Property;
  onClose: () => void;
  userRole: 'student' | 'landlord' | null;
}

export default function PropertyDetails({ property, onClose, userRole }: PropertyDetailsProps) {
  const landlord = mockUsers.find((u) => u.id === property.landlordId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">{property.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop"
            alt={property.title}
            className="w-full h-96 object-cover rounded-lg mb-6"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="md:col-span-2">
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {property.type === 'room' ? 'Phòng trọ' : property.type === 'apartment' ? 'Căn hộ' : 'Studio'}
                      </span>
                      <span
                        className={`px-3 py-1 text-sm font-medium rounded-full ${
                          property.available
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {property.available ? 'Còn trống' : 'Đã cho thuê'}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-5 h-5 mr-2" />
                      <span>
                        {property.location.address}, {property.location.city}
                      </span>
                    </div>
                    {property.available && (
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-5 h-5 mr-2" />
                        <span>Có thể dọn vào từ {property.availableFrom}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">
                      {formatVND(property.price)}
                    </div>
                    <div className="text-sm text-gray-500">/ tháng</div>
                  </div>
                </div>

                <div className="flex items-center space-x-6 py-4 border-y border-gray-200">
                  <div className="flex items-center text-gray-700">
                    <Bed className="w-5 h-5 mr-2" />
                    <span>{property.bedrooms} phòng ngủ</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Bath className="w-5 h-5 mr-2" />
                    <span>{property.bathrooms} WC</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Square className="w-5 h-5 mr-2" />
                    <span>{property.area} m²</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Mô tả</h3>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Tiện nghi</h3>
                <div className="grid grid-cols-2 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center px-4 py-2 bg-gray-50 rounded-lg"
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Liên hệ chủ trọ</h3>
                {landlord && (
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {landlord.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{landlord.name}</div>
                        <div className="text-sm text-gray-500">Chủ trọ</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail className="w-4 h-4 mr-2" />
                        <span>{landlord.email}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="w-4 h-4 mr-2" />
                        <span>{landlord.phone}</span>
                      </div>
                    </div>
                  </div>
                )}

                {userRole === 'student' && property.available && (
                  <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Liên hệ chủ trọ
                  </button>
                )}

                {!userRole && (
                  <div className="text-center text-sm text-gray-500">
                    Đăng nhập để liên hệ chủ trọ
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
