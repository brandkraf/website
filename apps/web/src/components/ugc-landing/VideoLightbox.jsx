import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { mp4Url, portfolioMessage, posterUrl } from '@/data/ugcLanding.js';
import { trackEvent } from '@/lib/track.js';
import EnquireButton from './EnquireButton.jsx';

// Full-screen player for the real client videos (native <video>, Bunny MP4 — no
// iframe player). Any section calls `open(list, index)`; prev/next walk that list. The
// frame is 9:16 (the videos are vertical); an item with `landscape: true`, or a file
// that turns out wider than tall, gets a 16:9 frame instead. An item's own `poster`
// replaces the default still.
const LightboxContext = createContext({ open: () => {} });
export const useVideoLightbox = () => useContext(LightboxContext);

function Player({ video, index, total, onPrev, onNext, quality, enquire }) {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const ref = useRef(null);
  const [muted, setMuted] = useState(false);
  // The provider's quality, or 480p for a video whose file in that quality won't load.
  const [failed, setFailed] = useState(null);
  const q = failed === video.guid ? '480p' : quality;
  const [landscape, setLandscape] = useState(Boolean(video.landscape));
  useEffect(() => setLandscape(Boolean(video.landscape)), [video.guid, video.landscape]);
  const frameW = landscape ? 'min(calc(100vw - 24px), calc(74svh * 16 / 9))' : 'min(calc(100vw - 24px), calc(74svh * 9 / 16))';

  // Try to play with sound (the click that opened us usually allows it); if the
  // browser refuses, play muted and offer a tap-to-unmute button.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    setMuted(false);
    v.muted = false;
    const p = v.play();
    if (p && p.catch) {
      p.catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    }
  }, [video.guid, q]);

  const unmute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    setMuted(false);
    v.play().catch(() => {});
  };

  const navBtn =
    'flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40';

  return (
    <div className="flex w-full flex-col items-center">
      <div className="mb-3 flex w-full items-center justify-between gap-3 text-white" style={{ maxWidth: frameW }}>
        <div className="min-w-0">
          <Dialog.Title className="truncate text-base font-bold">{video.client}</Dialog.Title>
          <Dialog.Description className="text-xs text-white/55">
            {video.categoryLabel ? `${video.categoryLabel} · ` : ''}
            {index + 1} / {total}
          </Dialog.Description>
        </div>
        <Dialog.Close className={navBtn} aria-label={T('Close video', 'Tutup video')}>
          <X className="h-5 w-5" />
        </Dialog.Close>
      </div>

      <div className="flex items-center gap-4">
        <button type="button" onClick={onPrev} className={`${navBtn} hidden md:flex`} aria-label={T('Previous video', 'Video sebelum')}>
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div
          className="relative overflow-hidden rounded-[1.6rem] bg-black shadow-[0_40px_120px_-30px_rgba(45,212,191,0.35)] ring-1 ring-white/10"
          style={{ width: frameW, aspectRatio: landscape ? '16 / 9' : '9 / 16' }}
        >
          <video
            key={`${video.guid}-${q}`}
            ref={ref}
            src={mp4Url(video.guid, q)}
            onError={() => q !== '480p' && setFailed(video.guid)}
            onLoadedMetadata={(e) => setLandscape(e.currentTarget.videoWidth > e.currentTarget.videoHeight)}
            poster={video.poster || posterUrl(video.guid)}
            playsInline
            controls
            preload="auto"
            className="h-full w-full bg-black object-cover"
          />
          {muted && (
            <button
              type="button"
              onClick={unmute}
              className="absolute left-1/2 top-4 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold text-white hover:bg-black/80"
            >
              <Volume2 className="h-4 w-4" /> {T('Tap for sound', 'Tekan untuk bunyi')}
            </button>
          )}
        </div>

        <button type="button" onClick={onNext} className={`${navBtn} hidden md:flex`} aria-label={T('Next video', 'Video seterusnya')}>
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="mt-4 flex w-full items-center justify-between gap-3" style={{ maxWidth: frameW }}>
        <button type="button" onClick={onPrev} className={`${navBtn} md:hidden`} aria-label={T('Previous video', 'Video sebelum')}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        {enquire ? (
          <EnquireButton
            size="md"
            placement="lightbox"
            category={video.categoryId}
            message={video.categoryId ? portfolioMessage(lang, video.categoryId, video.lang) : undefined}
            label={T('I want videos like this', 'Nak video macam ni')}
            className="flex-1 md:flex-none md:mx-auto"
          />
        ) : (
          <p className="flex-1 text-center text-sm font-semibold tabular-nums text-white/50">
            {index + 1} / {total}
          </p>
        )}
        <button type="button" onClick={onNext} className={`${navBtn} md:hidden`} aria-label={T('Next video', 'Video seterusnya')}>
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}

// `quality`: the MP4 the player loads (Bunny encodes 480p, 720p and 1080p). The ads page
// keeps 480p for phones on mobile data; the sales kit asks for 720p on big screens.
// `enquire`: false shows the video's place in the list instead of the Enquire button
// (the investor deck).
export function VideoLightboxProvider({ children, quality = '480p', enquire = true }) {
  const [state, setState] = useState(null); // { list, index }

  const open = useCallback((list, index, source) => {
    if (!list || !list.length) return;
    setState({ list, index });
    const v = list[index];
    trackEvent('portfolio_video_open', { source: source || 'unknown', client: v && v.client, video_category: v && v.categoryId });
  }, []);

  const step = useCallback(
    (d) => setState((s) => (s ? { ...s, index: (s.index + d + s.list.length) % s.list.length } : s)),
    [],
  );

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const value = useMemo(() => ({ open }), [open]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <Dialog.Root open={Boolean(state)} onOpenChange={(o) => !o && setState(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/90 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            onKeyDown={onKeyDown}
            className="fixed inset-0 z-[71] flex items-center justify-center overflow-y-auto p-3 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-6"
          >
            {state && (
              <Player
                video={state.list[state.index]}
                index={state.index}
                total={state.list.length}
                onPrev={() => step(-1)}
                onNext={() => step(1)}
                quality={quality}
                enquire={enquire}
              />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </LightboxContext.Provider>
  );
}
