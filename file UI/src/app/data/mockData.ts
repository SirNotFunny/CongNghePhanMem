export interface Property {
  id: string;
  title: string;
  description: string;
  type: 'apartment' | 'house' | 'studio' | 'room';
  price: number;
  location: {
    address: string;
    city: string;
    zip: string;
  };
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: string[];
  landlordId: string;
  available: boolean;
  availableFrom: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'landlord';
  phone: string;
  avatar?: string;
}

export interface Contract {
  id: string;
  propertyId: string;
  tenantId: string;
  landlordId: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  deposit: number;
  status: 'active' | 'pending' | 'expired';
  terms: string;
}

export interface Bill {
  id: string;
  contractId: string;
  type: 'rent' | 'utilities' | 'maintenance';
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  description: string;
}

export interface Mortgage {
  id: string;
  propertyId: string;
  lender: string;
  principal: number;
  interestRate: number;
  monthlyPayment: number;
  startDate: string;
  endDate: string;
  remainingBalance: number;
}

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Phòng Trọ Gần Đại Học Bách Khoa',
    description: 'Phòng trọ sạch sẽ, thoáng mát, gần trường Đại học Bách Khoa. Đầy đủ tiện nghi, an ninh 24/7.',
    type: 'room',
    price: 2500000,
    location: {
      address: '123 Lý Thường Kiệt',
      city: 'Hà Nội',
      zip: '100000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 20,
    amenities: ['WiFi', 'Giường tủ', 'Điều hòa', 'WC riêng'],
    images: ['room-1'],
    landlordId: 'landlord1',
    available: true,
    availableFrom: '2026-06-01',
  },
  {
    id: '2',
    title: 'Phòng Trọ 2 Người Quận 1',
    description: 'Phòng rộng rãi phù hợp 2 sinh viên. Gần chợ, siêu thị, tiện di chuyển.',
    type: 'room',
    price: 3500000,
    location: {
      address: '456 Nguyễn Huệ',
      city: 'Hồ Chí Minh',
      zip: '700000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 25,
    amenities: ['WiFi', 'Giường tủ', 'Ban công', 'Bếp chung', 'Máy giặt'],
    images: ['room-2'],
    landlordId: 'landlord1',
    available: true,
    availableFrom: '2026-07-01',
  },
  {
    id: '3',
    title: 'Phòng Trọ Giá Rẻ Gần ĐH Đà Nẵng',
    description: 'Phòng trọ giá rẻ, an ninh tốt, phù hợp sinh viên. Đầy đủ tiện nghi cơ bản.',
    type: 'room',
    price: 2000000,
    location: {
      address: '789 Ngũ Hành Sơn',
      city: 'Đà Nẵng',
      zip: '550000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 18,
    amenities: ['WiFi', 'Giường', 'Tủ đồ', 'WC chung'],
    images: ['room-3'],
    landlordId: 'landlord2',
    available: true,
    availableFrom: '2026-06-15',
  },
  {
    id: '4',
    title: 'Căn Hộ Mini Quận 3',
    description: 'Căn hộ mini đầy đủ nội thất, yên tĩnh, an toàn. Thích hợp cho 2-3 người.',
    type: 'apartment',
    price: 4000000,
    location: {
      address: '321 Võ Văn Tần',
      city: 'Hồ Chí Minh',
      zip: '700000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 30,
    amenities: ['WiFi', 'Giường tủ', 'Điều hòa', 'Bếp riêng', 'WC riêng'],
    images: ['apartment-1'],
    landlordId: 'landlord2',
    available: true,
    availableFrom: '2026-08-01',
  },
  {
    id: '5',
    title: 'Phòng Trọ Cao Cấp Cầu Giấy',
    description: 'Phòng trọ cao cấp, đầy đủ tiện nghi hiện đại. Gần các trường đại học lớn.',
    type: 'room',
    price: 3000000,
    location: {
      address: '555 Xuân Thủy',
      city: 'Hà Nội',
      zip: '100000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 22,
    amenities: ['WiFi', 'Giường tủ', 'Điều hòa', 'WC riêng', 'Ban công'],
    images: ['room-4'],
    landlordId: 'landlord1',
    available: false,
    availableFrom: '2026-09-01',
  },
  {
    id: '6',
    title: 'Phòng Trọ Gần ĐH Huế',
    description: 'Phòng trọ sạch sẽ, thoáng mát, gần trường. Giá cả hợp lý cho sinh viên.',
    type: 'room',
    price: 2200000,
    location: {
      address: '88 Lê Lợi',
      city: 'Huế',
      zip: '530000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 19,
    amenities: ['WiFi', 'Giường tủ', 'Quạt', 'WC chung'],
    images: ['room-5'],
    landlordId: 'landlord3',
    available: true,
    availableFrom: '2026-06-10',
  },
  {
    id: '7',
    title: 'Phòng Trọ Sinh Viên Cần Thơ',
    description: 'Phòng trọ mới xây, đầy đủ tiện nghi. Gần trường ĐH Cần Thơ.',
    type: 'room',
    price: 2300000,
    location: {
      address: '234 3 Tháng 2',
      city: 'Cần Thơ',
      zip: '900000',
    },
    bedrooms: 1,
    bathrooms: 1,
    area: 21,
    amenities: ['WiFi', 'Giường tủ', 'Điều hòa', 'WC riêng'],
    images: ['room-6'],
    landlordId: 'landlord3',
    available: true,
    availableFrom: '2026-07-15',
  },
];

export const mockUsers: User[] = [
  {
    id: 'student1',
    name: 'Nguyễn Thị Mai',
    email: 'mai.nguyen@email.com',
    role: 'student',
    phone: '0912 345 678',
  },
  {
    id: 'landlord1',
    name: 'Trần Văn Minh',
    email: 'minh.tran@tro.com',
    role: 'landlord',
    phone: '0987 654 321',
  },
  {
    id: 'landlord2',
    name: 'Lê Thị Hương',
    email: 'huong.le@phongtro.com',
    role: 'landlord',
    phone: '0901 234 567',
  },
  {
    id: 'landlord3',
    name: 'Phạm Đức Anh',
    email: 'anh.pham@trosinhvien.com',
    role: 'landlord',
    phone: '0938 765 432',
  },
];

export const mockContracts: Contract[] = [
  {
    id: 'contract1',
    propertyId: '5',
    tenantId: 'student1',
    landlordId: 'landlord1',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    monthlyRent: 3000000,
    deposit: 6000000,
    status: 'active',
    terms: 'Hợp đồng thuê phòng trọ tiêu chuẩn. Người thuê chịu trách nhiệm về tiền điện nước. Không nuôi thú cưng. Báo trước 30 ngày nếu muốn hủy hợp đồng.',
  },
];

export const mockBills: Bill[] = [
  {
    id: 'bill1',
    contractId: 'contract1',
    type: 'rent',
    amount: 3000000,
    dueDate: '2026-05-01',
    status: 'paid',
    description: 'Tiền thuê phòng tháng 5/2026',
  },
  {
    id: 'bill2',
    contractId: 'contract1',
    type: 'rent',
    amount: 3000000,
    dueDate: '2026-06-01',
    status: 'pending',
    description: 'Tiền thuê phòng tháng 6/2026',
  },
  {
    id: 'bill3',
    contractId: 'contract1',
    type: 'utilities',
    amount: 350000,
    dueDate: '2026-05-15',
    status: 'paid',
    description: 'Tiền điện nước tháng 5/2026',
  },
];

export const mockMortgages: Mortgage[] = [
  {
    id: 'mortgage1',
    propertyId: '5',
    lender: 'Ngân hàng Vietcombank',
    principal: 1500000000,
    interestRate: 8.5,
    monthlyPayment: 15000000,
    startDate: '2020-01-01',
    endDate: '2050-01-01',
    remainingBalance: 1350000000,
  },
  {
    id: 'mortgage2',
    propertyId: '4',
    lender: 'Ngân hàng BIDV',
    principal: 2000000000,
    interestRate: 8.0,
    monthlyPayment: 18500000,
    startDate: '2021-06-01',
    endDate: '2051-06-01',
    remainingBalance: 1900000000,
  },
];
