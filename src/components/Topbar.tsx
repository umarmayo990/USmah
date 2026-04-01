import React from 'react';
import { Bell, LayoutGrid, Menu, MoonStar, PlusCircle, Search, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const Topbar: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, searchQuery, setSearchQuery, theme, toggleTheme } = useAppContext();

  return (
    <header className="h-20 bg-[#0B0F19] border-b border-[#1F2937] flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-40 backdrop-blur-md bg-opacity-80 gap-4">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <button className="lg:hidden text-gray-400">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative max-w-xl w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-3 bg-[#111827] border border-[#1F2937] rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent text-gray-300 placeholder-gray-500 text-sm transition-all"
            placeholder="Search files, folders, and shared items..."
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button onClick={() => navigate('/upload')} className="hidden sm:flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95">
          <PlusCircle className="w-4 h-4" />
          Upload Files
        </button>

        <div className="flex items-center gap-1 text-gray-400">
          <button onClick={toggleTheme} className="p-2.5 hover:bg-[#111827] rounded-lg transition-colors" title="Toggle theme">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <MoonStar className="w-5 h-5" />}
          </button>
          <button onClick={() => navigate('/dashboard')} className="p-2.5 hover:bg-[#111827] rounded-lg transition-colors">
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button className="p-2.5 hover:bg-[#111827] rounded-lg relative transition-colors" title="Notifications">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-purple-500 rounded-full border-2 border-[#0B0F19]" />
          </button>
        </div>

        <div className="hidden xl:flex flex-col text-right">
          <p className="text-sm font-semibold text-white">John Doe</p>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{notifications.length} alerts</p>
        </div>

        <button onClick={() => navigate('/settings')} className="flex items-center gap-3 p-1 rounded-lg hover:bg-[#111827] transition-colors group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
            JD
          </div>
        </button>
      </div>
    </header>
  );
};
