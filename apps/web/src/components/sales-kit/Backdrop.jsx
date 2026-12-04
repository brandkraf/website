import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

// A slide's decorative background, made for the sales kit (AI-generated abstract art,
// never shown as client work): a still, and on laptops and bigger screens a silent
// loop over it that fades in once playing and only plays while the slide is on
// screen. The loop starts and ends on the still, so the change can't be seen. Phones,
// reduced motion and data saver keep the still. Files: public/sales-kit-media/<name>-*.webp
// (+ the loop, an MP4).
export default function Backdrop({ name, video, eager = false, className, mediaClassName }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [wantVideo, setWantVideo] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!video || typeof IntersectionObserver === 'undefined') return undefined;
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saver = Boolean(navigator.connection && navigator.connection.saveData);
    if (!wide || calm || saver) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setWantVideo(true);
        const v = videoRef.current;
        if (!v) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: '150px 0px' },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [video]);

  const media = cn('absolute inset-0 h-full w-full object-cover', mediaClassName);

  return (
    <div ref={ref} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <img
        src={`/sales-kit-media/${name}-1920.webp`}
        srcSet={`/sales-kit-media/${name}-1280.webp 1280w, /sales-kit-media/${name}-1920.webp 1920w`}
        sizes="100vw"
        alt=""
        width="1920"
        height="1080"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        className={media}
      />
      {wantVideo && (
        <video
          ref={videoRef}
          src={video}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setPlaying(true)}
          className={cn(media, 'transition-opacity duration-[1200ms] ease-out', playing ? 'opacity-100' : 'opacity-0')}
        />
      )}
    </div>
  );
}
