import type { ReactNode } from 'react';
import TopBanner from './TopBanner';
import BottomNav from './BottomNav';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-[#0a0a0a] flex flex-col">
      <TopBanner />
      <div className="flex-1 pb-24">{children}</div>
      <BottomNav />
    </div>
  );
}
