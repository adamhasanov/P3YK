import { useNavigate } from 'react-router-dom';
import { Aperture, PawPrint } from 'lucide-react';

export default function AiSnapHeaderCard() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate('/ai-snap/scan')}
      role="button"
      tabIndex={0}
      className="mx-4 rounded-2xl bg-white cursor-pointer active:scale-[0.98] transition-transform py-8 px-4 flex flex-col items-center justify-center text-center"
    >
      <div className="relative w-14 h-14 mb-3 flex items-center justify-center">
        <Aperture size={52} strokeWidth={1.5} className="text-black" />
        <PawPrint size={20} className="absolute text-black" fill="black" />
      </div>
      <h2 className="text-black font-extrabold text-xl tracking-tight">AI SNAP & DIAGNOSE</h2>
      <p className="text-black/60 text-xs font-medium mt-1">
        Instant photo-based health checks
      </p>
    </div>
  );
}
