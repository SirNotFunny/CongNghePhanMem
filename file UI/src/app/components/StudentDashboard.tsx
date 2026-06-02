import { Heart, MessageSquare, FileText } from 'lucide-react';
import { Property, Contract, Bill, mockProperties, mockContracts, mockBills } from '../data/mockData';
import PropertyCard from './PropertyCard';
import { formatVND } from '../utils/format';

interface StudentDashboardProps {
  savedProperties: string[];
  onPropertySelect: (id: string) => void;
  onSaveProperty: (id: string) => void;
}

export default function StudentDashboard({
  savedProperties,
  onPropertySelect,
  onSaveProperty,
}: StudentDashboardProps) {
  const savedPropertyObjects = mockProperties.filter((p) => savedProperties.includes(p.id));
  const activeContract = mockContracts.find((c) => c.tenantId === 'student1' && c.status === 'active');
  const currentProperty = activeContract ? mockProperties.find((p) => p.id === activeContract.propertyId) : null;
  const bills = mockBills.filter((b) => b.contractId === activeContract?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Quản lý của bạn</h1>

        {activeContract && currentProperty && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-blue-600" />
              Phòng đang thuê
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">{currentProperty.title}</h3>
                <p className="text-gray-600 mb-2">
                  {currentProperty.location.address}, {currentProperty.location.city}
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>Tiền thuê: {formatVND(activeContract.monthlyRent)}/tháng</span>
                  <span>•</span>
                  <span>Hết hạn: {activeContract.endDate}</span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Hóa đơn gần đây</h3>
                <div className="space-y-2">
                  {bills.slice(0, 3).map((bill) => (
                    <div
                      key={bill.id}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {bill.description}
                        </div>
                        <div className="text-xs text-gray-500">Hạn: {bill.dueDate}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{formatVND(bill.amount)}</div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            bill.status === 'paid'
                              ? 'bg-green-100 text-green-800'
                              : bill.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {bill.status === 'paid' ? 'Đã thanh toán' : bill.status === 'pending' ? 'Chưa thanh toán' : 'Quá hạn'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Phòng đã lưu</h3>
              <Heart className="w-5 h-5 text-red-500" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{savedProperties.length}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Tin nhắn</h3>
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">3</p>
            <p className="text-sm text-gray-500 mt-1">Tin nhắn chưa đọc</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Hóa đơn chưa thanh toán</h3>
              <FileText className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-3xl font-bold text-blue-600">
              {bills.filter((b) => b.status === 'pending').length}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Heart className="w-6 h-6 mr-2 text-red-500" />
            Phòng trọ đã lưu
          </h2>

          {savedPropertyObjects.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Bạn chưa lưu phòng trọ nào</p>
              <p className="text-sm text-gray-400 mt-1">
                Duyệt các phòng trọ và nhấn vào biểu tượng trái tim để lưu
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedPropertyObjects.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={onPropertySelect}
                  onSave={onSaveProperty}
                  isSaved={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
