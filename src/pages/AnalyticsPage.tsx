import React from 'react';
import { Activity, Download, Eye, Link2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { analyticsChartData } from '../mockData';
import { SectionHeader } from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

export const AnalyticsPage: React.FC = () => {
  const { analytics } = useAppContext();

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="Analytics"
        description="Track file views, downloads, and distribution activity across your cloud workspace."
      />
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { label: 'Total Views', value: analytics.totalViews, icon: Eye, tone: 'text-sky-400' },
          { label: 'Downloads', value: analytics.totalDownloads, icon: Download, tone: 'text-purple-400' },
          { label: 'Active Links', value: analytics.publicLinks, icon: Link2, tone: 'text-emerald-400' },
        ].map((item) => (
          <div key={item.label} className="bg-[#111827] border border-[#1F2937] rounded-2xl p-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">{item.label}</p>
              <p className="text-3xl font-bold text-white mt-2">{item.value}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <item.icon className={`w-5 h-5 ${item.tone}`} />
            </div>
          </div>
        ))}
      </section>
      <section className="bg-[#111827] border border-[#1F2937] rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="w-5 h-5 text-purple-400" />
          <div>
            <h2 className="text-xl font-bold text-white">Weekly Engagement</h2>
            <p className="text-sm text-gray-500">Uploads versus downloads over the last 7 days</p>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsChartData}>
              <defs>
                <linearGradient id="analyticsUploads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <XAxis dataKey="date" stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#6B7280" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #1F2937', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="downloads" stroke="#7C3AED" fill="url(#analyticsUploads)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};
