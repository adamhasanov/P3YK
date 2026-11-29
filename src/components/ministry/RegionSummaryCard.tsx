import type { ReactNode } from 'react';
import type { RegionMarker } from '../../pages/ministry/types';
import type { RegionIntelligence } from '../../pages/ministry/regionIntelligenceData';

const RISK_STYLES: Record<RegionIntelligence['riskLevel'], string> = {
  HIGH: 'bg-red-500/15 text-red-400 border border-red-500/30',
  MODERATE: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
  LOW: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
};

interface RegionSummaryCardProps {
  marker: RegionMarker;
  intel: RegionIntelligence;
  title: string;
}

export default function RegionSummaryCard({ marker, intel, title }: RegionSummaryCardProps) {
  return (
    <div className="w-80 bg-[#12151b]/95 backdrop-blur border border-[#242832] rounded-xl shadow-2xl shadow-black/60 p-4">
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="text-white font-extrabold text-xs tracking-wide leading-snug">{title}</p>
        <span
          className={`shrink-0 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${RISK_STYLES[intel.riskLevel]}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" /> {intel.riskLevel} RISK
        </span>
      </div>

      <div className="flex flex-col gap-2 text-xs">
        <Row
          label="BIOSECURITY READINESS"
          value={<span className="text-amber-400 font-bold">{intel.biosecurityReadiness}%</span>}
        />
        <Row
          label="ACTIVE CASES"
          value={<span className="text-red-400 font-bold">{marker.activeCases}</span>}
        />
        <Row
          label="REGISTERED FARMS"
          value={<span className="text-white font-semibold">{intel.registeredFarms.toLocaleString()}</span>}
        />
        <Row
          label="ANIMALS AT RISK"
          value={<span className="text-white font-semibold">{marker.animalsAtRisk.toLocaleString()}</span>}
        />
        <Row
          label="VET UNITS"
          value={<span className="text-emerald-400 font-bold">{intel.vetUnitsActive} ACTIVE</span>}
        />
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
