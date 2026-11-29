import { useState } from 'react';
import { Mic } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import Card from '../components/Card';

const SAMPLE_TRANSCRIPT = '"Find buyers for 12 Merino sheep near Hillcrest"';

const SAMPLE_RESULTS = [
  { title: 'Hillcrest Livestock Traders', detail: 'Buying Merino flocks — offers within 24h' },
  { title: 'Riverbend Cooperative', detail: 'Open bulk order for wool-grade sheep' },
];

export default function VoiceMarketplacePage() {
  const [listening, setListening] = useState(false);
  const [done, setDone] = useState(false);

  const handleTap = () => {
    if (listening) return;
    setListening(true);
    setDone(false);
    setTimeout(() => {
      setListening(false);
      setDone(true);
    }, 1800);
  };

  return (
    <PageShell>
      <BackHeader title="Voice Marketplace" />

      <div className="px-4 mt-6 flex flex-col items-center">
        <button
          onClick={handleTap}
          className={`w-24 h-24 rounded-full flex items-center justify-center border-4 transition-colors ${
            listening ? 'bg-[#FFD400]/10 border-[#FFD400] animate-pulse' : 'bg-[#1a1a1a] border-[#2a2a2a]'
          }`}
          aria-label="Start voice command"
        >
          <Mic size={36} className={listening ? 'text-[#FFD400]' : 'text-white'} />
        </button>

        <p className="text-[#9ca3af] text-xs font-semibold uppercase tracking-widest mt-4">
          {listening ? 'Listening…' : done ? 'Tap to search again' : 'Tap to speak'}
        </p>

        {done && (
          <Card className="w-full mt-6 p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFD400] mb-2">
              You said
            </p>
            <p className="text-white text-sm italic mb-4">{SAMPLE_TRANSCRIPT}</p>

            <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-2">
              Matches found
            </p>
            <div className="flex flex-col gap-2">
              {SAMPLE_RESULTS.map((r) => (
                <div
                  key={r.title}
                  className="bg-[#111111] border border-[#2a2a2a] rounded-xl px-3 py-2.5"
                >
                  <p className="text-white font-bold text-sm">{r.title}</p>
                  <p className="text-[#9ca3af] text-xs mt-0.5">{r.detail}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </PageShell>
  );
}
