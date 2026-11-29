'use client';

import { useMemo, useState } from 'react';
import { chapters } from '@/data/chapters';
import { getMufradatByChapter, countDueWords } from '@/data/mufradat';
import { MufradatWord } from '@/data/types';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { BookIcon, CardsIcon, CheckIcon, CrossIcon } from './icons';

interface WordGardenModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// Label keranjang SRS
function boxLabel(box: 0 | 1 | 2): string {
    if (box === 2) return 'Hafal';
    if (box === 1) return 'Belajar';
    return 'Baru';
}

function boxStyle(box: 0 | 1 | 2): string {
    if (box === 2) return 'bg-green-100 text-green-800 border-green-300';
    if (box === 1) return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-gray-100 text-gray-600 border-gray-300';
}

const REVIEW_SESSION_SIZE = 20;
const REVIEW_XP = 5;

export default function WordGardenModal({ isOpen, onClose }: WordGardenModalProps) {
    const sound = useSound();
    const mufradatProgress = useGameStore((state) => state.mufradatProgress);
    const reviewMufradat = useGameStore((state) => state.reviewMufradat);
    const getDueMufradat = useGameStore((state) => state.getDueMufradat);
    const gainXP = useGameStore((state) => state.gainXP);

    const [tab, setTab] = useState<'daftar' | 'ulasan'>('daftar');
    const [selectedChapter, setSelectedChapter] = useState(0);

    // State sesi Ulasan (lokal — hilang saat modal ditutup)
    const [queue, setQueue] = useState<MufradatWord[] | null>(null);
    const [index, setIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [xpAwarded, setXpAwarded] = useState<Record<string, boolean>>({});
    const [sessionCorrect, setSessionCorrect] = useState(0);
    const [sessionAnswered, setSessionAnswered] = useState(0);

    // Statistik keranjang (dihitung dari progress yang tersimpan)
    const stats = useMemo(() => {
        const progress = mufradatProgress || {};
        let baru = 0;
        let belajar = 0;
        let hafal = 0;
        Object.values(progress).forEach((p) => {
            if (p.box === 2) hafal++;
            else if (p.box === 1) belajar++;
            else baru++;
        });
        return {
            baru: 270 - belajar - hafal - baru,
            belajar,
            hafal,
            due: countDueWords(progress),
        };
    }, [mufradatProgress]);

    if (!isOpen) return null;

    const words = getMufradatByChapter(selectedChapter);
    const currentCard = queue && index < queue.length ? queue[index] : null;
    const isReviewDone = queue !== null && index >= queue.length;

    const startReview = () => {
        sound.playClick();
        setQueue(getDueMufradat(REVIEW_SESSION_SIZE));
        setIndex(0);
        setShowAnswer(false);
        setXpAwarded({});
        setSessionCorrect(0);
        setSessionAnswered(0);
        setTab('ulasan');
    };

    const handleReview = (benar: boolean) => {
        if (!currentCard) return;
        // XP +5 hanya sekali per kartu dalam satu sesi
        if (benar && !xpAwarded[currentCard.id]) {
            gainXP(REVIEW_XP);
            setXpAwarded((prev) => ({ ...prev, [currentCard.id]: true }));
            setSessionCorrect((c) => c + 1);
        }
        if (benar) sound.playCorrect();
        else sound.playWrong();
        reviewMufradat(currentCard.id, benar);
        setSessionAnswered((c) => c + 1);
        setShowAnswer(false);
        setIndex((i) => i + 1);
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden shadow-2xl border-4 border-amber-800 animate-slide-up relative flex flex-col">

                {/* Header */}
                <div className="bg-green-800 p-4 flex justify-between items-center text-green-50 shrink-0">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <CardsIcon className="w-6 h-6" /> Taman Kata
                    </h2>
                    <button
                        onClick={() => {
                            sound.playClick();
                            onClose();
                        }}
                        className="hover:bg-green-700 p-2 rounded-full transition-colors"
                    >
                        ✕
                    </button>
                </div>

                {/* Statistik keranjang */}
                <div className="px-4 pt-4 shrink-0">
                    <div className="flex flex-wrap gap-2 text-xs font-bold">
                        <span className="bg-gray-100 border border-gray-300 text-gray-700 px-2 py-1 rounded-full">Baru: {stats.baru}</span>
                        <span className="bg-amber-100 border border-amber-300 text-amber-800 px-2 py-1 rounded-full">Belajar: {stats.belajar}</span>
                        <span className="bg-green-100 border border-green-300 text-green-800 px-2 py-1 rounded-full">Hafal: {stats.hafal}</span>
                        <span className="bg-red-100 border border-red-300 text-red-800 px-2 py-1 rounded-full">Jatuh tempo hari ini: {stats.due}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                        Kata Arab selalu berharakat — itu inti belajar kosakata. Contoh kalimat mengikuti tangga: berharakat di Chapter 0–3, gundul dari Chapter 4.
                    </p>
                </div>

                {/* Tab */}
                <div className="flex gap-2 px-4 pt-3 shrink-0">
                    <button
                        onClick={() => { sound.playClick(); setTab('daftar'); }}
                        className={`flex-1 py-2 rounded-lg font-bold text-sm transition-colors ${tab === 'daftar' ? 'bg-green-700 text-white' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}
                    >
                        Daftar Kata
                    </button>
                    <button
                        onClick={() => { sound.playClick(); setTab('ulasan'); if (queue === null) startReview(); }}
                        className={`flex-1 py-2 rounded-lg font-bold text-sm transition-colors ${tab === 'ulasan' ? 'bg-green-700 text-white' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}
                    >
                        Ulasan ({REVIEW_SESSION_SIZE} kartu)
                    </button>
                </div>

                {/* Isi */}
                <div className="p-4 overflow-y-auto grow">
                    {tab === 'daftar' && (
                        <div>
                            {/* Pemilih chapter */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {chapters.map((ch) => (
                                    <button
                                        key={ch.id}
                                        onClick={() => { sound.playClick(); setSelectedChapter(ch.id); }}
                                        className={`px-2.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${selectedChapter === ch.id ? 'bg-amber-700 text-white border-amber-700' : 'bg-white text-amber-800 border-amber-300 hover:border-amber-600'}`}
                                    >
                                        Ch {ch.id} · {ch.name}
                                    </button>
                                ))}
                            </div>

                            {/* Daftar kata chapter terpilih */}
                            <div className="space-y-2">
                                {words.map((word) => {
                                    const progress = (mufradatProgress || {})[word.id];
                                    const box = progress ? progress.box : 0;
                                    return (
                                        <div key={word.id} className="bg-white rounded-xl border border-amber-200 p-3 shadow-sm">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <p className="text-2xl font-arabic font-bold text-amber-900 leading-relaxed" dir="rtl">{word.arab}</p>
                                                    <p className="font-bold text-gray-800">{word.arti}</p>
                                                </div>
                                                <span className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full border ${boxStyle(box)}`}>
                                                    {boxLabel(box)}
                                                </span>
                                            </div>
                                            <p className="text-right font-arabic text-lg text-amber-900 mt-1 leading-relaxed" dir="rtl">{word.contoh}</p>
                                            <p className="text-sm text-gray-500 italic">{word.artiContoh}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {tab === 'ulasan' && (
                        <div>
                            {queue === null || queue.length === 0 ? (
                                <div className="text-center py-8">
                                    <div className="flex justify-center mb-3 text-green-700"><BookIcon className="w-10 h-10" /></div>
                                    <p className="font-bold text-amber-900 mb-2">Tidak ada kartu untuk diulas</p>
                                    <p className="text-sm text-gray-600 mb-4">Semua kata sudah hafal dan belum jatuh tempo. Kembali lagi besok, atau pelajari daftar kata dulu.</p>
                                    <button
                                        onClick={() => { sound.playClick(); setTab('daftar'); }}
                                        className="bg-green-700 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-800 transition-colors shadow-lg active:scale-95"
                                    >
                                        Lihat Daftar Kata
                                    </button>
                                </div>
                            ) : isReviewDone ? (
                                <div className="text-center py-8">
                                    <div className="flex justify-center mb-3 text-green-700"><CheckIcon className="w-10 h-10" /></div>
                                    <p className="font-bold text-amber-900 text-lg mb-2">Ulasan selesai!</p>
                                    <p className="text-sm text-gray-600 mb-1">Benar {sessionCorrect} dari {sessionAnswered} kartu · +{sessionCorrect * REVIEW_XP} XP</p>
                                    <p className="text-sm text-gray-600 mb-4">Kartu yang dijawab benar naik satu keranjang; yang belum, kembali ke keranjang Baru dan muncul lagi besok.</p>
                                    <button
                                        onClick={startReview}
                                        className="bg-green-700 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-800 transition-colors shadow-lg active:scale-95"
                                    >
                                        Ulas Lagi
                                    </button>
                                </div>
                            ) : currentCard && (
                                <div>
                                    <p className="text-xs font-bold text-gray-500 mb-3 text-center">
                                        Kartu {index + 1} dari {queue.length} · Benar sejauh ini: {sessionCorrect}
                                    </p>
                                    {/* Flashcard */}
                                    <div className="bg-white rounded-2xl border-2 border-green-700/40 p-6 shadow-lg text-center mb-4">
                                        <p className="text-4xl font-arabic font-bold text-amber-900 leading-relaxed" dir="rtl">{currentCard.arab}</p>
                                        <p className="text-xs font-bold text-gray-400 mt-1">Chapter {currentCard.chapterId} · {chapters.find((c) => c.id === currentCard.chapterId)?.name ?? ''}</p>
                                        {showAnswer ? (
                                            <div className="mt-4">
                                                <p className="text-xl font-bold text-gray-800">{currentCard.arti}</p>
                                                <p className="text-right font-arabic text-xl text-amber-900 mt-3 leading-relaxed" dir="rtl">{currentCard.contoh}</p>
                                                <p className="text-sm text-gray-500 italic mt-1">{currentCard.artiContoh}</p>
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-500 mt-4">Apa artinya? Tebak dulu, lalu ketuk tombol di bawah.</p>
                                        )}
                                    </div>

                                    {!showAnswer ? (
                                        <button
                                            onClick={() => { sound.playClick(); setShowAnswer(true); }}
                                            className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-lg active:scale-95"
                                        >
                                            Lihat Arti
                                        </button>
                                    ) : (
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleReview(false)}
                                                className="flex-1 bg-red-100 border-2 border-red-400 text-red-800 py-3 rounded-lg font-bold hover:bg-red-200 transition-colors active:scale-95 flex items-center justify-center gap-2"
                                            >
                                                <CrossIcon className="w-5 h-5" /> Belum Tahu
                                            </button>
                                            <button
                                                onClick={() => handleReview(true)}
                                                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-lg active:scale-95 flex items-center justify-center gap-2"
                                            >
                                                <CheckIcon className="w-5 h-5" /> Tahu · +{REVIEW_XP} XP
                                            </button>
                                        </div>
                                    )}
                                    <p className="text-xs text-gray-500 text-center mt-3">
                                        Jujur pada diri sendiri: ketuk &quot;Tahu&quot; hanya bila kamu benar-benar ingat artinya sebelum melihat jawaban.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="bg-green-100 p-3 text-center border-t border-green-200 shrink-0 flex items-center justify-center gap-3">
                    {tab === 'ulasan' && queue !== null && !isReviewDone && (
                        <button
                            onClick={startReview}
                            className="text-sm font-bold text-green-800 underline hover:text-green-900"
                        >
                            Mulai Ulang Sesi
                        </button>
                    )}
                    <button
                        onClick={() => {
                            sound.playClick();
                            onClose();
                        }}
                        className="bg-green-800 text-green-50 px-6 py-2 rounded-lg font-bold hover:bg-green-900 transition-colors shadow-lg active:scale-95"
                    >
                        Tutup Taman
                    </button>
                </div>
            </div>
        </div>
    );
}
