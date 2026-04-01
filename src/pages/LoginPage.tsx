import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CloudUpload, Lock, Mail, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('john@cloudvault.app');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setRole } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setRole(email.includes('admin') ? 'admin' : 'user');
      navigate(email.includes('admin') ? '/admin' : '/dashboard');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/5 rounded-full blur-[120px] -z-10 animate-pulse" />

      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
              <CloudUpload className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">CloudVault</span>
          </Link>
          <h2 className="text-3xl font-black text-white">Secure sign in</h2>
          <p className="mt-2 text-gray-400">Use demo credentials to access the functional platform.</p>
        </div>

        <div className="bg-[#111827] border border-[#1F2937] p-8 rounded-3xl shadow-2xl space-y-6">
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-500" />
                </div>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="block w-full pl-10 pr-3 py-3 bg-[#0B0F19] border border-[#1F2937] rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 text-gray-300 placeholder-gray-600 text-sm transition-all" placeholder="name@company.com" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-500" />
                </div>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required className="block w-full pl-10 pr-3 py-3 bg-[#0B0F19] border border-[#1F2937] rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 text-gray-300 placeholder-gray-600 text-sm transition-all" placeholder="••••••••" />
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-black text-lg transition-all shadow-xl shadow-purple-600/20 active:scale-95 flex items-center justify-center gap-2">
              {isLoading ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <>Sign In <ArrowRight className="w-5 h-5" /></>}
            </button>
          </form>

          <div className="grid grid-cols-1 gap-3 text-sm">
            <button onClick={() => { setRole('user'); navigate('/dashboard'); }} className="py-3 bg-[#0B0F19] border border-[#1F2937] rounded-xl hover:bg-[#1F2937] transition-all text-white font-semibold">
              Continue as User Demo
            </button>
            <button onClick={() => { setRole('admin'); navigate('/admin'); }} className="py-3 bg-[#0B0F19] border border-[#1F2937] rounded-xl hover:bg-[#1F2937] transition-all text-white font-semibold">
              Continue as Admin Demo
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-purple-600/5 border border-purple-500/10 p-4 rounded-2xl">
          <AlertCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
          <p className="text-xs text-gray-400 leading-relaxed">Email verification, forgot password, Google login, JWT auth, and OTP verification are represented in the UI flow for this frontend demo.</p>
        </div>

        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-4 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <p className="text-xs text-gray-400">Tip: use an email containing <span className="text-white font-semibold">admin</span> to auto-open the admin dashboard after sign in.</p>
        </div>
      </div>
    </div>
  );
};
