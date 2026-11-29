import { WifiOff } from 'lucide-react';

export default function TopBanner() {
  return (
    <div className="sticky top-0 z-40 bg-[#2a1414] border-b border-[#3a1c1c] px-4 py-2 flex items-center justify-center gap-2">
      <WifiOff size={13} className="text-[#ff6b6b] shrink-0" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#ff8a8a]">
        Offline Mode: Critical Tools Remain Available
      </span>
    </div>
  );
}
