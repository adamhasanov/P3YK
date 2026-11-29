import { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import PageShell from '../components/PageShell';
import Card from '../components/Card';
import { marketListings } from '../data/mockData';
import type { MarketListing } from '../types';

export default function MarketPage() {
  const [selected, setSelected] = useState<MarketListing | null>(null);

  return (
    <PageShell>
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-lg font-extrabold text-white">Marketplace</h1>
        <p className="text-[#9ca3af] text-xs mt-0.5">
          {marketListings.length} listings near you
        </p>
      </div>

      <div className="px-4 mt-2 grid grid-cols-2 gap-3">
        {marketListings.map((listing) => (
          <Card key={listing.id} onClick={() => setSelected(listing)} className="overflow-hidden">
            <div
              className="w-full aspect-[4/3]"
              style={{
                backgroundImage: `url(${listing.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="p-3">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#FFD400]">
                {listing.category}
              </span>
              <p className="text-white font-bold text-xs leading-snug mt-1 line-clamp-2">
                {listing.title}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-white font-extrabold text-sm">{listing.price}</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <MapPin size={11} className="text-[#9ca3af]" />
                <span className="text-[#9ca3af] text-[10px]">{listing.location}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-end justify-center">
          <div className="w-full max-w-[430px] bg-[#1a1a1a] border-t border-[#2a2a2a] rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#FFD400]">
                {selected.category}
              </span>
              <button
                onClick={() => setSelected(null)}
                className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center"
                aria-label="Close"
              >
                <X size={16} className="text-white" />
              </button>
            </div>

            <div
              className="w-full aspect-[16/10] rounded-2xl overflow-hidden mb-4"
              style={{
                backgroundImage: `url(${selected.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            <h2 className="text-white font-extrabold text-lg leading-snug">{selected.title}</h2>
            <div className="flex items-center justify-between mt-3">
              <span className="text-white font-extrabold text-2xl">{selected.price}</span>
              <div className="flex items-center gap-1">
                <MapPin size={13} className="text-[#9ca3af]" />
                <span className="text-[#9ca3af] text-xs">{selected.location}</span>
              </div>
            </div>

            <button className="w-full mt-5 bg-[#FFD400] text-black font-extrabold rounded-2xl py-3.5 text-sm">
              Contact Seller
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
