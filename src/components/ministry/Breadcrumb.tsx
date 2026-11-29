import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ regionName }: { regionName: string }) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest min-w-0">
      <span className="text-[#4b5563] shrink-0">Command Center</span>
      <ChevronRight size={12} className="text-[#3a3f4a] shrink-0" />
      <button
        onClick={() => navigate('/ministry/dashboard')}
        className="text-[#6b7280] hover:text-[#FFD400] transition-colors shrink-0"
      >
        Azerbaijan
      </button>
      <ChevronRight size={12} className="text-[#3a3f4a] shrink-0" />
      <span className="text-[#FFD400] truncate">{regionName}</span>
    </div>
  );
}
