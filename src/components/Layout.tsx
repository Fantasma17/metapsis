import { Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../components/store/store';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Bell, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Layout = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { unreadCount } = useSelector((state: RootState) => state.alerts);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch({ type: 'auth/logout' });
    navigate('/');
  };

  const getNavItems = () => {
    const baseItems = [
      { label: 'Dashboard', path: '/app/dashboard', icon: '🏠' }
    ];

    if (user?.role === 'patient') {
      return [
        ...baseItems,
        { label: 'Cuestionario', path: '/app/questionnaire', icon: '📝' },
        { label: 'Chat Terapéutico', path: '/app/chat', icon: '💬' },
        { label: 'Mis Emociones', path: '/app/emotions', icon: '😊' },
        { label: 'Reportes', path: '/app/reports', icon: '📊' }
      ];
    }

    if (user?.role === 'psychologist') {
      return [
        ...baseItems,
        { label: 'Pacientes', path: '/app/patients', icon: '👥' },
        { label: 'Alertas', path: '/app/alerts', icon: '🚨' },
        { label: 'Citas', path: '/app/appointments', icon: '📅' },
        { label: 'Reportes', path: '/app/reports', icon: '📊' }
      ];
    }

    if (user?.role === 'admin') {
      return [
        ...baseItems,
        { label: 'Usuarios', path: '/app/users', icon: '👤' },
        { label: 'Psicólogos', path: '/app/psychologists', icon: '🩺' },
        { label: 'Auditoría', path: '/app/audit', icon: '🔍' },
        { label: 'Supervisión', path: '/app/supervision', icon: '⚖️' }
      ];
    }

    return baseItems;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">METAPSIS</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {unreadCount}
                </Badge>
              )}
            </Button>

            {/* User Menu */}
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  {user?.profile?.firstName?.[0]}{user?.profile?.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {user?.profile?.firstName} {user?.profile?.lastName}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <nav className="mt-16 lg:mt-0 p-4">
            <div className="space-y-2">
              {getNavItems().map((item) => (
                <Button
                  key={item.path}
                  variant="ghost"
                  className="w-full justify-start gap-3 h-10"
                  onClick={() => {
                    navigate(item.path);
                    setSidebarOpen(false);
                  }}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </Button>
              ))}
            </div>
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;