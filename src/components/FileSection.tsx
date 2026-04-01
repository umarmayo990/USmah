import React from 'react';
import { FileCard, FileListItem } from './FileDisplay';
import type { FileData } from '../types';

interface FileSectionProps {
  title: string;
  subtitle?: string;
  files: FileData[];
  mode?: 'grid' | 'table';
  emptyTitle: string;
  emptyDescription: string;
}

export const FileSection: React.FC<FileSectionProps> = ({
  title,
  subtitle,
  files,
  mode = 'table',
  emptyTitle,
  emptyDescription,
}) => {
  return (
    <section className="bg-[#111827] border border-[#1F2937] rounded-3xl overflow-hidden">
      <div className="p-6 border-b border-[#1F2937] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <span className="w-fit bg-white/5 border border-white/5 px-3 py-1 rounded-full text-xs font-semibold text-gray-400">
          {files.length} item{files.length === 1 ? '' : 's'}
        </span>
      </div>

      {files.length === 0 ? (
        <div className="p-12 text-center">
          <p className="text-lg font-semibold text-white">{emptyTitle}</p>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">{emptyDescription}</p>
        </div>
      ) : mode === 'grid' ? (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {files.map((file) => (
            <FileCard key={file.id} file={file} />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#0B0F19]/60 border-b border-[#1F2937]">
              <tr>
                <th className="py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Size</th>
                <th className="py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Modified</th>
                <th className="py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Privacy</th>
                <th className="py-4 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2937]">
              {files.map((file) => (
                <FileListItem key={file.id} file={file} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
