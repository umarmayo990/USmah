import React from 'react';
import { Activity, ArrowUpRight, DollarSign, FileWarning, HardDrive, Settings, ShieldCheck, UserCheck, UserX, Users } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { adminReports, analyticsChartData } from '../mockData';
import { formatStorage, useAppContext } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { analytics, files, settings, storageLimit, storageUsed, toggleUserBlock, updateSettings, users } = useAppContext();
  const activeUsers = users.filter((user) => user.status === 'active').length;
  const blockedUsers = users.filter((user) => user.status === 'blocked').length;

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <ShieldCheck className="text-purple-500 w-8 h-8" />
            Admin Overview
          </h1>
          <p className="text-gray-400">Monitor platform health, users, storage, reports, security settings, and monetization controls.</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button className="bg-[#111827] border border-[#1F2937] text-gray-300 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#1F2937] transition-all">Download Report</button>
          <button onClick={() => updateSettings({ maintenanceMode: !settings.maintenanceMode })} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all">
            {settings.maintenanceMode ? 'Disable Maintenance' : 'System Settings'}
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: users.length, change: `${activeUsers} active`, icon: Users, color: 'text-blue-500' },
          { label: 'Blocked Users', value: blockedUsers, change: 'Moderation status', icon: UserX, color: 'text-red-500' },
          { label: 'Platform Storage', value: formatStorage(storageUsed), change: `${analytics.storagePercent}% utilized`, icon: HardDrive, color: 'text-purple-500' },
          { label: 'Monthly Revenue', value: '$8,420', change: settings.allowAds ? 'Ads enabled' : 'Premium only', icon: DollarSign, color: 'text-emerald-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-[#111827] border border-[#1F2937] p-6 rounded-2xl hover:border-purple-500/30 transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gray-800 group-hover:bg-purple-500/10 transition-colors">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-green-500">
                {stat.change}
                <ArrowUpRight className="w-3 h-3" />
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-400 mb-1">{stat.label}</h3>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111827] border border-[#1F2937] p-6 rounded-3xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-500" />
              Upload Activity
            </h3>
            <span className="text-xs text-gray-500">Last 7 days</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsChartData}>
                <defs>
                  <linearGradient id="colorUploads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="date" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #1F2937', borderRadius: '12px' }} itemStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="uploads" stroke="#7C3AED" fillOpacity={1} fill="url(#colorUploads)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111827] border border-[#1F2937] p-6 rounded-3xl">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2">
            <FileWarning className="w-4 h-4 text-red-500" />
            Recent Reports
          </h3>
          <div className="space-y-4">
            {adminReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-[#1F2937]/50 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <FileWarning className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{report.type} Report</p>
                    <p className="text-xs text-gray-500">File: {report.file} • Reported by {report.reporter}</p>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${report.severity === 'critical' ? 'bg-red-500/10 text-red-400' : report.severity === 'high' ? 'bg-orange-500/10 text-orange-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                  {report.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-[1fr_0.75fr] gap-6">
        <section className="bg-[#111827] border border-[#1F2937] rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-[#1F2937] flex items-center justify-between">
            <h3 className="font-bold text-white">Manage Users</h3>
            <span className="text-sm text-purple-400 font-semibold">{activeUsers} active users</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#0B0F19]/50 border-b border-[#1F2937]">
                <tr>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase">User</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase">Plan</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase">Storage</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2937]">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-[#1F2937]/30 transition-all">
                    <td className="py-4 px-6">
                      <div>
                        <p className="text-sm font-medium text-white">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider ${user.plan === 'Business' ? 'bg-blue-500/10 text-blue-400' : user.plan === 'Pro' ? 'bg-purple-500/10 text-purple-400' : 'bg-gray-500/10 text-gray-400'}`}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="w-24 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-purple-500 h-full" style={{ width: `${user.storageUsed}%` }} />
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`flex items-center gap-1 text-xs ${user.status === 'active' ? 'text-green-500' : 'text-red-500'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`} />
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button onClick={() => toggleUserBlock(user.id)} className={`p-2 rounded-lg transition-all ${user.status === 'active' ? 'text-gray-500 hover:text-red-500 hover:bg-red-500/10' : 'text-gray-500 hover:text-green-500 hover:bg-green-500/10'}`}>
                        {user.status === 'active' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-[#111827] border border-[#1F2937] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="font-bold text-white">Platform Controls</h3>
              <p className="text-sm text-gray-500">Quick admin toggles</p>
            </div>
          </div>
          {[
            { key: 'allowAds', label: 'Ads Enabled', value: settings.allowAds },
            { key: 'googleLoginEnabled', label: 'Google Login', value: settings.googleLoginEnabled },
            { key: 'otpEnabled', label: 'OTP Enabled', value: settings.otpEnabled },
            { key: 'antivirusEnabled', label: 'Anti-virus Scan', value: settings.antivirusEnabled },
            { key: 'rateLimitingEnabled', label: 'Rate Limiting', value: settings.rateLimitingEnabled },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 rounded-2xl bg-[#0B0F19] border border-[#1F2937]">
              <span className="text-white font-medium">{item.label}</span>
              <span className={`text-xs font-bold uppercase tracking-widest ${item.value ? 'text-emerald-400' : 'text-gray-500'}`}>{item.value ? 'On' : 'Off'}</span>
            </div>
          ))}
          <div className="p-4 rounded-2xl bg-[#0B0F19] border border-[#1F2937]">
            <p className="text-sm text-gray-400 mb-1">Stored files</p>
            <p className="text-2xl font-bold text-white">{files.length}</p>
            <p className="text-xs text-gray-500 mt-2">Platform capacity: {formatStorage(storageLimit)}</p>
          </div>
        </section>
      </section>
    </div>
  );
};
