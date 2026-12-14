import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

// Full-screen view of one image from a list (the design slide's posters, the content case
// study's screenshots): previous and next, the arrow keys, Escape to close. While it is
// open its dialog role keeps the presenter's slide keys (presenter.jsx) out of the way.
const navBtn =
  'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50';

export default function ImageLightbox({ items, index, onIndex, onClose }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const open = index != null && index >= 0 && index < items.length;
  const item = open ? items[index] : null;
  const step = (d) => onIndex((index + d + items.length) % items.length);

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/90 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1);
            if (e.key === 'ArrowLeft') step(-1);
          }}
          className="fixed inset-0 z-[71] flex flex-col items-center justify-center gap-4 p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8"
        >
          <Dialog.Title className="sr-only">{item ? item.caption[lang] : ''}</Dialog.Title>
          <Dialog.Description className="sr-only">
            {T('Arrow keys show the next or previous image. Escape closes.', 'Kekunci anak panah tunjuk gambar seterusnya atau sebelumnya. Escape untuk tutup.')}
          </Dialog.Description>
          {item && (
            <img
              key={item.id}
              src={item.src}
              alt={`${item.caption[lang]} (${item.n})`}
              draggable="false"
              className="max-h-[80vh] max-w-full select-none rounded-2xl object-contain shadow-2xl"
            />
          )}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => step(-1)} className={navBtn} aria-label={T('Previous', 'Sebelumnya')}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <p className="min-w-[10rem] text-center text-sm font-semibold text-white/85">
              {item && item.caption[lang]} <span className="ml-1 tabular-nums text-white/40">{index + 1} / {items.length}</span>
            </p>
            <button type="button" onClick={() => step(1)} className={navBtn} aria-label={T('Next', 'Seterusnya')}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <Dialog.Close className={`${navBtn} absolute right-4 top-4`} aria-label={T('Close', 'Tutup')}>
            <X className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
