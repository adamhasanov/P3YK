import type { LucideIcon } from 'lucide-react';

interface ComingSoonPanelProps {
  label: string;
  icon: LucideIcon;
}

export default function ComingSoonPanel({ label, icon: Icon }: ComingSoonPanelProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center py-24">
      <div className="w-14 h-14 rounded-full bg-[#14161c] border border-[#242832] flex items-center justify-center mb-4">
        <Icon size={24} className="text-[#22d3ee]" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#22d3ee] mb-2">
        {label}
      </p>
      <h2 className="text-white font-extrabold text-lg">Module Coming Soon</h2>
      <p className="text-[#6b7280] text-sm mt-2 max-w-[320px]">
        This section of National Command is under active development.
      </p>
    </div>
  );
}
