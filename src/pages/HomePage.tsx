import { useNavigate } from 'react-router-dom';
import { ShieldCheck, TriangleAlert, Radar, ChevronRight } from 'lucide-react';
import PageShell from '../components/PageShell';
import NewsCarousel from '../components/NewsCarousel';
import AiSnapHeaderCard from '../components/AiSnapHeaderCard';
import Card from '../components/Card';
import StarRating from '../components/StarRating';
import { newsItems } from '../data/mockData';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <PageShell>
      <NewsCarousel items={newsItems} />

      <div className="px-4 mt-2">
        <Card onClick={() => navigate('/herd-shield')} className="p-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FFD400]/10 flex items-center justify-center shrink-0">
            <ShieldCheck size={22} className="text-[#FFD400]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm">Healthy Herd Shield</p>
            <p className="text-[#9ca3af] text-xs">Overall protection status</p>
          </div>
          <StarRating value={4} />
        </Card>
      </div>

      <div className="mt-4">
        <AiSnapHeaderCard />
      </div>

      <div className="px-4 mt-4 grid grid-cols-2 gap-3">
        <Card
          onClick={() => navigate('/ai-snap/emergency-outbreak')}
          className="p-4 flex flex-col gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center">
            <TriangleAlert size={18} className="text-red-500" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-snug">Emergency Outbreak Alert</p>
            <p className="text-[#9ca3af] text-[11px] mt-1">4 active regional alerts</p>
          </div>
        </Card>

        <Card
          onClick={() => navigate('/ai-snap/satellite-radar')}
          className="p-4 flex flex-col gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-sky-500/10 flex items-center justify-center">
            <Radar size={18} className="text-sky-400" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-snug">Pasture Satellite Radar</p>
            <p className="text-[#9ca3af] text-[11px] mt-1">Check NDVI &amp; moisture</p>
          </div>
        </Card>
      </div>

      <div className="px-4 mt-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-2 px-1">
          Quick Links
        </p>
        <div className="flex flex-col gap-2">
          {[
            { label: 'View my animals', path: '/animals' },
            { label: 'Find a vet nearby', path: '/vets' },
            { label: 'Browse the marketplace', path: '/market' },
          ].map((link) => (
            <Card
              key={link.path}
              onClick={() => navigate(link.path)}
              className="px-4 py-3 flex items-center justify-between"
            >
              <span className="text-white text-sm font-semibold">{link.label}</span>
              <ChevronRight size={16} className="text-[#9ca3af]" />
            </Card>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
