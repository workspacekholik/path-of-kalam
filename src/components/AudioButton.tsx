'use client';

// Tombol putar kecil untuk satu klip audio qira'ah (Fase 5 D3).
//
// Memutar file mp3 dengan HTMLAudioElement. Tekan sekali untuk memutar,
// tekan lagi untuk berhenti. Aman bila file audio tidak ada: bila file
// gagal dimuat, tombol menyembunyikan dirinya sendiri (tidak error).
//
// Ikon SVG garis tipis mengikuti gaya src/components/icons.tsx
// (stroke currentColor, viewBox 24) — didefinisikan di sini supaya
// komponen ini berdiri sendiri tanpa mengubah icons.tsx.

import { useEffect, useRef, useState } from 'react';

interface AudioButtonProps {
    src: string; // mis. '/audio/qiraah_qr_00_line0.mp3'
    label?: string; // aria-label / tooltip
    className?: string;
}

function PlayIcon({ className = 'w-5 h-5' }: { className?: string }) {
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
            <path d="M7 4.5v15l13-7.5-13-7.5z" />
        </svg>
    );
}

function StopIcon({ className = 'w-5 h-5' }: { className?: string }) {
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
            <rect x="6" y="6" width="12" height="12" rx="1.5" />
        </svg>
    );
}

export default function AudioButton({ src, label = 'Dengarkan bacaan', className = '' }: AudioButtonProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasAudio, setHasAudio] = useState(true);

    useEffect(() => {
        setIsPlaying(false);
        setHasAudio(true);
        const audio = new Audio(src);
        // 'metadata' memicu fetch ringan saat mount, supaya file yang
        // tidak ada langsung terdeteksi (error -> tombol disembunyikan).
        audio.preload = 'metadata';
        audioRef.current = audio;
        const onEnded = () => setIsPlaying(false);
        const onError = () => {
            setHasAudio(false);
            setIsPlaying(false);
        };
        audio.addEventListener('ended', onEnded);
        audio.addEventListener('error', onError);
        return () => {
            audio.removeEventListener('ended', onEnded);
            audio.removeEventListener('error', onError);
            audio.pause();
            audioRef.current = null;
        };
    }, [src]);

    // File tidak ada / gagal dimuat: jangan tampilkan tombol sama sekali.
    if (!hasAudio) return null;

    const toggle = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (isPlaying) {
            audio.pause();
            audio.currentTime = 0;
            setIsPlaying(false);
        } else {
            audio.currentTime = 0;
            audio.play().then(
                () => setIsPlaying(true),
                () => setIsPlaying(false),
            );
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            aria-pressed={isPlaying}
            title={isPlaying ? 'Berhenti' : label}
            className={`shrink-0 p-2 rounded-full border transition-colors active:scale-95 ${
                isPlaying
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-amber-100 text-amber-800 border-amber-300 hover:bg-amber-200'
            } ${className}`}
        >
            {isPlaying ? <StopIcon /> : <PlayIcon />}
        </button>
    );
}
