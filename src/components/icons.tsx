// Ikon garis tipis (stroke) satu gaya untuk seluruh game.
// Dipakai menggantikan emoji dekoratif supaya tampilan konsisten dan
// tidak terlihat seperti "AI slop". Semua ikon memakai currentColor.

import React from 'react';

type IconProps = {
    className?: string;
};

function Base({ className = 'w-5 h-5', children }: IconProps & { children: React.ReactNode }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

export function SwordIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M19 3l2 2-9 9-2-2 9-9z" />
            <path d="M8.5 11.5l4 4" />
            <path d="M10 14l-3 3" />
            <circle cx="6.2" cy="17.8" r="1" />
        </Base>
    );
}

export function LockIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 018 0v4" />
        </Base>
    );
}

export function CheckIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M20 6L9 17l-5-5" />
        </Base>
    );
}

export function CrossIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
        </Base>
    );
}

export function CoinIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v10" />
            <path d="M15 9.5c0-1.5-1.5-2-3-2s-3 .8-3 2.2c0 2.8 6 1.4 6 4.1 0 1.4-1.5 2.2-3 2.2s-3-.5-3-2" />
        </Base>
    );
}

export function BagIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 01-8 0" />
        </Base>
    );
}

export function TrophyIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M8 21h8" />
            <path d="M12 17v4" />
            <path d="M7 4h10v6a5 5 0 01-10 0V4z" />
            <path d="M7 6H4a1 1 0 00-1 1c0 2.2 1.6 3.5 4 3.5" />
            <path d="M17 6h3a1 1 0 011 1c0 2.2-1.6 3.5-4 3.5" />
        </Base>
    );
}

export function SlidersIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M4 21v-7" />
            <path d="M4 10V3" />
            <path d="M12 21v-9" />
            <path d="M12 8V3" />
            <path d="M20 21v-5" />
            <path d="M20 12V3" />
            <path d="M1 14h6" />
            <path d="M9 8h6" />
            <path d="M17 16h6" />
        </Base>
    );
}

export function BookIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
            <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </Base>
    );
}

export function ScrollIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M8 21h12a2 2 0 002-2v-2H10v2a2 2 0 11-4 0V5a2 2 0 10-4 0v3h4" />
            <path d="M19 17V5a2 2 0 00-2-2H4" />
        </Base>
    );
}

export function HourglassIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M6 2h12" />
            <path d="M6 22h12" />
            <path d="M8 2v4l4 4 4-4V2" />
            <path d="M8 22v-4l4-4 4 4v4" />
        </Base>
    );
}

export function FlameIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" />
        </Base>
    );
}

export function MapIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M9 20l-5.5-2.5v-13L9 7l6-2.5L20.5 7v13L15 17.5 9 20z" />
            <path d="M9 7v13" />
            <path d="M15 4.5v13" />
        </Base>
    );
}

export function ExitIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
        </Base>
    );
}

export function LightbulbIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <path d="M9 18h6" />
            <path d="M10 22h4" />
            <path d="M12 2a7 7 0 00-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0012 2z" />
        </Base>
    );
}

// Kartu bertumpuk — dipakai tombol Taman Kata (flashcard mufradat).
export function CardsIcon({ className }: IconProps) {
    return (
        <Base className={className}>
            <rect x="3" y="7" width="13" height="14" rx="2" />
            <path d="M8 7V5a2 2 0 012-2h9a2 2 0 012 2v9a2 2 0 01-2 2h-2" />
            <path d="M7 12h5" />
            <path d="M7 16h5" />
        </Base>
    );
}
