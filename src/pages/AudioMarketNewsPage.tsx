import { useState } from 'react';
import { Play, Pause, AudioLines } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import Card from '../components/Card';
import { audioBulletins } from '../data/mockData';

export default function AudioMarketNewsPage() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <PageShell>
      <BackHeader title="Audio Market & News" />

      <div className="px-4 mt-2 flex flex-col gap-3">
        {audioBulletins.map((bulletin) => {
          const isPlaying = playingId === bulletin.id;
          return (
            <Card key={bulletin.id} className="p-4 flex items-center gap-3">
              <button
                onClick={() => setPlayingId(isPlaying ? null : bulletin.id)}
                className="w-11 h-11 rounded-full bg-[#FFD400] flex items-center justify-center shrink-0"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause size={18} className="text-black" fill="black" />
                ) : (
                  <Play size={18} className="text-black ml-0.5" fill="black" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm truncate">{bulletin.title}</p>
                <p className="text-[#9ca3af] text-xs mt-0.5">
                  {bulletin.source} · {bulletin.duration}
                </p>
                {isPlaying && (
                  <div className="flex items-center gap-2 mt-2">
                    <AudioLines size={14} className="text-[#FFD400] animate-pulse" />
                    <div className="flex-1 h-1 rounded-full bg-[#2a2a2a] overflow-hidden">
                      <div className="h-full w-1/3 bg-[#FFD400] rounded-full" />
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
