import { useState } from 'react';
import { Phone, PhoneCall, X } from 'lucide-react';
import PageShell from '../components/PageShell';
import Card from '../components/Card';
import StarRating from '../components/StarRating';
import { vets } from '../data/mockData';

export default function VetsPage() {
  const [calling, setCalling] = useState<string | null>(null);

  return (
    <PageShell>
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-lg font-extrabold text-white">Vets Nearby</h1>
        <p className="text-[#9ca3af] text-xs mt-0.5">{vets.length} veterinarians in your area</p>
      </div>

      <div className="px-4 mt-2 flex flex-col gap-3">
        {vets.map((vet) => (
          <Card key={vet.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-white font-bold text-sm">{vet.name}</p>
                <p className="text-[#9ca3af] text-xs mt-0.5">{vet.specialty}</p>
                <div className="flex items-center gap-2 mt-2">
                  <StarRating value={Math.round(vet.rating)} />
                  <span className="text-[#9ca3af] text-xs">{vet.rating.toFixed(1)}</span>
                </div>
                <p className="text-[#9ca3af] text-xs mt-1">{vet.distance} away</p>
              </div>
              <span
                className={`shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${
                  vet.available
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-[#2a2a2a] text-[#9ca3af] border border-[#2a2a2a]'
                }`}
              >
                {vet.available ? 'Available' : 'Offline'}
              </span>
            </div>

            <button
              onClick={() => setCalling(vet.id)}
              disabled={!vet.available}
              className="w-full mt-3 flex items-center justify-center gap-2 bg-[#FFD400] disabled:bg-[#2a2a2a] disabled:text-[#9ca3af] text-black font-bold rounded-xl py-2.5 text-sm"
            >
              <Phone size={15} /> Call {vet.name.split(' ')[1]}
            </button>
          </Card>
        ))}
      </div>

      {calling && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-6">
          <div className="w-full max-w-[340px] bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFD400]/10 flex items-center justify-center mb-4">
              <PhoneCall size={28} className="text-[#FFD400] animate-pulse" />
            </div>
            <p className="text-white font-bold text-base">
              Calling {vets.find((v) => v.id === calling)?.name}…
            </p>
            <p className="text-[#9ca3af] text-xs mt-1">
              {vets.find((v) => v.id === calling)?.phone}
            </p>
            <button
              onClick={() => setCalling(null)}
              className="w-full mt-5 flex items-center justify-center gap-2 border border-[#2a2a2a] text-white font-bold rounded-xl py-2.5 text-sm"
            >
              <X size={15} /> End Call
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
