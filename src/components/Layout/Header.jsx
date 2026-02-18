import React from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useAuth } from '../../context/AuthContext';

const Header = ({ onMenuClick }) => {
  const { user } = useAuth();
  return (
    <header className="h-[60px] bg-white shadow-custom border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center">
        <button 
          onClick={onMenuClick}
          className="p-2 mr-2 rounded-lg text-gray-600 hover:bg-gray-100 md:hidden focus:outline-none"
        >
          <Menu size={24} />
        </button>
        {/* Search Bar Placeholder */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-1.5 w-64">
           <span className="text-gray-400 mr-2">🔍</span>
           <input type="text" placeholder="Search..." className="bg-transparent border-none focus:outline-none text-sm w-full" />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full transition-all relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>
        <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shadow-sm">
          {user ? user.name.charAt(0).toUpperCase() : <User size={18} />}
        </div>
      </div>
    </header>
  );
};

export default Header;
