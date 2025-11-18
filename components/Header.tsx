
import React, { useState } from 'react';
import { ICONS } from '../constants';

interface HeaderProps {
    toggleMobileMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleMobileMenu }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
      <div className="flex items-center">
        <button onClick={toggleMobileMenu} className="md:hidden me-4 text-slate-600 focus:outline-none" aria-label="Open menu">
          {ICONS.menu}
        </button>
        <div className="relative">
          <span className="absolute inset-y-0 start-0 flex items-center ps-3 text-slate-400">
            {ICONS.search}
          </span>
          <input
            type="text"
            placeholder="بحث..."
            className="w-full sm:w-64 bg-slate-100 border border-slate-200 rounded-lg py-2 ps-10 pe-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>
      <div className="flex items-center space-s-4">
        <button className="relative text-slate-500 hover:text-primary-600">
          {ICONS.notification}
          <span className="absolute -top-1 -end-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center border-2 border-white">3</span>
        </button>
        <div className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center space-s-2">
            <img
              src="https://i.pravatar.cc/150?u=admin"
              alt="Admin"
              className="h-10 w-10 rounded-full border-2 border-slate-200"
            />
            <div className="hidden sm:block text-start">
              <span className="font-semibold text-slate-700">مدير النظام</span>
              <p className="text-xs text-slate-500">مسؤول</p>
            </div>
            <span className={`text-slate-500 transition-transform ${menuOpen ? 'rotate-180' : ''}`}>
                {ICONS.chevronDown}
            </span>
          </button>
          {menuOpen && (
            <div className="absolute start-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
              <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">الملف الشخصي</a>
              <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">الإعدادات</a>
              <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-slate-100">تسجيل الخروج</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
