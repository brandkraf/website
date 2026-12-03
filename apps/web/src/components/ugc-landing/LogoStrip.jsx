import React from 'react';
import { clientLogos, monoLogoUrl } from '@/data/clientLogos.js';

// Square marks need more height than wide wordmarks to carry the same visual weight,
// so each logo is sized from its own aspect ratio once it has loaded: between 0.62x and
// 1.45x a base height (30px, 40px from `sm`). The strip itself is fixed at the tallest
// a logo can get (h-11 / sm:h-[58px] below), so it doesn't grow as the logos come in.
function balance(img) {
  const ratio = img.naturalWidth / img.naturalHeight || 2.2;
  const base = window.matchMedia('(min-width: 640px)').matches ? 40 : 30;
  const h = Math.round(Math.min(base * 1.45, Math.max(base * 0.62, base * Math.pow(2.2 / ratio, 0.4))));
  img.style.height = `${h}px`;
}

// Endless strip of client logos as white silhouettes (dark backgrounds). Pauses on
// hover; static (and scrollable) for reduced-motion users.
export default function LogoStrip({ title }) {
  const logos = [...clientLogos, ...clientLogos];
  return (
    <div>
      {title && <p className="mx-auto px-4 text-center text-[11px] font-bold uppercase tracking-[0.24em] text-white/45">{title}</p>}
      <div className="lp-marquee relative mt-7 overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="lp-marquee-track flex h-11 w-max items-center gap-12 pr-12 sm:h-[58px] sm:gap-20 sm:pr-20" style={{ '--lp-dur': '60s' }}>
          {logos.map((logo, i) => {
            const copy = i >= clientLogos.length;
            return (
              <img
                key={`${logo.id}-${i}`}
                src={monoLogoUrl(logo)}
                alt={copy ? '' : logo.alt}
                aria-hidden={copy ? 'true' : undefined}
                loading="lazy"
                decoding="async"
                onLoad={(e) => balance(e.currentTarget)}
                onError={(e) => {
                  // No silhouette for this logo yet: show the original, toned down.
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = logo.url;
                  e.currentTarget.style.filter = 'grayscale(1)';
                }}
                className="h-8 w-auto shrink-0 object-contain opacity-60 transition-opacity duration-300 hover:opacity-100 sm:h-10"
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
