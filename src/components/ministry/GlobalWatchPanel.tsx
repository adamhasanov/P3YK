import { Globe } from 'lucide-react';
import { ALERT_FEED } from '../../pages/ministry/mockMinistryData';

export default function GlobalWatchPanel() {
  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Globe size={15} className="text-[#22d3ee]" />
        <p className="text-white font-extrabold text-xs tracking-widest uppercase">Global Watch</p>
      </div>
      <p className="text-[#6b7280] text-[10px] font-bold uppercase tracking-widest mb-3">
        WOAH Alert Feed
      </p>
      <div className="flex flex-col gap-3">
        {ALERT_FEED.map((alert) => (
          <div key={alert.id} className="flex items-start gap-2.5">
            <span
              className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                alert.severity === 'critical' ? 'bg-red-500' : 'bg-amber-400'
              }`}
            />
            <div className="min-w-0">
              <p className="text-white text-xs leading-snug">{alert.text}</p>
              <p className="text-[#6b7280] text-[10px] font-mono mt-1">{alert.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
