import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { NewsItem } from '../types';

const CATEGORY_COLORS: Record<NewsItem['category'], string> = {
  Environment: 'bg-emerald-500/90 text-black',
  Tech: 'bg-sky-500/90 text-black',
  Market: 'bg-[#FFD400] text-black',
  Health: 'bg-rose-500/90 text-black',
};

export default function NewsCarousel({ items }: { items: NewsItem[] }) {
  const navigate = useNavigate();

  return (
    <div className="flex gap-3 overflow-x-auto px-4 pt-4 pb-2 snap-x snap-mandatory">
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => navigate(`/news/${item.id}`)}
          role="button"
          tabIndex={0}
          className="relative shrink-0 w-[260px] h-[190px] rounded-2xl overflow-hidden snap-start cursor-pointer active:scale-[0.98] transition-transform border border-[#2a2a2a]"
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
          <span
            className={`absolute top-3 left-3 text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${CATEGORY_COLORS[item.category]}`}
          >
            {item.category}
          </span>
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h3 className="text-white font-extrabold text-sm leading-snug mb-1.5 line-clamp-2">
              {item.headline}
            </h3>
            <p className="text-[10px] text-gray-300 mb-2">
              {item.source} · {item.time}
            </p>
            <div className="flex items-center gap-1 text-[#FFD400] text-[11px] font-bold uppercase tracking-wide">
              Read Story <ArrowRight size={12} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
