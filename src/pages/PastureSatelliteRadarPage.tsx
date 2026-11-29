import { Satellite, Droplets, Leaf, TriangleAlert } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import Card from '../components/Card';
import { placeholderImage } from '../utils/placeholder';

export default function PastureSatelliteRadarPage() {
  return (
    <PageShell>
      <BackHeader title="Pasture Satellite Radar" />

      <div className="px-4 mt-2">
        <div
          className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#2a2a2a]"
          style={{
            backgroundImage: `url(${placeholderImage('satellite-pasture', 'Satellite View')})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full">
              <Satellite size={14} className="text-[#FFD400]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                Live Satellite View
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Leaf size={16} className="text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af]">
                NDVI Index
              </span>
            </div>
            <p className="text-white font-extrabold text-2xl">0.62</p>
            <p className="text-emerald-400 text-xs font-semibold mt-1">Healthy vegetation</p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Droplets size={16} className="text-sky-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af]">
                Soil Moisture
              </span>
            </div>
            <p className="text-white font-extrabold text-2xl">34%</p>
            <p className="text-[#FFD400] text-xs font-semibold mt-1">Below seasonal average</p>
          </Card>
        </div>

        <Card className="p-4 mt-3 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
            <TriangleAlert size={17} className="text-red-500" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">Grazing Alert</p>
            <p className="text-[#9ca3af] text-xs mt-1">
              East paddock moisture has dropped 12% in the last 7 days. Consider rotating herd to
              the north field to prevent overgrazing.
            </p>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
