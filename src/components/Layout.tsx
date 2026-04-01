import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, User as UserIcon } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { FilePreviewModal } from './FileDisplay';
import { useAppContext } from '../context/AppContext';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { role, setRole } = useAppContext();

  const isAdmin = role === 'admin';

  const switchRole = (nextRole: 'user' | 'admin') => {
    setRole(nextRole);
    navigate(nextRole === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="flex min-h-screen bg-[#0B0F19] text-[#E5E7EB]">
      <Sidebar isAdmin={isAdmin} />
      <div className="flex-1 flex flex-col lg:ml-64 min-h-screen">
        <Topbar />
        <div className="px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-[#111827] border border-[#1F2937] p-2 rounded-xl flex items-center justify-center gap-3 w-fit mx-auto shadow-2xl flex-wrap">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.25em]">Demo Role</span>
            <button
              onClick={() => switchRole('user')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${role === 'user' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
            >
              <UserIcon className="w-3.5 h-3.5" />
              User View
            </button>
            <button
              onClick={() => switchRole('admin')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${role === 'admin' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:text-white'}`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Admin View
            </button>
            <span className="text-xs text-gray-500 hidden sm:inline">Current route: {pathname}</span>
          </div>
        </div>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <FilePreviewModal />
    </div>
  );
};
