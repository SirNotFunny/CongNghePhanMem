import { useState } from 'react';
import { toast, Toaster } from 'sonner';
import Header from './components/Header';
import HomePage from './components/HomePage';
import StudentDashboard from './components/StudentDashboard';
import LandlordDashboard from './components/LandlordDashboard';
import PropertyDetails from './components/PropertyDetails';
import AddPropertyModal from './components/AddPropertyModal';
import CreateContractModal from './components/CreateContractModal';
import CreateBillModal from './components/CreateBillModal';
import { mockProperties } from './data/mockData';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');
  const [userRole, setUserRole] = useState<'student' | 'landlord' | null>(null);
  const [savedProperties, setSavedProperties] = useState<string[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [showCreateContract, setShowCreateContract] = useState(false);
  const [showCreateBill, setShowCreateBill] = useState(false);

  const selectedProperty = selectedPropertyId
    ? mockProperties.find((p) => p.id === selectedPropertyId)
    : null;

  const handleSaveProperty = (propertyId: string) => {
    if (savedProperties.includes(propertyId)) {
      setSavedProperties(savedProperties.filter((id) => id !== propertyId));
      toast.success('Đã xóa khỏi danh sách lưu');
    } else {
      setSavedProperties([...savedProperties, propertyId]);
      toast.success('Đã lưu phòng trọ thành công!');
    }
  };

  const handleRoleChange = (role: 'student' | 'landlord' | null) => {
    setUserRole(role);
    if (role) {
      setCurrentView('dashboard');
      toast.success(`Chào mừng! Đăng nhập với vai trò ${role === 'student' ? 'Sinh viên' : 'Chủ trọ'}`);
    } else {
      setCurrentView('home');
      toast.success('Đăng xuất thành công');
    }
  };

  const handleAddProperty = (propertyData: any) => {
    console.log('New property:', propertyData);
    toast.success('Thêm phòng trọ thành công!');
    setShowAddProperty(false);
  };

  const handleCreateContract = (contractData: any) => {
    console.log('New contract:', contractData);
    toast.success('Tạo hợp đồng thành công!');
    setShowCreateContract(false);
  };

  const handleCreateBill = (billData: any) => {
    console.log('New bill:', billData);
    toast.success('Tạo hóa đơn thành công!');
    setShowCreateBill(false);
  };

  return (
    <div className="size-full bg-gray-50">
      <Toaster position="top-right" richColors />

      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        userRole={userRole}
        onRoleChange={handleRoleChange}
      />

      {currentView === 'home' && (
        <HomePage
          properties={mockProperties}
          onPropertySelect={setSelectedPropertyId}
          savedProperties={savedProperties}
          onSaveProperty={handleSaveProperty}
          userRole={userRole}
        />
      )}

      {currentView === 'dashboard' && userRole === 'student' && (
        <StudentDashboard
          savedProperties={savedProperties}
          onPropertySelect={setSelectedPropertyId}
          onSaveProperty={handleSaveProperty}
        />
      )}

      {currentView === 'dashboard' && userRole === 'landlord' && (
        <LandlordDashboard
          onPropertySelect={setSelectedPropertyId}
          onAddProperty={() => setShowAddProperty(true)}
          onCreateContract={() => setShowCreateContract(true)}
          onCreateBill={() => setShowCreateBill(true)}
        />
      )}

      {selectedProperty && (
        <PropertyDetails
          property={selectedProperty}
          onClose={() => setSelectedPropertyId(null)}
          userRole={userRole}
        />
      )}

      {showAddProperty && (
        <AddPropertyModal
          onClose={() => setShowAddProperty(false)}
          onSubmit={handleAddProperty}
        />
      )}

      {showCreateContract && (
        <CreateContractModal
          onClose={() => setShowCreateContract(false)}
          onSubmit={handleCreateContract}
        />
      )}

      {showCreateBill && (
        <CreateBillModal
          onClose={() => setShowCreateBill(false)}
          onSubmit={handleCreateBill}
        />
      )}
    </div>
  );
}