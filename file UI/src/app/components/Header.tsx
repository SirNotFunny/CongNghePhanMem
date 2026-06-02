import { Home, User, LogIn } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  userRole: 'student' | 'landlord' | null;
  onRoleChange: (role: 'student' | 'landlord' | null) => void;
}

export default function Header({ currentView, onNavigate, userRole, onRoleChange }: HeaderProps) {
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center"
            >
              <span className="text-xl font-bold text-blue-600">Trọ sinh viên</span>
            </button>

            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => onNavigate('home')}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm transition-colors ${
                  currentView === 'home'
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Tìm trọ</span>
              </button>

              {userRole && (
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm transition-colors ${
                    currentView === 'dashboard'
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Quản lý</span>
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {userRole ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-1.5 bg-gray-100 rounded-full">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {userRole === 'student' ? 'Sinh viên' : 'Chủ trọ'}
                  </span>
                </div>
                <button
                  onClick={() => onRoleChange(null)}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowRoleSelector(!showRoleSelector)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </button>

                {showRoleSelector && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                    <button
                      onClick={() => {
                        onRoleChange('student');
                        setShowRoleSelector(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Đăng nhập với vai trò Sinh viên
                    </button>
                    <button
                      onClick={() => {
                        onRoleChange('landlord');
                        setShowRoleSelector(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Đăng nhập với vai trò Chủ trọ
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
