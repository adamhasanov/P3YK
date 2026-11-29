import { Bot, Stethoscope } from 'lucide-react';
import type { Vet } from '../../types';

export default function VetHandoffBanner({ vet }: { vet: Vet | null }) {
  return (
    <div className="mx-4 mt-3 mb-1 flex items-center gap-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-3 py-2.5">
      <div className="w-9 h-9 rounded-full bg-[#FFD400]/10 flex items-center justify-center shrink-0">
        {vet ? (
          <Stethoscope size={17} className="text-[#FFD400]" />
        ) : (
          <Bot size={17} className="text-[#FFD400]" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-white font-bold text-sm truncate">{vet ? vet.name : 'AI Vet Assistant'}</p>
        <p className="text-[#9ca3af] text-[11px] truncate">
          {vet ? vet.specialty : 'Instant photo-based diagnostics'}
        </p>
      </div>
      <span className="shrink-0 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {vet ? 'Available now' : 'Online'}
      </span>
    </div>
  );
}
