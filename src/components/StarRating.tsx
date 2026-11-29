import { Star } from 'lucide-react';

export default function StarRating({ value, outOf = 5 }: { value: number; outOf?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: outOf }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < value ? 'text-[#FFD400] fill-[#FFD400]' : 'text-[#3a3a3a]'}
        />
      ))}
    </div>
  );
}
