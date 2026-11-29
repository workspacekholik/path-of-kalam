'use client';

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { TrophyIcon } from './icons';
import {
    MAX_NAME_LENGTH,
    fetchLeaderboard,
    flushLeaderboardQueue,
    getChaptersDone,
    getDeviceId,
    sanitizeDisplayName,
    submitScoreAfterBattle,
    type LeaderboardEntry,
} from '@/lib/leaderboard';
import Link from 'next/link';

interface LeaderboardModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type LoadStatus = 'loading' | 'ready' | 'not-configured' | 'error';

export default function LeaderboardModal({ isOpen, onClose }: LeaderboardModalProps) {
    const sound = useSound();
    const playerName = useGameStore((state) => state.playerName);
    const setPlayerName = useGameStore((state) => state.setPlayerName);
    const playerStats = useGameStore((state) => state.playerStats);
    const chaptersDone = getChaptersDone();

    const [status, setStatus] = useState<LoadStatus>('loading');
    const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
    const [nameInput, setNameInput] = useState('');
    const [nameError, setNameError] = useState('');
    const [isMounted, setIsMounted] = useState(false);

    const hasName = sanitizeDisplayName(playerName || '').length > 0;
    const myDeviceId = isMounted ? getDeviceId() : '';

    useEffect(() => { setIsMounted(true); }, []);

    // Setiap kali dibuka: kirim antrean yang tertunda, lalu muat peringkat.
    useEffect(() => {
        if (!isOpen) return;
        setNameInput('');
        setNameError('');
        flushLeaderboardQueue();
        let cancelled = false;
        setStatus('loading');
        void fetchLeaderboard().then((result) => {
            if (cancelled) return;
            if (result.status === 'not-configured') setStatus('not-configured');
            else if (result.status === 'error') setStatus('error');
            else {
                setEntries(result.entries);
                setStatus('ready');
            }
        });
        return () => { cancelled = true; };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSaveName = () => {
        const clean = sanitizeDisplayName(nameInput);
        if (!clean) {
            setNameError('Isi nama tampil dulu — huruf dan angka saja, maks 20 karakter.');
            return;
        }
        sound.playClick();
        setPlayerName(clean);
        setNameError('');
        // Nama baru tersimpan: kirim skor saat ini supaya langsung tercatat.
        submitScoreAfterBattle();
    };

    const myRank = entries.find((e) => e.deviceId && e.deviceId === myDeviceId);

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl border-4 border-amber-800 animate-slide-up relative flex flex-col">

                {/* Header */}
                <div className="bg-amber-800 p-4 flex justify-between items-center text-amber-50 shrink-0">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <TrophyIcon className="w-6 h-6" /> Leaderboard Pesantren
                    </h2>
                    <button
                        onClick={() => { sound.playClick(); onClose(); }}
                        className="text-amber-50 hover:text-amber-200 text-2xl font-bold leading-none px-2"
                        aria-label="Tutup"
                    >
                        ✕
                    </button>
                </div>

                <div className="overflow-y-auto p-4 flex flex-col gap-4">
                    {/* Nama tampil — diatur SEKALI, tersimpan di perangkat ini.
                        Dipakai sebagai nama di leaderboard; StartScreen yang
                        sudah mengisi nama tidak perlu mengisi lagi. */}
                    {!hasName && (
                        <div className="bg-amber-100 border-2 border-amber-300 rounded-xl p-4">
                            <p className="font-bold text-amber-900 mb-1">Isi nama tampilmu dulu</p>
                            <p className="text-sm text-amber-800 mb-3">
                                Nama ini tampil di leaderboard pesantren. Sekali diatur, tersimpan di perangkat ini.
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={nameInput}
                                    onChange={(e) => setNameInput(e.target.value)}
                                    maxLength={MAX_NAME_LENGTH}
                                    placeholder="Nama tampil (maks 20 karakter)"
                                    className="flex-1 min-w-0 bg-white border border-amber-400 rounded-lg px-3 py-2 text-amber-950 outline-none focus:border-amber-700"
                                />
                                <button
                                    onClick={handleSaveName}
                                    className="bg-amber-800 text-amber-50 px-4 py-2 rounded-lg font-bold hover:bg-amber-900 transition-colors shadow active:scale-95 shrink-0"
                                >
                                    Simpan
                                </button>
                            </div>
                            {nameError && <p className="text-sm text-red-700 mt-2">{nameError}</p>}
                        </div>
                    )}

                    {/* Progres sendiri — selalu tampil, terhubung atau tidak */}
                    <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-2">Progresmu</p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                            <span className="font-bold text-amber-950 text-lg">{playerName || '—'}</span>
                            <span className="text-sm text-gray-700">Level <b>{playerStats.level}</b></span>
                            <span className="text-sm text-gray-700"><b>{playerStats.xp}</b> XP</span>
                            <span className="text-sm text-gray-700"><b>{chaptersDone}</b> chapter selesai</span>
                            {myRank && (
                                <span className="text-sm font-bold text-green-700">Peringkat #{myRank.rank}</span>
                            )}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            Skormu terkirim otomatis setelah setiap battle (menang atau kalah).
                        </p>
                    </div>

                    {/* Status: belum terhubung */}
                    {status === 'not-configured' && (
                        <div className="bg-gray-100 border-2 border-gray-300 rounded-xl p-4 text-center">
                            <p className="font-bold text-gray-800 mb-1">Leaderboard belum terhubung</p>
                            <p className="text-sm text-gray-600 mb-3">
                                Peringkat pesantren belum bisa ditampilkan karena URL API leaderboard belum diatur di game.
                            </p>
                            <p className="text-sm text-gray-600">
                                Untuk guru: leaderboard butuh URL API dari DEPLOY.md di repo backend
                                (path-of-kalam-leaderboard) — tempel URL deployment Vercel ke
                                LEADERBOARD_API_URL di src/config/leaderboard.ts.
                            </p>
                        </div>
                    )}

                    {/* Status: gagal memuat */}
                    {status === 'error' && (
                        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-center">
                            <p className="font-bold text-red-800 mb-1">Tidak dapat memuat peringkat</p>
                            <p className="text-sm text-red-700 mb-3">
                                Periksa koneksi internet, lalu coba lagi. Progresmu tetap tersimpan di perangkat ini.
                            </p>
                            <button
                                onClick={() => {
                                    sound.playClick();
                                    setStatus('loading');
                                    flushLeaderboardQueue();
                                    void fetchLeaderboard().then((result) => {
                                        if (result.status === 'ok') {
                                            setEntries(result.entries);
                                            setStatus('ready');
                                        } else if (result.status === 'not-configured') {
                                            setStatus('not-configured');
                                        } else {
                                            setStatus('error');
                                        }
                                    });
                                }}
                                className="bg-red-700 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-800 transition-colors shadow active:scale-95"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    )}

                    {status === 'loading' && (
                        <p className="text-center text-gray-500 py-6 animate-pulse">Memuat peringkat...</p>
                    )}

                    {/* Daftar peringkat — hanya dari API, tidak pernah contoh/palsu */}
                    {status === 'ready' && (
                        entries.length === 0 ? (
                            <div className="bg-gray-100 border-2 border-gray-300 rounded-xl p-4 text-center">
                                <p className="font-bold text-gray-800 mb-1">Belum ada skor masuk</p>
                                <p className="text-sm text-gray-600">
                                    Jadilah yang pertama — selesaikan satu battle dan skormu akan muncul di sini.
                                </p>
                            </div>
                        ) : (
                            <ol className="flex flex-col gap-2">
                                {entries.map((entry) => {
                                    const isMe = entry.deviceId !== '' && entry.deviceId === myDeviceId;
                                    return (
                                        <li
                                            key={entry.deviceId || entry.rank + '-' + entry.name}
                                            className={`flex items-center gap-3 rounded-xl px-3 py-2 border ${isMe ? 'bg-green-100 border-green-400' : 'bg-white border-amber-200'}`}
                                        >
                                            <span className="w-8 text-center font-bold text-amber-800 shrink-0">#{entry.rank}</span>
                                            <span className="flex-1 min-w-0 font-bold text-amber-950 truncate">
                                                {entry.name}
                                                {isMe && <span className="text-green-700 text-sm font-bold"> (kamu)</span>}
                                            </span>
                                            <span className="text-xs text-gray-600 shrink-0">Lv.{entry.level}</span>
                                            <span className="text-xs text-gray-600 shrink-0">{entry.chaptersDone} ch</span>
                                            <span className="font-bold text-green-700 shrink-0">{entry.xp} XP</span>
                                        </li>
                                    );
                                })}
                            </ol>
                        )
                    )}

                    <p className="text-center text-xs text-gray-500">
                        <Link href="/achievements" onClick={() => sound.playClick()} className="text-amber-700 hover:text-amber-900 underline font-medium">
                            Lihat Achievements
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
