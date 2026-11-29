import { Shield, TriangleAlert, Settings } from 'lucide-react';
import { NAV_ITEMS } from '../../pages/ministry/mockMinistryData';
import type { MinistryNavKey } from '../../pages/ministry/types';

interface SidebarProps {
  active: MinistryNavKey;
  onNavChange: (key: MinistryNavKey) => void;
  onReportOutbreak: () => void;
  onSettingsClick?: () => void;
}

export default function Sidebar({
  active,
  onNavChange,
  onReportOutbreak,
  onSettingsClick,
}: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 border-r border-[#1c1f27] bg-[#0d0f14] flex flex-col">
      <div className="px-5 pt-6 pb-5 border-b border-[#1c1f27]">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-lg bg-[#FFD400]/10 border border-[#FFD400]/30 flex items-center justify-center shrink-0">
            <Shield size={16} className="text-[#FFD400]" />
          </div>
          <p className="text-white font-extrabold text-sm tracking-tight">NATIONAL COMMAND</p>
        </div>
        <p className="text-[#6b7280] text-[10px] font-semibold uppercase tracking-widest pl-[42px]">
          Sovereign Biosecurity
        </p>
      </div>

      <div className="px-4 pt-4">
        <button
          onClick={onReportOutbreak}
          className="w-full flex items-center justify-center gap-2 bg-[#FFD400] text-black font-extrabold rounded-xl py-3 text-xs tracking-wide"
        >
          <TriangleAlert size={14} /> REPORT OUTBREAK
        </button>
      </div>

      <nav className="flex-1 px-3 pt-5 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNavChange(item.key)}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-[#FFD400]/10 text-[#FFD400]'
                  : 'text-[#9ca3af] hover:bg-[#14161c] hover:text-white'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-[#FFD400]" />
              )}
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-5 pt-3 border-t border-[#1c1f27]">
        <button
          onClick={onSettingsClick}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#9ca3af] hover:bg-[#14161c] hover:text-white transition-colors"
        >
          <Settings size={16} /> Settings
        </button>
      </div>
    </aside>
  );
}
