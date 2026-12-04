import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { PROFILE } from '@/data/salesKit.js';
import { Reveal } from '@/components/ugc-landing/primitives.jsx';
import ImageLightbox from './ImageLightbox.jsx';

// The design slide: the company profile's poster and social media design samples, in a
// grid of two rows that fits a laptop screen under the heading; tapping one enlarges
// it. (The services slide links to the design portfolios on the website.)
export default function PosterGallery() {
  const { lang } = useLanguage();
  const T = (en, ms) => (lang === 'ms' ? ms : en);
  const [index, setIndex] = useState(null);
  const items = PROFILE.posters;

  return (
    <>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
        {items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 6) * 0.04}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={T(`Enlarge: ${p.caption.en}, design ${p.n}`, `Besarkan: ${p.caption.ms}, design ${p.n}`)}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50"
            >
              <img
                src={p.src}
                alt=""
                width="800"
                height="800"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="aspect-square w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-950 opacity-0 shadow-lg transition group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <ImageLightbox items={items} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}
