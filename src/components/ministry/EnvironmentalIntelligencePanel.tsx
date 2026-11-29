import { Leaf } from 'lucide-react';
import type { EnvRiskLevel } from '../../pages/ministry/regionIntelligenceData';

interface EnvStats {
  tempAnomalyC: number;
  droughtProbPct: number;
  standingWaterRisk: EnvRiskLevel;
}

const RISK_COLOR: Record<EnvRiskLevel, string> = {
  HIGH: 'text-red-400',
  MODERATE: 'text-amber-400',
  LOW: 'text-emerald-400',
};

export default function EnvironmentalIntelligencePanel({ stats }: { stats: EnvStats }) {
  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Leaf size={15} className="text-[#22d3ee]" />
        <p className="text-white font-extrabold text-xs tracking-widest uppercase">
          Environmental Intelligence
        </p>
      </div>
      <div className="flex flex-col gap-2.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-[#6b7280] font-semibold tracking-wide">TEMP ANOMALY</span>
          <span className="text-amber-400 font-bold">+{stats.tempAnomalyC}°C</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#6b7280] font-semibold tracking-wide">DROUGHT PROB.</span>
          <span className="text-white font-bold">{stats.droughtProbPct}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#6b7280] font-semibold tracking-wide">STANDING WATER RISK</span>
          <span className={`font-bold ${RISK_COLOR[stats.standingWaterRisk]}`}>
            {stats.standingWaterRisk}
          </span>
        </div>
      </div>
    </div>
  );
}
