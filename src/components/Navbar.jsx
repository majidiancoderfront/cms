import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LogOut, User, Settings } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="border-b border-[#444444] bg-[#121212] navbar-glow sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-6 space-x-reverse">
            <Link to={isAdmin ? '/admin' : '/dashboard'} className="text-xl font-bold text-white transition-all duration-300 hover:text-[#03DAC6] hover:scale-105">
              سیستم مدیریت محتوا
            </Link>
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className={`text-sm font-medium transition-all duration-300 ${
                    location.pathname === '/admin' 
                      ? 'text-[#03DAC6] scale-105' 
                      : 'text-[#E0E0E0] hover:text-[#03DAC6] hover:scale-105'
                  }`}
                >
                  پنل ادمین
                </Link>
                <Link
                  to="/admin/users"
                  className={`text-sm font-medium transition-all duration-300 ${
                    location.pathname === '/admin/users' 
                      ? 'text-[#03DAC6] scale-105' 
                      : 'text-[#E0E0E0] hover:text-[#03DAC6] hover:scale-105'
                  }`}
                >
                  مدیریت کاربران
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className={`text-sm font-medium transition-all duration-300 ${
                    location.pathname === '/dashboard' 
                      ? 'text-[#03DAC6] scale-105' 
                      : 'text-[#E0E0E0] hover:text-[#03DAC6] hover:scale-105'
                  }`}
                >
                  پنل کاربر
                </Link>
                <Link
                  to="/dashboard/create"
                  className={`text-sm font-medium transition-all duration-300 ${
                    location.pathname === '/dashboard/create' 
                      ? 'text-[#03DAC6] scale-105' 
                      : 'text-[#E0E0E0] hover:text-[#03DAC6] hover:scale-105'
                  }`}
                >
                  ایجاد مطلب جدید
                </Link>
              </>
            )}
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse">
              <User className="h-4 w-4 text-[#E0E0E0]" />
              <span className="text-sm font-medium text-[#E0E0E0]">{user.username}</span>
              {isAdmin && (
                <span className="px-2 py-1 text-xs bg-[#BB86FC] text-white rounded transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#BB86FC]/30">
                  ادمین
                </span>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="transition-all duration-300">
              <LogOut className="h-4 w-4 ml-2" />
              خروج
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
