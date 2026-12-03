import { useLocation } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import { hasStaticShell } from '@/components/ugc-landing/staticShell.js';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    const first = useRef(true);

    useLayoutEffect(() => {
        // The ads landing pages paint their first screen before the JavaScript loads
        // (staticShell.js), so a visitor may already be scrolling when the app mounts:
        // don't pull them back to the top.
        const skip = first.current && hasStaticShell();
        first.current = false;
        if (!skip) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname]);

    return null;
}

export default ScrollToTop;
