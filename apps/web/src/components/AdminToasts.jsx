import React, { useEffect, useRef } from 'react';
import { toast, useSonner } from 'sonner';
import { CircleCheck, Info, TriangleAlert, X } from 'lucide-react';

// Shows the admin pages' toast() messages. Sonner's own <Toaster> would add about 5 KB
// (gzipped) to the bundle every public page loads, because sonner already sits in it for
// the public forms; reading sonner's store here keeps that code in the admin chunk.
const STYLES = {
  success: { Icon: CircleCheck, box: 'border-teal-200 bg-teal-50 text-teal-900', icon: 'text-teal-600' },
  error: { Icon: TriangleAlert, box: 'border-red-200 bg-red-50 text-red-900', icon: 'text-red-600' },
  warning: { Icon: TriangleAlert, box: 'border-amber-200 bg-amber-50 text-amber-900', icon: 'text-amber-600' },
  info: { Icon: Info, box: 'border-gray-200 bg-white text-gray-900', icon: 'text-sky-600' },
};

const show = (v) => (typeof v === 'function' ? v() : v);

function AdminToasts() {
  const { toasts } = useSonner();
  const timers = useRef(new Map());

  // Each message closes by itself after a few seconds; errors stay longer.
  useEffect(() => {
    const live = new Set(toasts.map((t) => t.id));
    for (const t of toasts) {
      if (timers.current.has(t.id)) continue;
      const ms = Number.isFinite(t.duration) ? t.duration : t.type === 'error' ? 12000 : 6000;
      timers.current.set(
        t.id,
        setTimeout(() => {
          timers.current.delete(t.id);
          toast.dismiss(t.id);
        }, ms),
      );
    }
    for (const [id, timer] of timers.current) {
      if (!live.has(id)) {
        clearTimeout(timer);
        timers.current.delete(id);
      }
    }
  }, [toasts]);

  useEffect(() => {
    const map = timers.current;
    return () => {
      for (const timer of map.values()) clearTimeout(timer);
      map.clear();
    };
  }, []);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => {
        const s = STYLES[t.type] || STYLES.info;
        return (
          <div key={t.id} className={`pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-lg border p-3 text-sm shadow-lg ${s.box}`}>
            <s.Icon className={`mt-0.5 h-4 w-4 shrink-0 ${s.icon}`} aria-hidden="true" />
            <div className="min-w-0 flex-1 break-words">
              {show(t.title)}
              {t.description && <div className="mt-0.5 text-xs opacity-80">{show(t.description)}</div>}
            </div>
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              className="-m-1 flex h-8 w-8 shrink-0 items-center justify-center rounded opacity-60 hover:opacity-100 focus-visible:opacity-100"
              aria-label="Close message"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default AdminToasts;
