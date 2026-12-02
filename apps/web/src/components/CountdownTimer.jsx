import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

// Counts down to a REAL end time (`endsAt`, a ms timestamp — see src/data/promo.js)
// and removes itself once it passes. It never invents a deadline: the old version
// restarted at 3 days on every page load. No endsAt, no timer.
export default function CountdownTimer({ endsAt, className = '' }) {
  const { lang } = useLanguage();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!endsAt) return undefined;
    // Minute precision is all the label shows, so a 30 s tick is plenty.
    const id = setInterval(() => setNow(Date.now()), 30 * 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  const left = endsAt ? endsAt - now : 0;
  if (left <= 0) return null;

  const days = Math.floor(left / 86_400_000);
  const hours = Math.floor((left % 86_400_000) / 3_600_000);
  const minutes = Math.floor((left % 3_600_000) / 60_000);
  const endDate = new Date(endsAt).toLocaleDateString(lang === 'ms' ? 'ms-MY' : 'en-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kuala_Lumpur',
  });

  return (
    <div className={`timer-badge mt-4 animate-in fade-in duration-500 ${className}`} title={endDate}>
      <Clock className="w-4 h-4" />
      <span>
        {lang === 'ms'
          ? `Promo tamat dalam ${days} hari ${hours} jam ${minutes} minit`
          : `Offer ends in ${days}d ${hours}h ${minutes}m`}
      </span>
    </div>
  );
}
