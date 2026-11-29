import { useState } from 'react';
import { IdCard, ChevronRight, X } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import Card from '../components/Card';
import { animals } from '../data/mockData';
import type { Animal } from '../types';

const STATUS_STYLES: Record<Animal['status'], string> = {
  Healthy: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  Monitoring: 'bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30',
  Attention: 'bg-red-500/15 text-red-400 border border-red-500/30',
};

export default function HerdDigitalPassportPage() {
  const [selected, setSelected] = useState<Animal | null>(null);

  return (
    <PageShell>
      <BackHeader title="Herd Digital Passport" />

      <div className="px-4 mt-2 flex flex-col gap-3">
        {animals.map((animal) => (
          <Card
            key={animal.id}
            onClick={() => setSelected(animal)}
            className="p-4 flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-xl bg-[#FFD400]/10 flex items-center justify-center shrink-0">
              <IdCard size={20} className="text-[#FFD400]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm">
                {animal.name} <span className="text-[#9ca3af] font-medium">· {animal.tag}</span>
              </p>
              <p className="text-[#9ca3af] text-xs mt-0.5">
                {animal.breed} · {animal.age}
              </p>
            </div>
            <span
              className={`shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${STATUS_STYLES[animal.status]}`}
            >
              {animal.status}
            </span>
            <ChevronRight size={16} className="text-[#9ca3af] shrink-0" />
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-end justify-center">
          <div className="w-full max-w-[430px] bg-[#1a1a1a] border-t border-[#2a2a2a] rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-white font-extrabold text-lg">{selected.name}</h2>
                <p className="text-[#9ca3af] text-xs mt-0.5">{selected.tag}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center"
                aria-label="Close"
              >
                <X size={16} className="text-white" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9ca3af]">
                  Species
                </p>
                <p className="text-white font-bold text-sm mt-1">{selected.species}</p>
              </div>
              <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9ca3af]">
                  Breed
                </p>
                <p className="text-white font-bold text-sm mt-1">{selected.breed}</p>
              </div>
              <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9ca3af]">
                  Age
                </p>
                <p className="text-white font-bold text-sm mt-1">{selected.age}</p>
              </div>
              <div className="bg-[#111111] border border-[#2a2a2a] rounded-xl p-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9ca3af]">
                  Status
                </p>
                <p className="text-white font-bold text-sm mt-1">{selected.status}</p>
              </div>
            </div>

            <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-2">
              Health History
            </p>
            <div className="flex flex-col gap-2 mb-2">
              {selected.history.map((entry, i) => (
                <div
                  key={i}
                  className="bg-[#111111] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-xs text-white"
                >
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
