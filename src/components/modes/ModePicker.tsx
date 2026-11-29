'use client';

// Layar pilih mode battle (battle bebas saja — lihat BattleWithStory).
// Hanya menampilkan mode yang tersedia untuk chapter itu (getAvailableModes).
// Misi cerita dan boss TIDAK lewat sini: keduanya tetap memakai Kuis.

import { useRouter } from 'next/navigation';
import { chapters } from '@/data/chapters';
import { getAvailableModes, MODE_RANGE_LABEL, type BattleMode } from './modes';
import { BookIcon, CrossIcon, FlameIcon, ScrollIcon, SlidersIcon, SwordIcon } from '../icons';
import type { ComponentType } from 'react';

interface ModeMeta {
    name: string;
    desc: string;
    icon: ComponentType<{ className?: string }>;
}

export const MODE_META: Record<BattleMode, ModeMeta> = {
    kuis: {
        name: 'Kuis',
        desc: 'Jawab soal pilihan ganda chapter ini.',
        icon: SwordIcon,
    },
    tashrif: {
        name: 'Rantai Tashrif',
        desc: 'Pilih bentuk tashrif yang diminta; jawaban benar beruntun memperpanjang rantai.',
        icon: ScrollIcon,
    },
    irab: {
        name: 'Duel I\'rab',
        desc: 'Tentukan kedudukan kata yang disorot dalam kalimat.',
        icon: FlameIcon,
    },
    salah: {
        name: 'Cari Kesalahan',
        desc: 'Ketuk kata yang salah i\'rabnya, lalu lihat bentuk benarnya.',
        icon: CrossIcon,
    },
    susun: {
        name: 'Susun Kalimat',
        desc: 'Susun kata-kata acak menjadi kalimat yang benar.',
        icon: SlidersIcon,
    },
    harakat: {
        name: 'Tebak Harakat',
        desc: 'Ketik ulang teks gundul dengan harakat yang benar.',
        icon: BookIcon,
    },
};

interface Props {
    chapterId: number;
    enemyName: string;
    onSelect: (mode: BattleMode) => void;
    onBack?: () => void;
}

export default function ModePicker({ chapterId, enemyName, onSelect, onBack }: Props) {
    const router = useRouter();
    const chapter = chapters.find((c) => c.id === chapterId);
    const modes = getAvailableModes(chapterId);

    return (
        <div className="min-h-dvh bg-gradient-to-b from-amber-100 via-amber-50 to-amber-100 text-gray-900 flex flex-col items-center px-4 py-8">
            <div className="w-full max-w-lg">
                <p className="text-center text-sm font-bold text-amber-700 tracking-wide">CHAPTER {chapterId}{chapter ? ` — ${chapter.name}` : ''}</p>
                <h1 className="text-3xl font-black text-center text-amber-900 mt-1">Pilih Mode Battle</h1>
                <p className="text-center text-amber-800/80 mt-1">
                    Lawanmu: <span className="font-bold">{enemyName}</span> — semua mode memakai aturan yang sama: musuh 100 HP, jawaban benar menyerang, jawaban salah mengurangi HP-mu.
                </p>

                <div className="grid gap-3 mt-6">
                    {modes.map((mode) => {
                        const meta = MODE_META[mode];
                        const Icon = meta.icon;
                        return (
                            <button
                                key={mode}
                                onClick={() => onSelect(mode)}
                                className="w-full text-left bg-white/90 backdrop-blur-sm border-2 border-amber-200 hover:border-amber-400 hover:bg-white rounded-2xl p-4 shadow-lg transition-all active:scale-[0.98] flex items-center gap-4"
                            >
                                <span className="w-12 h-12 shrink-0 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-700 flex items-center justify-center">
                                    <Icon className="w-6 h-6" />
                                </span>
                                <span className="flex-1 min-w-0">
                                    <span className="flex items-center gap-2 flex-wrap">
                                        <span className="font-black text-lg text-amber-900">{meta.name}</span>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-700">
                                            {MODE_RANGE_LABEL[mode]}
                                        </span>
                                    </span>
                                    <span className="block text-sm text-gray-600 mt-0.5">{meta.desc}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <button
                    onClick={() => { if (onBack) onBack(); else router.push('/map'); }}
                    className="w-full mt-6 py-3 rounded-xl border-2 border-amber-300 bg-white text-amber-800 font-bold shadow-sm"
                >
                    Kembali ke Peta
                </button>
                <p className="text-center text-xs text-amber-800/60 mt-3">
                    Mode battle tidak memberi kitab — kitab tetap hadiah battle Kuis.
                </p>
            </div>
        </div>
    );
}
