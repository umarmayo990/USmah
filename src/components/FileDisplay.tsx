import React, { useMemo, useState } from 'react';
import {
  Download,
  Eye,
  FileArchive,
  FileIcon,
  FileText,
  Folder,
  Globe,
  Image as ImageIcon,
  Link2,
  Lock,
  MoreHorizontal,
  Pencil,
  ShieldAlert,
  Star,
  Trash2,
  Undo2,
  Video,
} from 'lucide-react';
import type { FileData } from '../types';
import { formatDateLabel, useAppContext } from '../context/AppContext';

const getFileIcon = (type: string) => {
  switch (type) {
    case 'image':
      return <ImageIcon className="text-pink-500" />;
    case 'video':
      return <Video className="text-blue-500" />;
    case 'pdf':
      return <FileText className="text-red-500" />;
    case 'archive':
      return <FileArchive className="text-yellow-500" />;
    case 'document':
      return <FileText className="text-sky-400" />;
    case 'folder':
      return <Folder className="text-amber-400" />;
    default:
      return <FileIcon className="text-gray-400" />;
  }
};

const getFileColor = (type: string) => {
  switch (type) {
    case 'image':
      return 'bg-pink-500/10 text-pink-500';
    case 'video':
      return 'bg-blue-500/10 text-blue-500';
    case 'pdf':
      return 'bg-red-500/10 text-red-500';
    case 'archive':
      return 'bg-yellow-500/10 text-yellow-500';
    case 'document':
      return 'bg-sky-500/10 text-sky-400';
    case 'folder':
      return 'bg-amber-500/10 text-amber-400';
    default:
      return 'bg-gray-400/10 text-gray-400';
  }
};

const getPrivacyBadge = (privacy: FileData['privacy']) => {
  if (privacy === 'public') return { label: 'Public', icon: Globe, className: 'bg-emerald-500/10 text-emerald-400' };
  if (privacy === 'password') return { label: 'Protected', icon: ShieldAlert, className: 'bg-amber-500/10 text-amber-400' };
  return { label: 'Private', icon: Lock, className: 'bg-orange-500/10 text-orange-400' };
};

interface FileCardProps {
  file: FileData;
}

const FileActions: React.FC<{ file: FileData; compact?: boolean }> = ({ file, compact = false }) => {
  const {
    copyShareLink,
    deletePermanently,
    downloadFile,
    moveToTrash,
    renameFile,
    restoreFromTrash,
    setPreviewFile,
    toggleFavorite,
    toggleShareable,
  } = useAppContext();
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(file.name);

  const buttonClass = compact
    ? 'p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all'
    : 'flex-1 py-2 bg-[#1F2937] hover:bg-[#2B3548] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2';

  const saveRename = () => {
    renameFile(file.id, name);
    setRenaming(false);
  };

  return (
    <div className="space-y-3">
      {renaming && (
        <div className="flex items-center gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 bg-[#0B0F19] border border-[#1F2937] px-3 py-2 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button onClick={saveRename} className="px-3 py-2 bg-purple-600 text-white rounded-xl text-xs font-semibold">
            Save
          </button>
        </div>
      )}
      <div className="flex items-center gap-2 flex-wrap">
        <button className={buttonClass} onClick={() => setPreviewFile(file)} title="Preview file">
          <Eye className="w-4 h-4" />
          {!compact && 'Preview'}
        </button>
        <button className={buttonClass} onClick={() => downloadFile(file.id)} title="Download file">
          <Download className="w-4 h-4" />
          {!compact && 'Download'}
        </button>
        {file.status !== 'trash' && (
          <button className={buttonClass} onClick={() => copyShareLink(file.id)} title="Copy share link">
            <Link2 className="w-4 h-4" />
            {!compact && 'Share'}
          </button>
        )}
        <button className={buttonClass} onClick={() => toggleFavorite(file.id)} title="Toggle favorite">
          <Star className={`w-4 h-4 ${file.isFavorite ? 'fill-current text-amber-400' : ''}`} />
          {!compact && 'Favorite'}
        </button>
        {file.status !== 'trash' ? (
          <button className={buttonClass} onClick={() => moveToTrash(file.id)} title="Move to trash">
            <Trash2 className="w-4 h-4" />
            {!compact && 'Trash'}
          </button>
        ) : (
          <>
            <button className={buttonClass} onClick={() => restoreFromTrash(file.id)} title="Restore file">
              <Undo2 className="w-4 h-4" />
              {!compact && 'Restore'}
            </button>
            <button className={buttonClass} onClick={() => deletePermanently(file.id)} title="Delete permanently">
              <Trash2 className="w-4 h-4" />
              {!compact && 'Delete'}
            </button>
          </>
        )}
        {file.status !== 'trash' && (
          <button className={buttonClass} onClick={() => setRenaming((current) => !current)} title="Rename file">
            <Pencil className="w-4 h-4" />
            {!compact && 'Rename'}
          </button>
        )}
        {file.status !== 'trash' && (
          <button className={buttonClass} onClick={() => toggleShareable(file.id)} title="Toggle public link">
            <Globe className="w-4 h-4" />
            {!compact && 'Link'}
          </button>
        )}
      </div>
    </div>
  );
};

export const FileCard: React.FC<FileCardProps> = ({ file }) => {
  const privacy = getPrivacyBadge(file.privacy);
  const PrivacyIcon = privacy.icon;

  return (
    <div className="bg-[#111827] border border-[#1F2937] p-5 rounded-2xl hover:border-purple-500/40 hover:bg-[#151D2B] transition-all group relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${getFileColor(file.type)}`}>
          <div className="w-6 h-6">{getFileIcon(file.type)}</div>
        </div>
        <button className="text-gray-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-gray-800">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>
      <div className="relative mb-4">
        <h3 className="font-semibold text-white truncate group-hover:text-purple-400 transition-colors" title={file.name}>
          {file.name}
        </h3>
        <p className="text-xs text-gray-500 flex items-center gap-2 mt-1 flex-wrap">
          <span>{file.size}</span>
          <span className="w-1 h-1 bg-gray-700 rounded-full" />
          <span>{file.modified}</span>
          <span className="w-1 h-1 bg-gray-700 rounded-full" />
          <span>v{file.version}</span>
        </p>
      </div>
      <div className="relative flex items-center justify-between mb-4 gap-3 flex-wrap">
        <div className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider inline-flex items-center gap-1.5 ${privacy.className}`}>
          <PrivacyIcon className="w-3 h-3" />
          {privacy.label}
        </div>
        <div className="text-[11px] text-gray-500">
          {file.views} views • {file.downloads} downloads
        </div>
      </div>
      <div className="relative opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
        <FileActions file={file} compact />
      </div>
    </div>
  );
};

export const FileListItem: React.FC<FileCardProps> = ({ file }) => {
  const privacy = getPrivacyBadge(file.privacy);
  const PrivacyIcon = privacy.icon;
  const searchableDate = useMemo(() => formatDateLabel(file.updatedAt), [file.updatedAt]);

  return (
    <tr className="hover:bg-[#111827]/50 transition-colors group align-top">
      <td className="py-4 px-4">
        <div className="flex items-center gap-3 min-w-[240px]">
          <div className={`p-2 rounded-lg ${getFileColor(file.type)}`}>
            <div className="w-5 h-5">{getFileIcon(file.type)}</div>
          </div>
          <div>
            <p className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">{file.name}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.18em]">{file.type} • {file.folder}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-sm text-gray-400">{file.size}</td>
      <td className="py-4 px-4 text-sm text-gray-400">{searchableDate}</td>
      <td className="py-4 px-4">
        <div className="flex flex-col gap-2">
          <div className={`text-[10px] px-2 py-1 rounded-full w-fit font-bold uppercase tracking-wider inline-flex items-center gap-1.5 ${privacy.className}`}>
            <PrivacyIcon className="w-3 h-3" />
            {privacy.label}
          </div>
          <span className="text-[11px] text-gray-500">
            {file.shareable ? 'Link enabled' : 'Internal only'}
          </span>
        </div>
      </td>
      <td className="py-4 px-4 text-right min-w-[320px]">
        <FileActions file={file} compact />
      </td>
    </tr>
  );
};

export const FilePreviewModal: React.FC = () => {
  const { previewFile, setPreviewFile, downloadFile } = useAppContext();

  if (!previewFile) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setPreviewFile(null)}>
      <div
        className="w-full max-w-3xl bg-[#111827] border border-[#1F2937] rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-[#1F2937] flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">{previewFile.name}</h3>
            <p className="text-sm text-gray-500">
              {previewFile.mimeType} • {previewFile.size} • {previewFile.privacy}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => downloadFile(previewFile.id)} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold">
              Download
            </button>
            <button onClick={() => setPreviewFile(null)} className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-semibold">
              Close
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="min-h-[320px] rounded-2xl border border-dashed border-[#2D3748] bg-[#0B0F19] flex items-center justify-center text-center p-6">
            {previewFile.type === 'image' && previewFile.previewUrl ? (
              <img src={previewFile.previewUrl} alt={previewFile.name} className="max-h-[460px] rounded-2xl object-contain" />
            ) : previewFile.type === 'video' && previewFile.previewUrl ? (
              <video controls className="w-full max-h-[460px] rounded-2xl" src={previewFile.previewUrl} />
            ) : previewFile.type === 'pdf' ? (
              <div className="space-y-4">
                <FileText className="w-16 h-16 text-red-500 mx-auto" />
                <div>
                  <p className="text-white font-semibold">PDF preview placeholder</p>
                  <p className="text-sm text-gray-500">This demo includes metadata preview and real download behavior.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto">{getFileIcon(previewFile.type)}</div>
                <div>
                  <p className="text-white font-semibold">Preview ready for {previewFile.type}</p>
                  <p className="text-sm text-gray-500">Version {previewFile.version} • Updated {formatDateLabel(previewFile.updatedAt)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
