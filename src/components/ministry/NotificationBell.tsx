import { useState } from 'react';
import { Bell } from 'lucide-react';
import { NOTIFICATIONS } from '../../pages/ministry/mockMinistryData';

export default function NotificationBell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative w-9 h-9 rounded-full bg-[#14161c] border border-[#242832] flex items-center justify-center text-[#9ca3af] hover:text-[#FFD400] hover:border-[#FFD400]/40 transition-colors"
        aria-label="Notifications"
      >
        <Bell size={16} />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 w-72 bg-[#14161c] border border-[#242832] rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-[#242832]">
              <p className="text-white font-bold text-xs uppercase tracking-widest">
                Notifications
              </p>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {NOTIFICATIONS.map((n) => (
                <div key={n.id} className="px-4 py-3 border-b border-[#242832] last:border-b-0">
                  <p className="text-white text-xs leading-relaxed">{n.text}</p>
                  <p className="text-[#6b7280] text-[10px] mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
