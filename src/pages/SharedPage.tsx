import React from 'react';
import { Globe2, ShieldAlert } from 'lucide-react';
import { FileSection } from '../components/FileSection';
import { SectionHeader } from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

export const SharedPage: React.FC = () => {
  const { sharedFiles } = useAppContext();
  const publicCount = sharedFiles.filter((file) => file.privacy === 'public').length;
  const protectedCount = sharedFiles.filter((file) => file.privacy === 'password').length;

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="Shared Files"
        description="Manage shareable links, password-protected downloads, and public assets with expiry-ready distribution controls."
      />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Public Links</p>
            <p className="text-3xl font-bold text-white mt-2">{publicCount}</p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-500/10">
            <Globe2 className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">Protected Links</p>
            <p className="text-3xl font-bold text-white mt-2">{protectedCount}</p>
          </div>
          <div className="p-3 rounded-2xl bg-amber-500/10">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
          </div>
        </div>
      </section>
      <FileSection
        title="Share Manager"
        subtitle="Copy links directly from each file row"
        files={sharedFiles}
        mode="table"
        emptyTitle="No shared files yet"
        emptyDescription="Enable public or password-protected links from the dashboard or upload page to populate this section."
      />
    </div>
  );
};
