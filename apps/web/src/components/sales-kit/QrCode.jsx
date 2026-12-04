import React, { useMemo } from 'react';
import qrcode from 'qrcode-generator';

// A QR code drawn in the page (one SVG path), so the closing slide can encode the
// WhatsApp message for this very presentation: with a prepared link (prepare.jsx), the
// client's brand, the presenter and the recommended package are in it. Level L keeps
// the code coarse enough to scan from a laptop screen across a meeting table.
export default function QrCode({ value, level = 'L', className, title }) {
  const code = useMemo(() => {
    try {
      const qr = qrcode(0, level);
      qr.addData(value);
      qr.make();
      const n = qr.getModuleCount();
      let d = '';
      for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
      return { n, d };
    } catch {
      return null; // too long to encode: the button beside it still works
    }
  }, [value, level]);
  if (!code) return null;
  const q = 2; // quiet zone, in modules
  const span = code.n + q * 2;
  return (
    <svg viewBox={`${-q} ${-q} ${span} ${span}`} role="img" aria-label={title} className={className} shapeRendering="crispEdges">
      <rect x={-q} y={-q} width={span} height={span} fill="#fff" />
      <path d={code.d} fill="#0f172a" />
    </svg>
  );
}
