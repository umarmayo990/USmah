import React from 'react';
import { Trash2 } from 'lucide-react';
import { FileSection } from '../components/FileSection';
import { SectionHeader } from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

export const TrashPage: React.FC = () => {
  const { trashFiles } = useAppContext();

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="Trash"
        description="Restore files back to active storage or delete them permanently. Trash behavior is fully interactive in this demo."
      />
      <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5 flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-red-500/10">
          <Trash2 className="w-5 h-5 text-red-400" />
        </div>
        <div>
          <p className="text-sm text-gray-400">Items in Trash</p>
          <p className="text-2xl font-bold text-white">{trashFiles.length}</p>
        </div>
      </div>
      <FileSection
        title="Deleted Files"
        subtitle="Restore or permanently remove items"
        files={trashFiles}
        mode="table"
        emptyTitle="Trash is empty"
        emptyDescription="Deleted files will appear here until they are restored or removed forever."
      />
    </div>
  );
};
