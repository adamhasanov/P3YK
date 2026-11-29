import { useNavigate } from 'react-router-dom';
import {
  TriangleAlert,
  Radar,
  Phone,
  IdCard,
  AudioLines,
  MessageCircle,
} from 'lucide-react';
import PageShell from '../components/PageShell';
import AiSnapHeaderCard from '../components/AiSnapHeaderCard';
import Card from '../components/Card';

const GRID_ITEMS = [
  {
    label: 'Emergency Outbreak Alert',
    icon: TriangleAlert,
    color: 'text-red-500',
    bg: 'bg-red-500/10',
    path: '/ai-snap/emergency-outbreak',
  },
  {
    label: 'Pasture Satellite Radar',
    icon: Radar,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    path: '/ai-snap/satellite-radar',
  },
  {
    label: 'One-Tap Vet Call',
    icon: Phone,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    path: '/ai-snap/vet-call',
  },
  {
    label: 'Herd Digital Passport',
    icon: IdCard,
    color: 'text-[#FFD400]',
    bg: 'bg-[#FFD400]/10',
    path: '/ai-snap/digital-passport',
  },
  {
    label: 'Audio Market & News',
    icon: AudioLines,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    path: '/ai-snap/audio-market',
  },
  {
    label: 'Voice Marketplace',
    icon: MessageCircle,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    path: '/ai-snap/voice-marketplace',
  },
];

export default function AiSnapHubPage() {
  const navigate = useNavigate();

  return (
    <PageShell>
      <div className="mt-4">
        <AiSnapHeaderCard />
      </div>

      <div className="px-4 mt-4 grid grid-cols-2 gap-3">
        {GRID_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.path}
              onClick={() => navigate(item.path)}
              className="p-4 flex flex-col gap-3 aspect-square justify-center items-start"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.bg}`}>
                <Icon size={20} className={item.color} />
              </div>
              <p className="text-white font-bold text-sm leading-snug">{item.label}</p>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
