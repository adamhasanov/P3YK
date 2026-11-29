import { Stethoscope } from 'lucide-react';

interface VetStats {
  busy: number;
  available: number;
  avgResponseMins: number;
}

export default function VeterinaryIntelligencePanel({ stats }: { stats: VetStats }) {
  const total = stats.busy + stats.available;
  const busyPct = total > 0 ? (stats.busy / total) * 100 : 0;

  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Stethoscope size={15} className="text-[#22d3ee]" />
        <p className="text-white font-extrabold text-xs tracking-widest uppercase">
          Veterinary Intelligence
        </p>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[#6b7280] text-[10px] font-bold uppercase tracking-widest">
            Unit Status
          </span>
          <span className="text-xs font-bold">
            <span className="text-red-400">{stats.busy} BUSY</span>{' '}
            <span className="text-[#6b7280]">/</span>{' '}
            <span className="text-emerald-400">{stats.available} AVAIL</span>
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-[#1c1f27] overflow-hidden flex">
          <div className="h-full bg-red-500" style={{ width: `${busyPct}%` }} />
          <div className="h-full bg-emerald-500" style={{ width: `${100 - busyPct}%` }} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[#6b7280] text-[10px] font-bold uppercase tracking-widest">
          Avg Response Time
        </span>
        <span className="text-white font-bold text-sm">{stats.avgResponseMins} MINS</span>
      </div>
    </div>
  );
}
