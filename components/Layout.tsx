import React from 'react';
import { Home, Search, TrainFront, Ticket, Bot, MoreHorizontal } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/status', label: 'Live Status', icon: TrainFront },
    { path: '/pnr', label: 'PNR', icon: Ticket },
    { path: '/search', label: 'Search', icon: Search },
    { path: '/assistant', label: 'AI Help', icon: Bot },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      {/* Mobile Container Limiter */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col">
        
        {/* Top Header */}
        <header className="bg-slate-900 text-white p-4 sticky top-0 z-50">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold tracking-tight">RailTrack</h1>
              <p className="text-xs text-slate-400">Professional Rail Services</p>
            </div>
            <div className="bg-slate-800 p-2 rounded-full">
              <MoreHorizontal size={20} />
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-20 no-scrollbar">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full max-w-md z-50">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                  isActive(item.path) 
                    ? 'text-blue-700 bg-blue-50' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <item.icon size={20} strokeWidth={isActive(item.path) ? 2.5 : 2} />
                <span className="text-[10px] mt-1 font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>

      </div>
    </div>
  );
};

export default Layout;
