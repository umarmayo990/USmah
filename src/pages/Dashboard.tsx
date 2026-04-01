import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Clock3, FolderOpen, HardDrive, Search, ShieldCheck } from 'lucide-react';
import { FileSection } from '../components/FileSection';
import { SectionHeader } from '../components/SectionHeader';
import { formatStorage, useAppContext } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { analytics, files, recentFiles, searchQuery, setSearchQuery, createFolder, storageLimit, storageUsed } = useAppContext();
  const [folderName, setFolderName] = useState('');

  const activeFiles = files.filter((file) => file.status === 'active');

  const handleCreateFolder = () => {
    const fallbackName = `New Folder ${activeFiles.filter((file) => file.type === 'folder').length + 1}`;
    createFolder(folderName || fallbackName);
    setFolderName('');
  };

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="Welcome back, John! 👋"
        description="Manage uploads, create folders, share files securely, and track storage growth from your personal cloud dashboard."
        onCreateFolder={handleCreateFolder}
        onUpload={() => navigate('/upload')}
      />

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {[
          {
            label: 'Active Files',
            value: analytics.totalFiles,
            icon: FolderOpen,
            hint: 'Across folders and uploads',
            tone: 'text-sky-400',
          },
          {
            label: 'Downloads',
            value: analytics.totalDownloads,
            icon: BarChart3,
            hint: 'Total file downloads',
            tone: 'text-purple-400',
          },
          {
            label: 'Views',
            value: analytics.totalViews,
            icon: Clock3,
            hint: 'Link and preview opens',
            tone: 'text-emerald-400',
          },
          {
            label: 'Public Links',
            value: analytics.publicLinks,
            icon: ShieldCheck,
            hint: 'Shared externally',
            tone: 'text-amber-400',
          },
        ].map((item) => (
          <div key={item.label} className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-400">{item.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{item.value}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                <item.icon className={`w-5 h-5 ${item.tone}`} />
              </div>
            </div>
            <p className="text-xs text-gray-500">{item.hint}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.35fr_0.65fr] gap-6">
        <FileSection
          title="Recent Files"
          subtitle="Your latest uploads and updated assets"
          files={recentFiles}
          mode="grid"
          emptyTitle="No recent files yet"
          emptyDescription="Upload new content to start seeing your most recent files here."
        />

        <div className="bg-[#111827] border border-[#1F2937] rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-500/10">
              <HardDrive className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Storage Usage</h3>
              <p className="text-sm text-gray-500">Monitor remaining cloud capacity</p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-400">Used</span>
              <span className="text-white font-semibold">{analytics.storagePercent}%</span>
            </div>
            <div className="h-3 rounded-full bg-[#0B0F19] overflow-hidden border border-[#1F2937]">
              <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" style={{ width: `${analytics.storagePercent}%` }} />
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
              <span>{formatStorage(storageUsed)} used</span>
              <span>{formatStorage(storageLimit)} total</span>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">Quick folder create</label>
            <div className="flex gap-3">
              <input
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                placeholder="e.g. Client Assets"
                className="flex-1 bg-[#0B0F19] border border-[#1F2937] rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button onClick={handleCreateFolder} className="px-5 py-3 bg-purple-600 hover:bg-purple-700 rounded-2xl text-white text-sm font-semibold">
                Create
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0F19] border border-[#1F2937] p-4">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <Search className="w-4 h-4" />
              Global Search
            </div>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by file name, owner, type, privacy..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
            />
          </div>
        </div>
      </section>

      <FileSection
        title="All Files"
        subtitle="Functional file manager with preview, share, favorite, rename, restore, and delete actions"
        files={activeFiles}
        mode="table"
        emptyTitle="No active files available"
        emptyDescription="Start by uploading files or creating a folder to populate your dashboard."
      />
    </div>
  );
};
