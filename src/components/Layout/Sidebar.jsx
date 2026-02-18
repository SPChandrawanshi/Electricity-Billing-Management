import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, FileText, Settings, CreditCard, 
  BarChart3, AlertCircle, Zap, Shield, LogOut 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const role = user?.role || 'guest';

  const menus = {
    admin: [
      { name: 'Overview', path: '/admin', icon: LayoutDashboard },
      { name: 'Consumers', path: '/admin/consumers', icon: Users },
      { name: 'Billing', path: '/admin/billing', icon: FileText },
      { name: 'Payments', path: '/admin/payments', icon: CreditCard },
      { name: 'Reports', path: '/admin/reports', icon: BarChart3 },
      { name: 'Complaints', path: '/admin/complaints', icon: AlertCircle },
      { name: 'Settings', path: '/admin/settings', icon: Settings },
    ],
    operator: [
      { name: 'Dashboard', path: '/operator', icon: LayoutDashboard },
      { name: 'Generate Bill', path: '/operator/generate-bill', icon: Zap },
      { name: 'Payments', path: '/operator/payments', icon: CreditCard },
      { name: 'Consumers', path: '/operator/consumers', icon: Users },
      { name: 'Complaints', path: '/operator/complaints', icon: AlertCircle },
    ],
    consumer: [
      { name: 'Dashboard', path: '/consumer', icon: LayoutDashboard },
      { name: 'My Bills', path: '/consumer/bills', icon: FileText },
      { name: 'Payments', path: '/consumer/payments', icon: CreditCard },
      { name: 'Complaints', path: '/consumer/complaints', icon: AlertCircle },
      { name: 'Profile', path: '/consumer/profile', icon: Users },
    ],
  };

  const currentMenu = menus[role] || [];

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <div className={cn(
        "fixed md:static inset-y-0 left-0 z-30 w-[250px] bg-white shadow-xl transition-transform duration-300 border-r border-gray-100 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Logo Area */}
        <div className="h-[60px] flex items-center px-6 border-b border-gray-100 shadow-custom z-10">
          <Zap className="h-8 w-8 text-primary mr-2" />
          <h1 className="text-xl font-bold text-gray-800">
            PowerBill
          </h1>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 no-scrollbar">
          {currentMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => window.innerWidth < 768 && onClose()}
              className={({ isActive }) => cn(
                "flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 border border-transparent",
                isActive 
                  ? "bg-primary text-white shadow-md" 
                  : "text-gray-600 hover:border-hoverBorder hover:text-primary hover:bg-gray-50"
              )}
            >
              <item.icon size={20} className={cn("mr-3", ({isActive}) => isActive ? "text-white" : "text-gray-400")} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center p-3 rounded-lg bg-gray-50 border border-gray-100 mb-2">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
