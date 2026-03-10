'use client';

import { useState, useEffect } from 'react';

export default function DarkModeToggle() {
    const [dark, setDark] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem('eldenele-darkmode');
        if (saved === 'true') {
            setDark(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    function toggle() {
        const next = !dark;
        setDark(next);
        if (next) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('eldenele-darkmode', 'true');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('eldenele-darkmode', 'false');
        }
    }

    if (!mounted) return null;

    return (
        <button
            onClick={toggle}
            title={dark ? 'Aydınlık Moda Geç' : 'Karanlık Moda Geç'}
            aria-label={dark ? 'Aydınlık moda geç' : 'Karanlık moda geç'}
            className={`relative inline-flex items-center w-14 h-7 rounded-full border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400 ${
                dark
                    ? 'bg-slate-800 border-slate-600'
                    : 'bg-amber-100 border-amber-300'
            }`}
        >
            {/* Sliding thumb with icon */}
            <span
                className={`absolute top-0.5 flex items-center justify-center w-5 h-5 rounded-full shadow-md font-bold text-[11px] transition-all duration-300 ${
                    dark
                        ? 'translate-x-0.5 bg-slate-900 text-yellow-300'   /* karanlık = SOL */
                        : 'translate-x-[30px] bg-white text-amber-500'    /* aydınlık = SAĞ */
                }`}
            >
                {dark ? '🌙' : '☀️'}
            </span>

            {/* Background label */}
            <span className={`absolute left-1.5 text-[9px] font-black tracking-tight select-none transition-opacity duration-200 ${dark ? 'opacity-0' : 'opacity-100 text-amber-600'}`}>
                GÜN
            </span>
            <span className={`absolute right-1 text-[9px] font-black tracking-tight select-none transition-opacity duration-200 ${dark ? 'opacity-100 text-slate-400' : 'opacity-0'}`}>
                GECE
            </span>
        </button>
    );
}
