'use client';

import { useState, useEffect } from 'react';
import { useGameStore, Gender } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { useRouter } from 'next/navigation';
import SettingsModal from './SettingsModal';
import { SlidersIcon, BookIcon } from './icons';

export default function StartScreen() {
    const [name, setName] = useState('');
    const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const { setPlayerName, setPlayerGender, playerName, playerGender } = useGameStore();
    const router = useRouter();
    const sound = useSound();

    useEffect(() => { setIsMounted(true); }, []);

    const handleGenderSelect = (gender: Gender) => {
        sound.playClick();
        setSelectedGender(gender);
    };

    const handleStart = () => {
        if (name.trim() && selectedGender) {
            sound.playClick();
            sound.playLevelUp();
            setPlayerGender(selectedGender);
            setPlayerName(name.trim());
            router.push('/map');
        }
    };

    const handleContinue = () => {
        sound.playClick();
        sound.playPageTurn();
        router.push('/map');
    };

    const genderTitle = selectedGender === 'female' ? 'Santriwati' : 'Santri';
    const avatarPath = selectedGender === 'female'
        ? '/characters/player_santriwati.png'
        : '/characters/player_santri.png';

    return (
        <div
            className="min-h-dvh flex flex-col items-center justify-center p-6 relative"
            style={{
                background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #8B4513 100%)',
                paddingTop: 'max(1.5rem, var(--safe-top))',
            }}
        >
            {/* Settings Button */}
            <button
                onClick={() => {
                    sound.playClick();
                    setIsSettingsOpen(true);
                }}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2.5 rounded-full backdrop-blur-sm transition-colors shadow-lg text-amber-100 flex items-center justify-center"
                title="Pengaturan"
            >
                <SlidersIcon className="w-6 h-6" />
            </button>
            {/* Logo/Title */}
            <div className="text-center mb-8">
                <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-300/60 flex items-center justify-center text-amber-200">
                    <BookIcon className="w-10 h-10" />
                </div>
                <h1 className="text-4xl font-bold text-amber-100 mb-2" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                    The Path of Kalam
                </h1>
                <p className="text-amber-200 text-lg">Petualangan Belajar Nahwu & Sorof</p>
            </div>

            {/* Game Box */}
            <div className="bg-amber-50 rounded-2xl p-6 w-full max-w-sm shadow-2xl">
                {/* Wait for mount so playerName from localStorage is available */}
                {!isMounted ? (
                    <div className="flex flex-col items-center gap-3 py-8">
                        <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
                        <p className="text-amber-700 font-medium">Memuat...</p>
                    </div>
                ) : playerName ? (
                    // Continue Game
                    <div className="text-center">
                        <p className="text-amber-800 mb-4">Selamat datang kembali,</p>
                        <p className="text-2xl font-bold text-amber-900 mb-6">{playerName}</p>
                        <button
                            onClick={handleContinue}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl text-lg transition-colors mb-3 active:scale-95"
                        >
                            Lanjutkan Permainan
                        </button>
                        <button
                            onClick={() => {
                                sound.playClick();
                                useGameStore.getState().resetGame();
                                window.location.reload();
                            }}
                            className="w-full bg-red-100 hover:bg-red-200 text-red-700 font-bold py-3 rounded-xl transition-colors active:scale-95"
                        >
                            Mulai Baru
                        </button>
                    </div>
                ) : !selectedGender ? (
                    // Step 1: Gender Selection
                    <div>
                        <label className="block text-amber-800 mb-4 font-medium text-center text-lg">Pilih Karakter:</label>
                        <div className="grid grid-cols-2 gap-4">
                            {/* Santri (Male) */}
                            <button
                                onClick={() => handleGenderSelect('male')}
                                className="flex flex-col items-center p-4 rounded-xl border-2 border-amber-300 hover:border-amber-500 hover:bg-amber-100 transition-all active:scale-95"
                            >
                                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-amber-400 bg-amber-100 mb-2">
                                    <img
                                        src="/characters/player_santri.png"
                                        alt="Santri"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <span className="font-bold text-amber-900">Santri</span>
                                <span className="text-xs text-amber-600">Laki-laki</span>
                            </button>
                            {/* Santriwati (Female) */}
                            <button
                                onClick={() => handleGenderSelect('female')}
                                className="flex flex-col items-center p-4 rounded-xl border-2 border-pink-300 hover:border-pink-500 hover:bg-pink-50 transition-all active:scale-95"
                            >
                                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-pink-400 bg-pink-100 mb-2">
                                    <img
                                        src="/characters/player_santriwati.png"
                                        alt="Santriwati"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <span className="font-bold text-pink-900">Santriwati</span>
                                <span className="text-xs text-pink-600">Perempuan</span>
                            </button>
                        </div>
                    </div>
                ) : (
                    // Step 2: Name Input
                    <div>
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-amber-400 bg-amber-100">
                                <img
                                    src={avatarPath}
                                    alt={genderTitle}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <label className="block text-amber-800 mb-2 font-medium text-center">Siapa namamu, {genderTitle}?</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Masukkan nama..."
                            className="w-full px-4 py-3 rounded-xl border-2 border-amber-300 focus:border-amber-500 focus:outline-none text-lg mb-4"
                            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                            autoFocus
                        />
                        <button
                            onClick={handleStart}
                            disabled={!name.trim()}
                            className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-gray-300 text-white font-bold py-4 rounded-xl text-lg transition-colors active:scale-95 mb-3 shadow-lg"
                        >
                            Mulai Petualangan
                        </button>
                        {/* Arcade/Test Buttons Removed/Hidden for clarity as main flow is now unified */}
                        <button
                            onClick={() => {
                                if (name.trim() && selectedGender) {
                                    sound.playClick();
                                    setPlayerGender(selectedGender);
                                    setPlayerName(name.trim());
                                    router.push('/map');
                                }
                            }}
                            disabled={!name.trim()}
                            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-bold py-3 rounded-xl transition-colors active:scale-95 mb-3"
                        >
                            Mode Bebas (Arcade)
                        </button>
                        {process.env.NODE_ENV === 'development' && (
                            <>
                                <button
                                    onClick={() => {
                                        if (name.trim() && selectedGender) {
                                            sound.playClick();
                                            setPlayerGender(selectedGender);
                                            setPlayerName(name.trim());
                                            useGameStore.getState().unlockAllChapters();
                                            router.push('/map');
                                        }
                                    }}
                                    disabled={!name.trim()}
                                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 text-white font-bold py-3 rounded-xl transition-colors active:scale-95 mb-3"
                                >
                                    MODE PENGUJIAN
                                </button>
                                <p className="text-xs text-gray-500 text-center mb-3">Mode Pengujian: Buka semua chapter untuk review</p>
                            </>
                        )}
                        <button
                            onClick={() => {
                                sound.playClick();
                                setSelectedGender(null);
                            }}
                            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-xl transition-colors"
                        >
                            ← Ganti Karakter
                        </button>
                    </div>
                )}
            </div>

            {/* Sound Hint Removed */}
            <p className="text-amber-200/60 text-sm mt-2">
                Berbasis Kitab Jurumiyah & Kaelani
            </p>

            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    );
}

