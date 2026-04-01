export type FileType = 'image' | 'pdf' | 'video' | 'document' | 'archive' | 'folder';
export type UserRole = 'guest' | 'user' | 'admin';

export interface FileData {
  id: string;
  name: string;
  type: FileType;
  size: string;
  sizeBytes: number;
  modified: string;
  owner: string;
  status: 'active' | 'archived' | 'trash';
  isFavorite: boolean;
  shareable: boolean;
  privacy: 'public' | 'private' | 'password';
  views: number;
  downloads: number;
  createdAt: string;
  updatedAt: string;
  folder: string;
  mimeType: string;
  extension: string;
  previewUrl?: string;
  password?: string;
  expiresAt?: string;
  shareLink?: string;
  version: number;
  source: 'seed' | 'upload' | 'system';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  storageUsed: number;
  storageLimit: number;
  isPremium: boolean;
}

export interface PlatformUser extends User {
  status: 'active' | 'blocked';
  plan: 'Free' | 'Pro' | 'Business';
  joinedAt: string;
  totalFiles: number;
}

export interface PlatformSettings {
  allowAds: boolean;
  maxFileSizeGb: number;
  storageLimitGb: number;
  maintenanceMode: boolean;
  googleLoginEnabled: boolean;
  otpEnabled: boolean;
  antivirusEnabled: boolean;
  rateLimitingEnabled: boolean;
}

export interface AnalyticsData {
  date: string;
  uploads: number;
  downloads: number;
}
