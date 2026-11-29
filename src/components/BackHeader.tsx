import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackHeader({ title }: { title: string }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 px-4 pt-4 pb-2">
      <button
        onClick={() => navigate(-1)}
        className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-[#2a2a2a] text-white shrink-0"
        aria-label="Go back"
      >
        <ArrowLeft size={18} />
      </button>
      <h1 className="text-lg font-extrabold text-white truncate">{title}</h1>
    </div>
  );
}
