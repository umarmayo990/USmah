import React from 'react';
import {
  BarChart3,
  ChevronRight,
  CloudUpload,
  FolderIcon,
  LayoutDashboard,
  LogOut,
  Settings,
  Share2,
  ShieldCheck,
  Star,
  Trash2,
  Users,
  Zap,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { formatStorage, useAppContext } from '../context/AppContext';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: FolderIcon, label: 'My Files', path: '/files' },
  { icon: CloudUpload, label: 'Upload', path: '/upload' },
  { icon: Share2, label: 'Shared Files', path: '/shared' },
  { icon: Star, label: 'Favorites', path: '/favorites' },
  { icon: Trash2, label: 'Trash', path: '/trash' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
];

const adminItems = [
  { icon: ShieldCheck, label: 'Admin Panel', path: '/admin' },
  { icon: Users, label: 'Users', path: '/admin' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

interface SidebarProps {
  isAdmin?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isAdmin = false }) => {
  const navigate = useNavigate();
  const { analytics, storageLimit, storageUsed } = useAppContext();

  return (
    <aside className="w-64 h-screen bg-[#111827] border-r border-[#1F2937] hidden lg:flex flex-col fixed left-0 top-0 z-50">
      <button onClick={() => navigate('/dashboard')} className="p-6 flex items-center gap-2 text-left">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
          <CloudUpload className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">CloudVault</span>
      </button>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
        <div>
          <p className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Menu</p>
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
                    isActive ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-[#1F2937] hover:text-white'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.label === 'Dashboard' && <ChevronRight className="w-4 h-4 opacity-50" />}
              </NavLink>
            ))}
          </nav>
        </div>

        {isAdmin && (
          <div>
            <p className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Admin</p>
            <nav className="space-y-1">
              {adminItems.map((item) => (
                <NavLink
                  key={item.path + item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                      isActive ? 'bg-red-600 text-white' : 'text-gray-400 hover:bg-[#1F2937] hover:text-white'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        )}

        <div className="p-4 bg-[#1F2937] rounded-2xl mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">Storage Used</span>
            <span className="text-xs font-semibold text-white">{analytics.storagePercent}%</span>
          </div>
          <div className="w-full bg-gray-700/50 h-2 rounded-full mb-3 overflow-hidden">
            <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${analytics.storagePercent}%` }} />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500 mb-3">
            <span>{formatStorage(storageUsed)}</span>
            <span>{formatStorage(storageLimit)}</span>
          </div>
          <button className="w-full py-2.5 bg-purple-600/10 hover:bg-purple-600/20 text-purple-400 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
            <Zap className="w-3.5 h-3.5" />
            Upgrade Pro
          </button>
        </div>
      </div>

      <div className="p-4 border-t border-[#1F2937]">
        <button onClick={() => navigate('/login')} className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-400 hover:text-white hover:bg-[#1F2937] rounded-xl transition-all">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
