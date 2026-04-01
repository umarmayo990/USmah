import React from 'react';
import { ArrowRight, CloudUpload, Globe, HardDrive, Lock, Monitor, ShieldCheck, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#E5E7EB]">
      <nav className="fixed top-0 w-full z-50 bg-[#0B0F19]/80 backdrop-blur-lg border-b border-[#1F2937]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
              <CloudUpload className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">CloudVault</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#security" className="hover:text-white transition-colors">Security</a>
            <Link to="/login" className="text-white hover:text-purple-400 transition-colors">Sign In</Link>
            <Link to="/dashboard" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-purple-600/20 active:scale-95">Open Demo</Link>
          </div>
        </div>
      </nav>

      <section className="pt-40 pb-20 px-6 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-purple-600/10 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-[#1E1B4B]/30 border border-purple-500/20 px-4 py-1.5 rounded-full text-purple-400 text-xs font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3" />
              Advanced File Sharing SaaS
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
              File sharing and cloud storage built for modern teams.
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
              Upload large files, manage folders, create secure public links, monitor analytics, control storage usage, and switch between user and admin dashboards in one polished experience.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/login" className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-2xl shadow-purple-600/30 active:scale-95 flex items-center justify-center gap-3">
                Launch Platform
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/admin" className="w-full sm:w-auto bg-[#111827] border border-[#1F2937] hover:bg-[#1F2937] text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 text-center">
                Admin Preview
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1F2937] bg-[#111827] p-6 shadow-2xl">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Storage Usage', '72%'],
                ['Active Links', '18'],
                ['Weekly Downloads', '1.8K'],
                ['Team Members', '24'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4">
                  <p className="text-sm text-gray-400">{label}</p>
                  <p className="text-2xl font-bold text-white mt-2">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-[#1F2937] p-5 bg-gradient-to-br from-purple-600/10 to-transparent">
              <div className="flex items-center justify-between mb-4">
                <p className="text-white font-semibold">Share Controls</p>
                <span className="text-xs text-emerald-400 font-bold uppercase">Protected</span>
              </div>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center justify-between"><span>Password links</span><span>Enabled</span></div>
                <div className="flex items-center justify-between"><span>Expiry rules</span><span>Enabled</span></div>
                <div className="flex items-center justify-between"><span>Antivirus scan</span><span>Enabled</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">Enterprise-grade features</h2>
          <p className="text-gray-400">Everything required for a MediaFire-inspired modern storage platform.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: ShieldCheck, title: 'Secure Sharing', desc: 'Password links, private files, expiry dates, and protected downloads.', color: 'text-blue-500' },
            { icon: HardDrive, title: 'Large Storage', desc: 'Chunk upload workflows and scalable cloud storage concepts across AWS S3 and local storage.', color: 'text-purple-500' },
            { icon: Lock, title: 'Strong Security', desc: 'Encryption, OTP verification, rate limiting, and anti-virus scan controls.', color: 'text-red-500' },
            { icon: Globe, title: 'Public Delivery', desc: 'Copy public links and track view/download activity with analytics.', color: 'text-emerald-500' },
            { icon: Monitor, title: 'Responsive UI', desc: 'Modern SaaS dashboard experience with sidebar, topbar, and mobile-friendly layouts.', color: 'text-orange-500' },
            { icon: Users, title: 'Admin Control', desc: 'Block users, inspect usage, manage reports, and configure platform settings.', color: 'text-pink-500' },
          ].map((feat) => (
            <div key={feat.title} className="bg-[#111827] border border-[#1F2937] p-8 rounded-3xl hover:border-purple-500/30 transition-all group">
              <div className="p-4 rounded-2xl bg-gray-800 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <feat.icon className={`w-8 h-8 ${feat.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feat.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="py-20 px-6 border-y border-[#1F2937] bg-[#111827]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            ['Free', '10GB storage', 'Ads supported, public links, standard download speed'],
            ['Pro', '100GB storage', 'No ads, faster downloads, priority support, larger uploads'],
            ['Business', '1TB+ storage', 'Admin controls, team workflows, advanced analytics, API access'],
          ].map(([plan, storage, desc]) => (
            <div key={plan} className="rounded-3xl border border-[#1F2937] bg-[#0B0F19] p-8">
              <p className="text-sm text-purple-400 font-bold uppercase tracking-[0.2em]">{plan}</p>
              <h3 className="text-3xl font-black text-white mt-3">{storage}</h3>
              <p className="text-gray-500 mt-4 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="security" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl border border-[#1F2937] bg-[#111827] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-3xl font-black text-white">Ready to manage files like a real SaaS?</h3>
            <p className="text-gray-400 mt-3 max-w-2xl">Open the functional demo and test uploads, favorites, trash restore, search, analytics, settings persistence, and admin moderation flows.</p>
          </div>
          <Link to="/dashboard" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-2xl font-bold whitespace-nowrap">
            Open Functional Demo
          </Link>
        </div>
      </section>
    </div>
  );
};
