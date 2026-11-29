import { Truck, Biohazard, Download } from 'lucide-react';

interface ActionSuiteProps {
  onDispatch: () => void;
  onQuarantine: () => void;
  onExport: () => void;
  label?: string;
  dispatchLabel?: string;
  quarantineLabel?: string;
  exportLabel?: string;
}

export default function ActionSuite({
  onDispatch,
  onQuarantine,
  onExport,
  label = '⚡ Action Suite',
  dispatchLabel = 'DISPATCH VET UNIT',
  quarantineLabel = 'ISSUE QUARANTINE',
  exportLabel = 'EXPORT AKIA REPORT',
}: ActionSuiteProps) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-2">
        {label}
      </p>
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={onDispatch}
          className="flex items-center justify-center gap-2 bg-[#14161c] border border-[#242832] text-white text-xs font-bold rounded-xl py-3 hover:border-[#FFD400]/40 transition-colors"
        >
          <Truck size={14} /> {dispatchLabel}
        </button>
        <button
          onClick={onQuarantine}
          className="flex items-center justify-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold rounded-xl py-3 hover:bg-red-500/20 transition-colors"
        >
          <Biohazard size={14} /> {quarantineLabel}
        </button>
        <button
          onClick={onExport}
          className="flex items-center justify-center gap-2 bg-[#14161c] border border-[#242832] text-white text-xs font-bold rounded-xl py-3 hover:border-[#FFD400]/40 transition-colors"
        >
          <Download size={14} /> {exportLabel}
        </button>
      </div>
    </div>
  );
}
