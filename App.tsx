
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Courses from './components/Courses';
import Staff from './components/Staff';
import Billing from './components/Billing';
import Footer from './components/Footer';

type ViewType = 'dashboard' | 'students' | 'courses' | 'staff' | 'billing';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'students':
        return <Students />;
      case 'courses':
        return <Courses />;
      case 'staff':
        return <Staff />;
      case 'billing':
        return <Billing />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 flex">
       {isMobileMenuOpen && (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
        ></div>
      )}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isMinimized={isSidebarMinimized}
        toggleMinimize={() => setIsSidebarMinimized(!isSidebarMinimized)}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />
      <div className={`flex flex-col flex-1 transition-all duration-300 ease-in-out ${isSidebarMinimized ? 'md:mr-20' : 'md:mr-64'}`}>
        <Header toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="flex-grow p-4 sm:p-6 lg:p-8">
          {renderView()}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;