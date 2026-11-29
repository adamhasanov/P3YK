import type { ReactNode } from 'react';
import { Shield, RefreshCw, User } from 'lucide-react';
import NotificationBell from './NotificationBell';

interface TopBarProps {
  centerContent?: ReactNode;
}

export default function TopBar({ centerContent }: TopBarProps) {
  return (
    <header className="h-16 shrink-0 flex items-center justify-between px-6 border-b border-[#1c1f27] bg-[#0d0f14]">
      <div className="text-xl font-extrabold text-white tracking-tight shrink-0">P3YK</div>

      <div className="flex-1 flex justify-center px-4 min-w-0">{centerContent}</div>

      <div className="flex items-center gap-5 shrink-0">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="tracking-widest text-[#6b7280]">SYSTEM STATUS:</span>
          <span className="text-emerald-400">LIVE</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6b7280]">
          <RefreshCw size={12} />
          <span className="tracking-widest">SYNC: 2m AGO</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="w-9 h-9 rounded-full bg-[#14161c] border border-[#242832] flex items-center justify-center text-[#9ca3af] hover:text-[#FFD400] hover:border-[#FFD400]/40 transition-colors"
            aria-label="Security shield"
          >
            <Shield size={16} />
          </button>
          <button
            className="w-9 h-9 rounded-full bg-[#14161c] border border-[#242832] flex items-center justify-center text-[#9ca3af] hover:text-[#FFD400] hover:border-[#FFD400]/40 transition-colors"
            aria-label="Refresh data"
          >
            <RefreshCw size={16} />
          </button>
          <NotificationBell />
          <button
            className="w-9 h-9 rounded-full bg-[#FFD400]/10 border border-[#FFD400]/40 flex items-center justify-center text-[#FFD400]"
            aria-label="Operator avatar"
          >
            <User size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
