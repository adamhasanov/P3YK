import type { ReactNode } from 'react';
import { TriangleAlert, X } from 'lucide-react';
import type { RegionMarker } from '../../pages/ministry/types';

const STATUS_STYLES: Record<RegionMarker['status'] | 'Quarantined', string> = {
  Critical: 'bg-red-500/15 text-red-400 border border-red-500/30',
  Warning: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  Stable: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
  Quarantined: 'bg-purple-500/15 text-purple-300 border border-purple-500/30',
};

interface RegionPopupProps {
  region: RegionMarker;
  isQuarantined: boolean;
  onClose: () => void;
  onIsolate: () => void;
  onDetails: () => void;
}

export default function RegionPopup({
  region,
  isQuarantined,
  onClose,
  onIsolate,
  onDetails,
}: RegionPopupProps) {
  const statusLabel = isQuarantined ? 'QUARANTINED' : region.status.toUpperCase();
  const statusClass = isQuarantined ? STATUS_STYLES.Quarantined : STATUS_STYLES[region.status];

  return (
    <div
      className="w-64 bg-[#12151b] rounded-xl p-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <TriangleAlert size={14} className="text-[#FFD400] shrink-0" />
          <p className="text-white font-bold text-sm truncate">{region.name.toUpperCase()}</p>
        </div>
        <button
          onClick={onClose}
          className="text-[#6b7280] hover:text-white shrink-0"
          aria-label="Close region details"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex flex-col gap-2 text-xs">
        <Row
          label="STATUS"
          value={
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusClass}`}>
              {statusLabel}
            </span>
          }
        />
        <Row label="ACTIVE CASES" value={<span className="text-white font-semibold">{region.activeCases}</span>} />
        <Row
          label="ANIMALS AT RISK"
          value={<span className="text-white font-semibold">{region.animalsAtRisk.toLocaleString()}</span>}
        />
        <Row label="ENV. RISK" value={<span className="text-white font-semibold">{region.envRisk}</span>} />
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={onDetails}
          className="flex-1 text-[11px] font-bold uppercase tracking-wide border border-[#2a2f3a] text-white rounded-lg py-2 hover:border-[#FFD400]/40 transition-colors"
        >
          Details
        </button>
        <button
          onClick={onIsolate}
          disabled={isQuarantined}
          className="flex-1 text-[11px] font-bold uppercase tracking-wide bg-red-500/15 border border-red-500/40 text-red-400 rounded-lg py-2 disabled:opacity-50 hover:bg-red-500/25 transition-colors"
        >
          {isQuarantined ? 'Isolated ✓' : 'Isolate'}
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[#6b7280] font-semibold tracking-wide shrink-0">{label}</span>
      {value}
    </div>
  );
}
