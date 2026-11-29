import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-[#0a0a0a] flex flex-col px-6 pt-10 pb-6">
      <div className="text-2xl font-extrabold text-white tracking-tight mb-8">P3YK</div>
      <div className="flex-1">{children}</div>
      <p className="text-center text-[10px] text-[#4b5563] font-mono tracking-widest mt-10">
        SYS.REV 4.2.1 // BIOCONTROL ENFORCED
      </p>
    </div>
  );
}
