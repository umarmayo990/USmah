import React from 'react';
import { Star } from 'lucide-react';
import { FileSection } from '../components/FileSection';
import { SectionHeader } from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

export const FavoritesPage: React.FC = () => {
  const { favoriteFiles } = useAppContext();

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="Favorite Files"
        description="Your starred files are collected here for quick access, faster sharing, and immediate previewing."
      />
      <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5 flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-amber-500/10">
          <Star className="w-5 h-5 text-amber-400 fill-current" />
        </div>
        <div>
          <p className="text-sm text-gray-400">Starred Assets</p>
          <p className="text-2xl font-bold text-white">{favoriteFiles.length}</p>
        </div>
      </div>
      <FileSection
        title="Starred Library"
        subtitle="Files you marked for fast access"
        files={favoriteFiles}
        mode="grid"
        emptyTitle="No favorites yet"
        emptyDescription="Click the favorite action on any file to surface it here."
      />
    </div>
  );
};
