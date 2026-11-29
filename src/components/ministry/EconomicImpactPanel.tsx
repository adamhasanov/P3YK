import { ECONOMIC_IMPACT } from '../../pages/ministry/mockMinistryData';

export default function EconomicImpactPanel() {
  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <p className="text-white font-extrabold text-xs tracking-widest uppercase mb-4">
        Economic Impact
      </p>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[#6b7280] text-[10px] font-bold uppercase tracking-widest">
            {ECONOMIC_IMPACT.projectedLoss.label}
          </span>
          <span className="text-red-400 font-bold text-sm">
            {ECONOMIC_IMPACT.projectedLoss.value}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-[#1c1f27] overflow-hidden">
          <div
            className="h-full bg-red-500 rounded-full"
            style={{ width: `${ECONOMIC_IMPACT.projectedLoss.pct}%` }}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[#6b7280] text-[10px] font-bold uppercase tracking-widest">
            {ECONOMIC_IMPACT.capitalSaved.label}
          </span>
          <span className="text-emerald-400 font-bold text-sm">
            {ECONOMIC_IMPACT.capitalSaved.value}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-[#1c1f27] overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full"
            style={{ width: `${ECONOMIC_IMPACT.capitalSaved.pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
