import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileSection } from '../components/FileSection';
import { SectionHeader } from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

export const FilesPage: React.FC = () => {
  const navigate = useNavigate();
  const { visibleFiles, createFolder } = useAppContext();
  const files = visibleFiles.filter((file) => file.status === 'active');

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="My Files"
        description="Browse all active documents, media, archives, and folders. Use file actions to preview, share, rename, favorite, and delete."
        onCreateFolder={() => createFolder(`Folder ${files.length + 1}`)}
        onUpload={() => navigate('/upload')}
      />
      <FileSection
        title="Library"
        subtitle="Everything in your cloud workspace"
        files={files}
        mode="table"
        emptyTitle="No files found"
        emptyDescription="Try changing the search query or upload new files to your library."
      />
    </div>
  );
};
