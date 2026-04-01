import React, { useMemo, useRef, useState } from 'react';
import { CheckCircle2, CloudUpload, File, Globe, Loader2, Lock, ShieldCheck, X } from 'lucide-react';
import { defaultExpiryDate, useAppContext } from '../context/AppContext';

interface UploadItem {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'uploading' | 'completed';
}

export const UploadPage: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { settings, uploadFiles } = useAppContext();
  const [isDragging, setIsDragging] = useState(false);
  const [privacy, setPrivacy] = useState<'public' | 'private' | 'password'>('private');
  const [password, setPassword] = useState('');
  const [expiryEnabled, setExpiryEnabled] = useState(true);
  const [expiryDate, setExpiryDate] = useState(defaultExpiryDate());
  const [queue, setQueue] = useState<UploadItem[]>([]);

  const maxLabel = useMemo(() => `${settings.maxFileSizeGb}GB per file`, [settings.maxFileSizeGb]);

  const pushUploads = (selectedFiles: File[]) => {
    if (!selectedFiles.length) return;

    const entries = selectedFiles.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      progress: 0,
      status: 'uploading' as const,
    }));

    setQueue((current) => [...entries, ...current]);

    entries.forEach((entry, index) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setQueue((current) =>
          current.map((item) =>
            item.id === entry.id ? { ...item, progress, status: progress >= 100 ? 'completed' : 'uploading' } : item,
          ),
        );
        if (progress >= 100) clearInterval(interval);
      }, 120 + index * 30);
    });

    uploadFiles(selectedFiles, {
      privacy,
      expiresAt: expiryEnabled ? expiryDate : undefined,
      password: privacy === 'password' ? password : undefined,
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    pushUploads(selected);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    pushUploads(Array.from(e.dataTransfer.files));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Upload Files</h1>
        <p className="text-gray-400">Drag, drop, and upload files with privacy controls, expiry date, and encryption-ready handling. Supports {maxLabel}.</p>
      </div>

      <input ref={inputRef} type="file" multiple className="hidden" onChange={handleInputChange} />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center transition-all cursor-pointer ${
          isDragging ? 'border-purple-500 bg-purple-500/5 scale-[1.01]' : 'border-[#1F2937] bg-[#111827] hover:border-gray-700'
        }`}
        onClick={() => inputRef.current?.click()}
      >
        <div className="w-20 h-20 bg-purple-600/10 rounded-full flex items-center justify-center mb-6">
          <CloudUpload className={`w-10 h-10 ${isDragging ? 'text-purple-400 animate-bounce' : 'text-purple-600'}`} />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Drag and drop files here</h3>
        <p className="text-gray-500 mb-8 text-center">or click to browse from your computer, external drive, or local workspace</p>
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-purple-600/20 active:scale-95">
          Select Files
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#111827] border border-[#1F2937] p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-purple-500" />
            <h4 className="font-semibold text-white">Privacy</h4>
          </div>
          <select value={privacy} onChange={(e) => setPrivacy(e.target.value as 'public' | 'private' | 'password')} className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-gray-300 rounded-xl p-3 outline-none">
            <option value="public">Public</option>
            <option value="private">Private</option>
            <option value="password">Password Protected</option>
          </select>
          {privacy === 'password' && (
            <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter access password" className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-gray-300 rounded-xl p-3 outline-none" />
          )}
        </div>

        <div className="bg-[#111827] border border-[#1F2937] p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-blue-500" />
            <h4 className="font-semibold text-white">Expiry</h4>
          </div>
          <label className="flex items-center justify-between bg-[#0B0F19] border border-[#1F2937] rounded-xl px-4 py-3 text-sm">
            <span className="text-gray-300">Enable expiry date</span>
            <input type="checkbox" checked={expiryEnabled} onChange={(e) => setExpiryEnabled(e.target.checked)} />
          </label>
          <input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} disabled={!expiryEnabled} className="w-full bg-[#0B0F19] border border-[#1F2937] text-sm text-gray-300 rounded-xl p-3 outline-none disabled:opacity-50" />
        </div>

        <div className="bg-[#111827] border border-[#1F2937] p-5 rounded-2xl">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h4 className="font-semibold text-white">Security</h4>
          </div>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-center justify-between"><span>AES-256 Encryption</span><span className="text-emerald-400">Enabled</span></div>
            <div className="flex items-center justify-between"><span>Anti-virus Scan</span><span className="text-emerald-400">{settings.antivirusEnabled ? 'Enabled' : 'Disabled'}</span></div>
            <div className="flex items-center justify-between"><span>OTP Verification</span><span className="text-emerald-400">{settings.otpEnabled ? 'Enabled' : 'Disabled'}</span></div>
          </div>
        </div>
      </div>

      {queue.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            Active Uploads
            <span className="bg-purple-600 text-[10px] px-2 py-0.5 rounded-full">{queue.length}</span>
          </h3>
          <div className="bg-[#111827] border border-[#1F2937] rounded-3xl overflow-hidden divide-y divide-[#1F2937]">
            {queue.map((file) => (
              <div key={file.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="p-2 bg-gray-800 rounded-xl">
                    <File className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{file.name}</p>
                    <p className="text-xs text-gray-500">{file.size} • {file.status}</p>
                    {file.status === 'uploading' && (
                      <div className="w-full bg-gray-800 h-1 rounded-full mt-2 overflow-hidden">
                        <div className="bg-purple-500 h-full rounded-full transition-all duration-300" style={{ width: `${file.progress}%` }} />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {file.status === 'completed' ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />}
                  <button onClick={() => setQueue((current) => current.filter((item) => item.id !== file.id))} className="p-2 text-gray-500 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
