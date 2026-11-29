import { TrendingUp } from 'lucide-react';

const WIDTH = 260;
const HEIGHT = 70;

export default function PredictiveIntelligencePanel({ forecast }: { forecast: number[] }) {
  const max = Math.max(...forecast);
  const min = Math.min(...forecast);
  const range = max - min || 1;

  const points = forecast
    .map((v, i) => {
      const x = (i / (forecast.length - 1)) * WIDTH;
      const y = HEIGHT - ((v - min) / range) * HEIGHT;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${HEIGHT} ${points} ${WIDTH},${HEIGHT}`;

  return (
    <div className="bg-[#0d0f14] border border-[#1c1f27] rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-1">
        <TrendingUp size={15} className="text-[#22d3ee]" />
        <p className="text-white font-extrabold text-xs tracking-widest uppercase">
          Predictive Intelligence
        </p>
      </div>
      <p className="text-[#6b7280] text-[10px] font-bold uppercase tracking-widest mb-3">
        14-Day Disease Risk Forecast
      </p>

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full h-auto" preserveAspectRatio="none">
        <polygon points={areaPoints} fill="#FFD400" fillOpacity="0.08" />
        <polyline
          points={points}
          fill="none"
          stroke="#FFD400"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex items-center justify-between mt-1">
        <span className="text-[#6b7280] text-[9px] font-bold uppercase tracking-widest">Today</span>
        <span className="text-[#6b7280] text-[9px] font-bold uppercase tracking-widest">+14 Days</span>
      </div>
    </div>
  );
}
