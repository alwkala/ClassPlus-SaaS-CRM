
import React from 'react';
import { ICONS } from '../constants';

type ViewType = 'dashboard' | 'students' | 'courses' | 'staff' | 'billing';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  isMinimized: boolean;
  toggleMinimize: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isMinimized: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, isMinimized, onClick }) => {
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        className={`flex items-center p-3 my-1 rounded-lg transition-colors duration-200 ${
          isActive
            ? 'bg-primary-600 text-white shadow-lg'
            : 'text-slate-200 hover:bg-gray-700'
        } ${isMinimized ? 'justify-center' : ''}`}
        title={isMinimized ? label : undefined}
      >
        {icon}
        <span className={`ms-4 font-medium whitespace-nowrap ${isMinimized ? 'hidden' : 'block'}`}>
          {label}
        </span>
      </a>
    </li>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isMinimized, toggleMinimize, isMobileOpen, setIsMobileOpen }) => {
  const navItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: ICONS.dashboard },
    { id: 'students', label: 'الطلاب', icon: ICONS.students },
    { id: 'courses', label: 'الدورات', icon: ICONS.courses },
    { id: 'staff', label: 'المحاضرين والفريق', icon: ICONS.staff },
    { id: 'billing', label: 'الفواتير', icon: ICONS.billing },
  ];

  const handleNavClick = (view: ViewType) => {
    setActiveView(view);
    if(isMobileOpen) {
        setIsMobileOpen(false);
    }
  }

  return (
    <aside className={`fixed top-0 right-0 h-full bg-gray-900 text-white flex flex-col z-30 shadow-xl transition-all duration-300 ease-in-out
        md:transform-none
        ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'}
        ${isMinimized ? 'w-20' : 'w-64'}
    `}>
      <div className="flex items-center justify-center p-4 border-b border-gray-700 h-[69px] relative">
        <h1 className={`text-2xl font-bold text-white tracking-wider transition-opacity duration-200 ${isMinimized ? 'opacity-0' : 'opacity-100'}`}>ClassPlus+</h1>
        <span className={`text-3xl font-bold text-white transition-opacity duration-200 absolute inset-0 flex items-center justify-center ${isMinimized ? 'opacity-100' : 'opacity-0'}`}>C+</span>
      </div>
      <nav className="mt-6 flex-grow px-2">
        <ul>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeView === item.id}
              isMinimized={isMinimized}
              onClick={() => handleNavClick(item.id as ViewType)}
            />
          ))}
        </ul>
      </nav>
      <div className="p-2 border-t border-gray-700 hidden md:block">
            <button
                onClick={toggleMinimize}
                className="w-full flex items-center justify-center p-3 rounded-lg text-slate-200 hover:bg-gray-700"
                aria-label={isMinimized ? "Expand sidebar" : "Collapse sidebar"}
            >
                {isMinimized ? ICONS.chevronDoubleLeft : ICONS.chevronDoubleRight}
            </button>
      </div>
    </aside>
  );
};

export default Sidebar;
