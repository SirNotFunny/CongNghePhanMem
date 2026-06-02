import { useState } from 'react';
import { X, DollarSign } from 'lucide-react';
import { mockContracts, mockProperties } from '../data/mockData';

interface CreateBillModalProps {
  onClose: () => void;
  onSubmit: (billData: any) => void;
}

export default function CreateBillModal({ onClose, onSubmit }: CreateBillModalProps) {
  const [formData, setFormData] = useState({
    contractId: '',
    type: 'rent',
    amount: '',
    dueDate: '',
    description: '',
  });

  const activeContracts = mockContracts.filter((c) => c.status === 'active');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Tạo hóa đơn mới</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chọn hợp đồng *
              </label>
              <select
                required
                value={formData.contractId}
                onChange={(e) => setFormData({ ...formData, contractId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Chọn hợp đồng...</option>
                {activeContracts.map((contract) => {
                  const property = mockProperties.find((p) => p.id === contract.propertyId);
                  return (
                    <option key={contract.id} value={contract.id}>
                      {property?.title} - {contract.monthlyRent.toLocaleString('vi-VN')} đ/tháng
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loại hóa đơn *
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'rent' })}
                  className={`px-4 py-2 border rounded-lg transition-colors ${
                    formData.type === 'rent'
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Tiền thuê
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'utilities' })}
                  className={`px-4 py-2 border rounded-lg transition-colors ${
                    formData.type === 'utilities'
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Điện nước
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'maintenance' })}
                  className={`px-4 py-2 border rounded-lg transition-colors ${
                    formData.type === 'maintenance'
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Bảo trì
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số tiền (đ) *
                </label>
                <input
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="350000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hạn thanh toán *
                </label>
                <input
                  type="date"
                  required
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nhập mô tả hóa đơn..."
              ></textarea>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">Tóm tắt hóa đơn</h3>
              <div className="text-sm text-blue-800 space-y-1">
                <p>
                  Loại: <span className="font-semibold">{formData.type === 'rent' ? 'Tiền thuê' : formData.type === 'utilities' ? 'Điện nước' : 'Bảo trì'}</span>
                </p>
                {formData.amount && (
                  <p>
                    Số tiền: <span className="font-semibold">{Number(formData.amount).toLocaleString('vi-VN')} đ</span>
                  </p>
                )}
                {formData.dueDate && (
                  <p>
                    Hạn thanh toán: <span className="font-semibold">{formData.dueDate}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Tạo hóa đơn
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
