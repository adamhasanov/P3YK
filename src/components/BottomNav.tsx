import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Beef, Camera, Stethoscope, ShoppingBag } from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: typeof Home;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', icon: Home, match: (p) => p === '/' },
  { label: 'Animals', path: '/animals', icon: Beef, match: (p) => p.startsWith('/animals') },
  { label: 'AI Snap', path: '/ai-snap', icon: Camera, match: (p) => p.startsWith('/ai-snap') },
  { label: 'Vets', path: '/vets', icon: Stethoscope, match: (p) => p.startsWith('/vets') },
  { label: 'Market', path: '/market', icon: ShoppingBag, match: (p) => p.startsWith('/market') },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#111111] border-t border-[#2a2a2a] z-40">
      <div className="flex items-stretch justify-between px-2">
        {NAV_ITEMS.map((item) => {
          const active = item.match(location.pathname);
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 min-w-0"
            >
              <Icon
                size={22}
                strokeWidth={active ? 2.4 : 2}
                className={active ? 'text-[#FFD400]' : 'text-[#9ca3af]'}
              />
              <span
                className={`text-[10px] font-semibold tracking-wide truncate ${
                  active ? 'text-[#FFD400]' : 'text-[#9ca3af]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
