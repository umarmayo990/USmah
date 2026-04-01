import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { addDays, format } from 'date-fns';
import type { FileData, PlatformSettings, PlatformUser, UserRole } from '../types';
import { initialFiles, initialUsers, initialSettings } from '../mockData';

interface UploadOptions {
  privacy: FileData['privacy'];
  expiresAt?: string;
  password?: string;
}

interface AppContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  files: FileData[];
  users: PlatformUser[];
  settings: PlatformSettings;
  notifications: string[];
  storageUsed: number;
  storageLimit: number;
  visibleFiles: FileData[];
  recentFiles: FileData[];
  favoriteFiles: FileData[];
  sharedFiles: FileData[];
  trashFiles: FileData[];
  analytics: {
    totalFiles: number;
    totalDownloads: number;
    totalViews: number;
    publicLinks: number;
    storagePercent: number;
  };
  uploadFiles: (selected: File[], options: UploadOptions) => void;
  createFolder: (name: string) => void;
  toggleFavorite: (id: string) => void;
  moveToTrash: (id: string) => void;
  restoreFromTrash: (id: string) => void;
  deletePermanently: (id: string) => void;
  renameFile: (id: string, name: string) => void;
  toggleShareable: (id: string) => void;
  updatePrivacy: (id: string, privacy: FileData['privacy']) => void;
  copyShareLink: (id: string) => Promise<boolean>;
  downloadFile: (id: string) => void;
  previewFile: FileData | null;
  setPreviewFile: (file: FileData | null) => void;
  toggleUserBlock: (id: string) => void;
  updateSettings: (patch: Partial<PlatformSettings>) => void;
}

const STORAGE_KEYS = {
  files: 'cloudvault.files',
  users: 'cloudvault.users',
  settings: 'cloudvault.settings',
  role: 'cloudvault.role',
  theme: 'cloudvault.theme',
} as const;

const AppContext = createContext<AppContextValue | undefined>(undefined);

const safeRead = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

const formatFileSize = (size: number) => {
  if (size >= 1024 * 1024 * 1024) return `${(size / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  if (size >= 1024) return `${(size / 1024).toFixed(2)} KB`;
  return `${size} B`;
};

const deriveType = (file: File): FileData['type'] => {
  if (file.type.startsWith('image/')) return 'image';
  if (file.type.startsWith('video/')) return 'video';
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type.includes('zip') || file.type.includes('rar') || file.type.includes('tar')) return 'archive';
  return 'document';
};

const makeShareLink = (id: string) => `https://cloudvault.app/share/${id}`;

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>(() => safeRead(STORAGE_KEYS.role, 'user'));
  const [theme, setTheme] = useState<'dark' | 'light'>(() => safeRead(STORAGE_KEYS.theme, 'dark'));
  const [searchQuery, setSearchQuery] = useState('');
  const [files, setFiles] = useState<FileData[]>(() => safeRead(STORAGE_KEYS.files, initialFiles));
  const [users, setUsers] = useState<PlatformUser[]>(() => safeRead(STORAGE_KEYS.users, initialUsers));
  const [settings, setSettings] = useState<PlatformSettings>(() => safeRead(STORAGE_KEYS.settings, initialSettings));
  const [previewFile, setPreviewFile] = useState<FileData | null>(null);
  const [notifications] = useState<string[]>([
    '2 files finished uploading successfully.',
    'Your public link for Brand Assets.zip has been copied recently.',
    'Admin report queue needs attention.',
  ]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.files, JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.role, JSON.stringify(role));
  }, [role]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    document.documentElement.classList.toggle('light', theme === 'light');
    document.body.dataset.theme = theme;
  }, [theme]);

  const storageUsed = useMemo(
    () => files.filter((file) => file.status !== 'trash').reduce((total, file) => total + file.sizeBytes, 0),
    [files],
  );

  const storageLimit = settings.storageLimitGb * 1024 * 1024 * 1024;

  const visibleFiles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return files.filter((file) => {
      if (!query) return true;
      return [file.name, file.type, file.owner, file.privacy, file.status].some((value) =>
        value.toLowerCase().includes(query),
      );
    });
  }, [files, searchQuery]);

  const recentFiles = useMemo(
    () => [...visibleFiles].filter((file) => file.status === 'active').sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4),
    [visibleFiles],
  );

  const favoriteFiles = useMemo(() => visibleFiles.filter((file) => file.isFavorite && file.status !== 'trash'), [visibleFiles]);
  const sharedFiles = useMemo(() => visibleFiles.filter((file) => file.shareable && file.status !== 'trash'), [visibleFiles]);
  const trashFiles = useMemo(() => visibleFiles.filter((file) => file.status === 'trash'), [visibleFiles]);

  const analytics = useMemo(() => {
    const activeFiles = files.filter((file) => file.status !== 'trash');
    const totalDownloads = activeFiles.reduce((sum, file) => sum + file.downloads, 0);
    const totalViews = activeFiles.reduce((sum, file) => sum + file.views, 0);
    const publicLinks = activeFiles.filter((file) => file.shareable).length;
    return {
      totalFiles: activeFiles.length,
      totalDownloads,
      totalViews,
      publicLinks,
      storagePercent: Math.min(100, Math.round((storageUsed / storageLimit) * 100)),
    };
  }, [files, storageLimit, storageUsed]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  const uploadFiles = (selected: File[], options: UploadOptions) => {
    const today = new Date();
    const nextFiles = selected.map((file, index) => ({
      id: crypto.randomUUID(),
      name: file.name,
      type: deriveType(file),
      size: formatFileSize(file.size),
      sizeBytes: file.size,
      modified: 'Just now',
      owner: 'John Doe',
      status: 'active' as const,
      isFavorite: false,
      shareable: options.privacy !== 'private',
      privacy: options.privacy,
      views: 0,
      downloads: 0,
      createdAt: new Date(today.getTime() + index * 1000).toISOString(),
      updatedAt: new Date(today.getTime() + index * 1000).toISOString(),
      folder: 'Uploads',
      mimeType: file.type || 'application/octet-stream',
      previewUrl: file.type ? URL.createObjectURL(file) : undefined,
      extension: file.name.split('.').pop()?.toLowerCase() ?? 'file',
      password: options.privacy === 'password' ? options.password : undefined,
      expiresAt: options.expiresAt,
      shareLink: makeShareLink(file.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + index),
      version: 1,
      source: 'upload' as const,
    } satisfies FileData));

    setFiles((current) => [...nextFiles, ...current]);
  };

  const createFolder = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    setFiles((current) => [
      {
        id: crypto.randomUUID(),
        name: trimmed,
        type: 'folder',
        size: '—',
        sizeBytes: 0,
        modified: 'Just now',
        owner: 'John Doe',
        status: 'active',
        isFavorite: false,
        shareable: false,
        privacy: 'private',
        views: 0,
        downloads: 0,
        createdAt: now,
        updatedAt: now,
        folder: 'Workspace',
        mimeType: 'folder',
        extension: 'folder',
        shareLink: makeShareLink(trimmed.toLowerCase().replace(/[^a-z0-9]/g, '-')),
        version: 1,
        source: 'system',
      },
      ...current,
    ]);
  };

  const toggleFavorite = (id: string) => {
    setFiles((current) => current.map((file) => (file.id === id ? { ...file, isFavorite: !file.isFavorite } : file)));
  };

  const moveToTrash = (id: string) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? { ...file, status: 'trash', modified: 'Moved to trash', updatedAt: new Date().toISOString() }
          : file,
      ),
    );
  };

  const restoreFromTrash = (id: string) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? { ...file, status: 'active', modified: 'Restored just now', updatedAt: new Date().toISOString() }
          : file,
      ),
    );
  };

  const deletePermanently = (id: string) => {
    setFiles((current) => current.filter((file) => file.id !== id));
    setPreviewFile((current) => (current?.id === id ? null : current));
  };

  const renameFile = (id: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setFiles((current) =>
      current.map((file) =>
        file.id === id ? { ...file, name: trimmed, modified: 'Renamed just now', updatedAt: new Date().toISOString() } : file,
      ),
    );
  };

  const toggleShareable = (id: string) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? {
              ...file,
              shareable: !file.shareable,
              shareLink: makeShareLink(file.id),
              modified: 'Sharing updated',
              updatedAt: new Date().toISOString(),
            }
          : file,
      ),
    );
  };

  const updatePrivacy = (id: string, privacy: FileData['privacy']) => {
    setFiles((current) =>
      current.map((file) =>
        file.id === id
          ? {
              ...file,
              privacy,
              shareable: privacy !== 'private',
              modified: 'Privacy updated',
              updatedAt: new Date().toISOString(),
            }
          : file,
      ),
    );
  };

  const copyShareLink = async (id: string) => {
    const file = files.find((item) => item.id === id);
    if (!file) return false;
    const link = file.shareLink || makeShareLink(file.id);
    try {
      await navigator.clipboard.writeText(link);
      return true;
    } catch {
      const input = document.createElement('input');
      input.value = link;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      return true;
    }
  };

  const downloadFile = (id: string) => {
    const file = files.find((item) => item.id === id);
    if (!file) return;

    if (file.previewUrl) {
      const link = document.createElement('a');
      link.href = file.previewUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const blob = new Blob(
        [
          `CloudVault Demo Export\n\nName: ${file.name}\nType: ${file.type}\nPrivacy: ${file.privacy}\nViews: ${file.views}\nDownloads: ${file.downloads + 1}`,
        ],
        { type: 'text/plain;charset=utf-8' },
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${file.name}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }

    setFiles((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              downloads: item.downloads + 1,
              modified: 'Downloaded now',
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
  };

  const toggleUserBlock = (id: string) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id ? { ...user, status: user.status === 'blocked' ? 'active' : 'blocked' } : user,
      ),
    );
  };

  const updateSettings = (patch: Partial<PlatformSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  };

  const value = useMemo<AppContextValue>(
    () => ({
      role,
      setRole,
      theme,
      toggleTheme,
      searchQuery,
      setSearchQuery,
      files,
      users,
      settings,
      notifications,
      storageUsed,
      storageLimit,
      visibleFiles,
      recentFiles,
      favoriteFiles,
      sharedFiles,
      trashFiles,
      analytics,
      uploadFiles,
      createFolder,
      toggleFavorite,
      moveToTrash,
      restoreFromTrash,
      deletePermanently,
      renameFile,
      toggleShareable,
      updatePrivacy,
      copyShareLink,
      downloadFile,
      previewFile,
      setPreviewFile,
      toggleUserBlock,
      updateSettings,
    }),
    [
      role,
      theme,
      searchQuery,
      files,
      users,
      settings,
      notifications,
      storageUsed,
      storageLimit,
      visibleFiles,
      recentFiles,
      favoriteFiles,
      sharedFiles,
      trashFiles,
      analytics,
      previewFile,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const formatStorage = (bytes: number) => formatFileSize(bytes);
export const formatDateLabel = (date: string) => format(new Date(date), 'dd MMM yyyy');
export const defaultExpiryDate = () => addDays(new Date(), 7).toISOString().slice(0, 10);
