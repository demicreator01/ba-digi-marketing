import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            // Wait one frame for the new page's DOM to paint before scrolling
            const id = hash.replace('#', '');
            const timer = setTimeout(() => {
                const el = document.getElementById(id);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    window.scrollTo(0, 0);
                }
            }, 50);
            return () => clearTimeout(timer);
        }
        // No hash — scroll to top immediately
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
}
