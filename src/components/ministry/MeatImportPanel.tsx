import { Beef, TrendingUp } from 'lucide-react';
import { MEAT_IMPORT_DEPENDENCY } from '../../pages/ministry/mockMinistryData';

export default function MeatImportPanel() {
  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <div className="flex items-start justify-between mb-3">
        <p className="text-white font-extrabold text-xs tracking-widest uppercase">
          Meat Import Dep.
        </p>
        <Beef size={15} className="text-[#22d3ee]" />
      </div>
      <div className="flex items-center gap-2 mb-2">
        <p className="text-white font-extrabold text-3xl">{MEAT_IMPORT_DEPENDENCY.percent}</p>
        <TrendingUp size={18} className="text-red-400" />
      </div>
      <p className="text-[#6b7280] text-xs leading-relaxed">
        {MEAT_IMPORT_DEPENDENCY.description}
      </p>
    </div>
  );
}
