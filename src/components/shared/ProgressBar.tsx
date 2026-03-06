import { useEffect, useState } from 'react';
import './ProgressBar.css';

export function ProgressBar() {
    const [scrollWidth, setScrollWidth] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTotal = document.documentElement.scrollTop;
            const heightWin = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${(scrollTotal / heightWin) * 100}%`;
            setScrollWidth(Number(scroll.replace('%', '')));
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className="progress"
            style={{ width: `${scrollWidth}%` }}
        />
    );
}
