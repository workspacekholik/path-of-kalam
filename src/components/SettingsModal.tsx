'use client';

import { useSound } from '@/hooks/useSound';
import { useGameStore } from '@/store/gameStore';
import { useState, useEffect } from 'react';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const sound = useSound();
    const [isMuted, setIsMuted] = useState(false);

    // Sync with sound manager state if possible, or just local toggle
    // Since useSound hooks into a singleton, we can just toggle and rely on user intent

    if (!isOpen) return null;

    const handleToggleSound = () => {
        const newMutedState = sound.toggleMute();
        setIsMuted(newMutedState);
        if (!newMutedState) {
            sound.playClick();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-sm shadow-2xl border-4 border-amber-800 animate-slide-up relative">

                {/* Header */}
                <div className="bg-amber-800 p-4 flex justify-between items-center text-amber-50">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <span>⚙️</span> Pengaturan
                    </h2>
                    <button onClick={onClose} className="hover:bg-amber-700 p-1 rounded-full">✕</button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">

                    {/* Sound Toggle */}
                    <div className="flex items-center justify-between bg-amber-50 p-4 rounded-xl border border-amber-200">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">{isMuted ? '🔇' : '🔊'}</span>
                            <div>
                                <p className="font-bold text-amber-900">Suara / Musik</p>
                                <p className="text-xs text-amber-700">{isMuted ? 'Nonaktif' : 'Aktif'}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleToggleSound}
                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${isMuted ? 'bg-gray-300 text-gray-600' : 'bg-green-600 text-white shadow-md'}`}
                        >
                            {isMuted ? 'OFF' : 'ON'}
                        </button>
                    </div>

                    {/* Credits / About */}
                    <div className="text-center space-y-2 pt-4 border-t border-amber-200">
                        <p className="font-bold text-amber-900">Tentang Aplikasi</p>
                        <p className="text-sm text-amber-800">
                            <span className="font-bold">The Path of Kalam v1.0</span><br />
                            Game Edukasi Nahwu & Sorof
                        </p>
                        <div className="bg-amber-100 p-3 rounded-lg text-xs text-amber-900 mt-2">
                            <p>Dibuat dengan ❤️ untuk Santri Nusantara</p>
                            <p className="mt-1 opacity-70">Tech Stack: Next.js + React + Tailwind</p>
                        </div>
                    </div>

                    {/* Developer Actions - Development only */}
                    {process.env.NODE_ENV === 'development' && (
                        <div className="pt-2 border-t border-amber-200">
                            <button
                                onClick={() => {
                                    if (confirm('Buka semua chapter untuk testing?')) {
                                        useGameStore.getState().unlockAllChapters();
                                        alert('Semua Chapter Terbuka! 🔓');
                                        window.location.reload();
                                    }
                                }}
                                className="w-full text-blue-600 text-xs hover:text-blue-800 font-bold mb-2"
                            >
                                🛠️ Developer: Unlock All Chapters
                            </button>
                        </div>
                    )}

                    {/* Reset Data - Dangerous Action */}
                    <div className="pt-2">
                        <button
                            onClick={() => {
                                if (confirm('Yakin ingin menghapus semua progress? Game akan di-reset.')) {
                                    localStorage.removeItem('path-of-kalam-save');
                                    window.location.reload();
                                }
                            }}
                            className="w-full text-red-500 text-xs hover:text-red-700 underline"
                        >
                            Hapus Data & Reset Game
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
