import { useState } from 'react';
import { Building2, FileText, DollarSign, Plus, Users, TrendingUp } from 'lucide-react';
import {
  mockProperties,
  mockContracts,
  mockBills,
  mockMortgages,
  Property,
} from '../data/mockData';
import PropertyCard from './PropertyCard';
import { formatVND, formatFullVND } from '../utils/format';

interface LandlordDashboardProps {
  onPropertySelect: (id: string) => void;
  onAddProperty: () => void;
  onCreateContract: () => void;
  onCreateBill: () => void;
}

export default function LandlordDashboard({
  onPropertySelect,
  onAddProperty,
  onCreateContract,
  onCreateBill,
}: LandlordDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'contracts' | 'bills' | 'mortgages'>('overview');

  const landlordProperties = mockProperties.filter((p) => p.landlordId === 'landlord1');
  const landlordContracts = mockContracts.filter((c) => c.landlordId === 'landlord1');
  const totalRevenue = landlordContracts
    .filter((c) => c.status === 'active')
    .reduce((sum, c) => sum + c.monthlyRent, 0);
  const landlordMortgages = mockMortgages.filter((m) =>
    landlordProperties.some((p) => p.id === m.propertyId)
  );
  const totalMortgagePayment = landlordMortgages.reduce((sum, m) => sum + m.monthlyPayment, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý chủ trọ</h1>
          <button
            onClick={onAddProperty}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Thêm phòng trọ</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Tổng số phòng</h3>
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{landlordProperties.length}</p>
            <p className="text-sm text-green-600 mt-1">
              {landlordProperties.filter((p) => p.available).length} phòng trống
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Hợp đồng đang hoạt động</h3>
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {landlordContracts.filter((c) => c.status === 'active').length}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Doanh thu hàng tháng</h3>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{formatVND(totalRevenue)}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Thu nhập ròng</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {formatVND(totalRevenue - totalMortgagePayment)}
            </p>
            <p className="text-sm text-gray-500 mt-1">Sau khi trừ vay ngân hàng</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'overview'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Tổng quan
              </button>
              <button
                onClick={() => setActiveTab('properties')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'properties'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Phòng trọ
              </button>
              <button
                onClick={() => setActiveTab('contracts')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'contracts'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Hợp đồng
              </button>
              <button
                onClick={() => setActiveTab('bills')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'bills'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Hóa đơn
              </button>
              <button
                onClick={() => setActiveTab('mortgages')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'mortgages'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Vay ngân hàng
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Hoạt động gần đây</h3>
                  <div className="space-y-3">
                    <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                      <Users className="w-5 h-5 text-blue-600 mr-3" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Yêu cầu xem phòng mới cho Phòng Trọ Gần Đại Học Bách Khoa
                        </p>
                        <p className="text-xs text-gray-500">2 giờ trước</p>
                      </div>
                    </div>
                    <div className="flex items-center p-4 bg-green-50 rounded-lg">
                      <DollarSign className="w-5 h-5 text-green-600 mr-3" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Đã nhận thanh toán: {formatVND(3000000)}
                        </p>
                        <p className="text-xs text-gray-500">1 ngày trước</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'properties' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {landlordProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onSelect={onPropertySelect}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contracts' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Hợp đồng thuê phòng</h3>
                  <button
                    onClick={onCreateContract}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tạo hợp đồng</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {landlordContracts.map((contract) => {
                    const property = mockProperties.find((p) => p.id === contract.propertyId);
                    return (
                      <div key={contract.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-gray-900">{property?.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              {contract.startDate} - {contract.endDate}
                            </p>
                            <p className="text-sm text-gray-600">
                              Tiền thuê: {formatVND(contract.monthlyRent)} | Đặt cọc: {formatVND(contract.deposit)}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 text-sm font-medium rounded-full ${
                              contract.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : contract.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {contract.status === 'active' ? 'Đang hoạt động' : contract.status === 'pending' ? 'Chờ xử lý' : 'Hết hạn'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'bills' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Hóa đơn & Thanh toán</h3>
                  <button
                    onClick={onCreateBill}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tạo hóa đơn</span>
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Mô tả
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Loại
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Số tiền
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Hạn thanh toán
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Trạng thái
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {mockBills.map((bill) => (
                        <tr key={bill.id}>
                          <td className="px-4 py-3 text-sm text-gray-900">{bill.description}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 capitalize">
                            {bill.type === 'rent' ? 'Tiền thuê' : bill.type === 'utilities' ? 'Điện nước' : 'Bảo trì'}
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">
                            {formatVND(bill.amount)}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">{bill.dueDate}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                bill.status === 'paid'
                                  ? 'bg-green-100 text-green-800'
                                  : bill.status === 'pending'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {bill.status === 'paid' ? 'Đã thanh toán' : bill.status === 'pending' ? 'Chờ thanh toán' : 'Quá hạn'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'mortgages' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Thông tin khoản vay</h3>
                <div className="space-y-4">
                  {landlordMortgages.map((mortgage) => {
                    const property = mockProperties.find((p) => p.id === mortgage.propertyId);
                    const paymentProgress =
                      ((mortgage.principal - mortgage.remainingBalance) / mortgage.principal) *
                      100;

                    return (
                      <div key={mortgage.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-gray-900">{property?.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">Ngân hàng: {mortgage.lender}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Trả hàng tháng</p>
                            <p className="text-2xl font-bold text-gray-900">
                              {formatVND(mortgage.monthlyPayment)}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-gray-500">Tổng gốc</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {formatVND(mortgage.principal)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Còn lại</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {formatVND(mortgage.remainingBalance)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Lãi suất</p>
                            <p className="text-sm font-semibold text-gray-900">
                              {mortgage.interestRate}%
                            </p>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Tiến độ trả nợ</span>
                            <span>{paymentProgress.toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${paymentProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
