import { Activity } from 'lucide-react';
import type { DiseaseEntry } from '../../pages/ministry/regionIntelligenceData';

const SEVERITY_COLOR: Record<DiseaseEntry['severity'], string> = {
  High: 'text-red-400',
  Moderate: 'text-amber-400',
  Low: 'text-emerald-400',
};

const VERIFICATION_STYLES: Record<DiseaseEntry['verification'], string> = {
  VERIFIED: 'bg-red-500/15 text-red-400 border border-red-500/30',
  'PENDING VERIFICATION': 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  CLEARED: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
};

export default function HealthIntelligencePanel({ diseases }: { diseases: DiseaseEntry[] }) {
  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Activity size={15} className="text-[#22d3ee]" />
        <p className="text-white font-extrabold text-xs tracking-widest uppercase">
          Health Intelligence
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {diseases.map((d) => (
          <div key={d.name} className="pb-3 border-b border-[#1c1f27] last:border-b-0 last:pb-0">
            <p className="text-white font-bold text-xs">{d.name}</p>
            <div className="flex items-center justify-between mt-1.5 gap-2">
              <span
                className={`text-[10px] font-semibold uppercase tracking-wide ${SEVERITY_COLOR[d.severity]}`}
              >
                Severity: {d.severity}
              </span>
              <span
                className={`shrink-0 text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${VERIFICATION_STYLES[d.verification]}`}
              >
                {d.verification}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
