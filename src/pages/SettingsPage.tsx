import React from 'react';
import { Save, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { useAppContext } from '../context/AppContext';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings } = useAppContext();

  const toggles: Array<{ key: keyof typeof settings; label: string; description: string }> = [
    { key: 'allowAds', label: 'Ad Support', description: 'Allow Google AdSense placements on public download pages.' },
    { key: 'googleLoginEnabled', label: 'Google Login', description: 'Enable social sign-in for new and returning users.' },
    { key: 'otpEnabled', label: 'OTP Verification', description: 'Require OTP validation during sensitive auth flows.' },
    { key: 'antivirusEnabled', label: 'Anti-virus Scan', description: 'Scan incoming uploads before they become public.' },
    { key: 'rateLimitingEnabled', label: 'Rate Limiting', description: 'Protect auth and public links from abuse.' },
    { key: 'maintenanceMode', label: 'Maintenance Mode', description: 'Temporarily restrict the application for maintenance.' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <SectionHeader
        title="Settings"
        description="Control platform security, authentication, monetization, and upload limits from a central settings panel."
      />

      <section className="grid grid-cols-1 lg:grid-cols-[1fr_0.6fr] gap-6">
        <div className="bg-[#111827] border border-[#1F2937] rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <div>
              <h2 className="text-xl font-bold text-white">Security & Auth Controls</h2>
              <p className="text-sm text-gray-500">Functional toggles stored in local persistence</p>
            </div>
          </div>

          {toggles.map((toggle) => (
            <div key={toggle.key} className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#0B0F19] border border-[#1F2937]">
              <div>
                <p className="text-white font-semibold">{toggle.label}</p>
                <p className="text-sm text-gray-500">{toggle.description}</p>
              </div>
              <button
                onClick={() => updateSettings({ [toggle.key]: !settings[toggle.key] } as Partial<typeof settings>)}
                className={`w-14 h-8 rounded-full relative transition-colors ${settings[toggle.key] ? 'bg-purple-600' : 'bg-[#1F2937]'}`}
              >
                <span className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${settings[toggle.key] ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-[#111827] border border-[#1F2937] rounded-3xl p-6 space-y-5">
          <h2 className="text-xl font-bold text-white">System Limits</h2>
          <label className="block space-y-2">
            <span className="text-sm text-gray-400">Max file size (GB)</span>
            <input
              type="number"
              value={settings.maxFileSizeGb}
              onChange={(e) => updateSettings({ maxFileSizeGb: Number(e.target.value) || 1 })}
              className="w-full bg-[#0B0F19] border border-[#1F2937] rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm text-gray-400">Storage limit (GB)</span>
            <input
              type="number"
              value={settings.storageLimitGb}
              onChange={(e) => updateSettings({ storageLimitGb: Number(e.target.value) || 10 })}
              className="w-full bg-[#0B0F19] border border-[#1F2937] rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </label>
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl font-semibold inline-flex items-center justify-center gap-2">
            <Save className="w-4 h-4" />
            Saved Automatically
          </button>
        </div>
      </section>
    </div>
  );
};
