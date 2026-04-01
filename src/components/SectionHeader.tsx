import React from 'react';
import { Plus, FolderPlus } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  description: string;
  onCreateFolder?: () => void;
  onUpload?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, description, onCreateFolder, onUpload }) => {
  return (
    <section className="bg-gradient-to-br from-[#1A1440] via-[#111827] to-[#101522] rounded-3xl p-8 border border-purple-500/15 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 blur-[110px] -z-0" />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
          <p className="text-gray-400 max-w-2xl">{description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {onCreateFolder && (
            <button
              onClick={onCreateFolder}
              className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-5 py-3 rounded-2xl font-semibold transition-all flex items-center gap-2 active:scale-95"
            >
              <FolderPlus className="w-5 h-5" />
              New Folder
            </button>
          )}
          {onUpload && (
            <button
              onClick={onUpload}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-purple-600/20 flex items-center gap-2 active:scale-95"
            >
              <Plus className="w-5 h-5" />
              Upload Files
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
