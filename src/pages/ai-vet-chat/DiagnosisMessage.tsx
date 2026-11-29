import { Bot } from 'lucide-react';
import type { DiagnosisData } from './types';

const SEVERITY_STYLES: Record<DiagnosisData['severity'], string> = {
  Low: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  Medium: 'bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30',
  High: 'bg-red-500/15 text-red-400 border border-red-500/30',
};

interface DiagnosisMessageProps {
  diagnosis: DiagnosisData;
  showTalkToVet: boolean;
  onTalkToVet: () => void;
}

export default function DiagnosisMessage({
  diagnosis,
  showTalkToVet,
  onTalkToVet,
}: DiagnosisMessageProps) {
  return (
    <div className="flex items-end gap-2 justify-start">
      <div className="w-7 h-7 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center shrink-0">
        <Bot size={14} className="text-[#FFD400]" />
      </div>
      <div className="max-w-[84%] rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFD400] mb-2">
          Diagnosis Result
        </p>
        <p className="text-white font-bold text-sm">{diagnosis.animalType}</p>
        <div className="flex items-center justify-between mt-1 gap-2">
          <p className="text-[#9ca3af] text-xs">{diagnosis.condition}</p>
          <span
            className={`shrink-0 text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${SEVERITY_STYLES[diagnosis.severity]}`}
          >
            {diagnosis.severity}
          </span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-[#9ca3af] font-semibold">Confidence</span>
          <span className="text-[#FFD400] font-extrabold text-sm">{diagnosis.confidence}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#2a2a2a] mt-1.5 overflow-hidden">
          <div
            className="h-full bg-[#FFD400] rounded-full"
            style={{ width: `${diagnosis.confidence}%` }}
          />
        </div>

        <p className="text-gray-300 text-xs leading-relaxed mt-3">{diagnosis.explanation}</p>

        <div className="mt-3 pt-3 border-t border-[#2a2a2a]">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-1">
            Recommended Action
          </p>
          <p className="text-white text-xs leading-relaxed">{diagnosis.recommendation}</p>
        </div>

        {showTalkToVet && (
          <button
            onClick={onTalkToVet}
            className="w-full mt-3 bg-[#FFD400] text-black font-bold rounded-xl py-2 text-xs"
          >
            Talk to a Vet
          </button>
        )}
      </div>
    </div>
  );
}
