import type { ToastMessage } from '../../pages/ministry/types';

export default function ToastStack({ toasts }: { toasts: ToastMessage[] }) {
  return (
    <div className="fixed bottom-6 right-6 z-[300] flex flex-col gap-2 items-end">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-[#12151b] border border-[#22d3ee]/30 text-white text-sm px-4 py-3 rounded-xl shadow-2xl shadow-black/50 max-w-sm"
        >
          {t.text}
        </div>
      ))}
    </div>
  );
}
