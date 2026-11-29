import { useState } from 'react';
import type { FormEvent } from 'react';
import { X } from 'lucide-react';
import { REGION_MARKERS } from '../../pages/ministry/mockMinistryData';

interface ReportOutbreakModalProps {
  onClose: () => void;
  onSubmit: (regionName: string) => void;
}

export default function ReportOutbreakModal({ onClose, onSubmit }: ReportOutbreakModalProps) {
  const [region, setRegion] = useState(REGION_MARKERS[0].name);
  const [disease, setDisease] = useState('');
  const [severity, setSeverity] = useState('Medium');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!disease.trim()) return;
    onSubmit(region);
  };

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center px-6"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#12151b] border border-[#242832] rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white font-extrabold text-base">Report Outbreak</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[#6b7280] hover:text-white"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-1.5">
              Region
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#242832] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
            >
              {REGION_MARKERS.map((r) => (
                <option key={r.id} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-1.5">
              Disease / Symptom
            </label>
            <input
              value={disease}
              onChange={(e) => setDisease(e.target.value)}
              placeholder="e.g. Foot-and-Mouth Disease"
              className="w-full bg-[#0d0f14] border border-[#242832] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-[#4b5563] outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-1.5">
              Severity
            </label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#242832] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-1 bg-[#FFD400] text-black font-extrabold rounded-xl py-3 text-sm"
          >
            Submit Report
          </button>
        </div>
      </form>
    </div>
  );
}
