'use client';

// Mode battle "Susun Kalimat" (chapter 6+).
// Kata-kata acak ditampilkan sebagai tombol; pemain mengetuk berurutan
// untuk menyusun kalimat, lalu menekan "Periksa". Ada tombol hapus
// (membatalkan kata terakhir) dan ulang (mengosongkan susunan).
// Jawaban dinilai dari correctOrder — susunan kanonik menurut data
// (arti + susunan kanonik yang menjamin keunikannya; bahasa Arab
// fleksibel, jadi komponen tidak mengklaim ini satu-satunya susunan
// gramatikal yang mungkin secara mutlak).
// Pilihan dilacak per INDEKS kata, bukan per teks, supaya kata yang
// sama (bila muncul dua kali) tetap bisa dibedakan.

import { useMemo, useState } from 'react';
import { useSound } from '@/hooks/useSound';
import { MODE_ENEMY_MAX_HP, pickRandomItem, useModeBattle, type AnswerOutcome } from '@/hooks/useModeBattle';
import { getSentenceBuildItems } from '@/data/mode_susun';
import type { SentenceBuildItem } from '@/data/types';
import ModeBattleLayout from './ModeBattleLayout';
import { CheckIcon, CrossIcon, BookIcon } from '../icons';

interface Props {
    chapterId: number;
    enemyName: string;
    onComplete: (isWin: boolean) => void;
    onChangeMode?: () => void;
}

export default function SentenceBuildBattle({ chapterId, enemyName, onComplete, onChangeMode }: Props) {
    const sound = useSound();
    const pool = useMemo(() => getSentenceBuildItems(chapterId), [chapterId]);
    const battle = useModeBattle({ chapterId, enemyMaxHp: MODE_ENEMY_MAX_HP });

    const [current, setCurrent] = useState<SentenceBuildItem | null>(() => pickRandomItem(pool, []));
    const [askedIds, setAskedIds] = useState<string[]>(() => (current ? [current.id] : []));
    const [picked, setPicked] = useState<number[]>([]);
    const [revealed, setRevealed] = useState(false);
    const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);

    // Susunan kanonik (benar) sebagai teks, untuk pembahasan.
    const correctSentence = useMemo(
        () => (current ? current.correctOrder.map((i) => current.words[i]).join(' ') : ''),
        [current?.id], // eslint-disable-line react-hooks/exhaustive-deps
    );

    if (pool.length === 0 || !current) {
        return (
            <div className="min-h-dvh bg-amber-100 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-xl font-bold text-amber-900">Belum ada soal Susun Kalimat untuk chapter ini.</p>
                <button onClick={() => onComplete(false)} className="px-6 py-3 bg-amber-500 text-white font-bold rounded-xl">Kembali ke Peta</button>
            </div>
        );
    }

    const handlePick = (index: number) => {
        if (revealed || picked.includes(index)) return;
        sound.playClick();
        setPicked((prev) => [...prev, index]);
    };

    const handleUnpick = (position: number) => {
        if (revealed) return;
        sound.playClick();
        setPicked((prev) => prev.filter((_, i) => i !== position));
    };

    const handleReset = () => {
        if (revealed) return;
        sound.playClick();
        setPicked([]);
    };

    const handleSubmit = () => {
        if (revealed || picked.length !== current.words.length) return;
        sound.playClick();
        const isCorrect = picked.length === current.correctOrder.length
            && picked.every((wordIndex, pos) => wordIndex === current.correctOrder[pos]);
        const result = battle.submitAnswer(isCorrect);
        setOutcome(result);
        setRevealed(true);
        if (result.isCorrect) sound.playCorrect();
        else sound.playWrong();
    };

    const handleNext = () => {
        if (battle.battleResult !== 'ongoing') return;
        sound.playPageTurn();
        const next = pickRandomItem(pool, askedIds);
        if (next) {
            setAskedIds((prev) => (prev.includes(next.id) ? prev : [...prev, next.id]));
            setCurrent(next);
        }
        setPicked([]);
        setOutcome(null);
        setRevealed(false);
    };

    const allPicked = picked.length === current.words.length;

    return (
        <ModeBattleLayout
            chapterId={chapterId}
            enemyName={enemyName}
            modeLabel="Susun Kalimat"
            playerHp={battle.playerHp}
            enemyHp={battle.enemyHp}
            enemyMaxHp={MODE_ENEMY_MAX_HP}
            combo={battle.combo}
            battleResult={battle.battleResult}
            onComplete={onComplete}
            onChangeMode={onChangeMode}
            footer={revealed && battle.battleResult === 'ongoing' ? (
                <div className="flex flex-col gap-3 animate-slide-up">
                    <div className={`rounded-xl px-4 py-3 text-sm flex items-start gap-3 border shadow-sm ${outcome?.isCorrect ? 'bg-green-50 border-green-200 text-green-900' : 'bg-red-50 border-red-200 text-red-900'}`}>
                        <span className="mt-0.5 shrink-0">
                            {outcome?.isCorrect
                                ? <CheckIcon className="w-5 h-5 text-green-600" />
                                : <BookIcon className="w-5 h-5 text-red-600" />}
                        </span>
                        <div className="flex-1">
                            <p className="font-medium leading-snug">{current.explanation}</p>
                            <p className="mt-2 text-sm">
                                Arti: <span className="italic">&ldquo;{current.meaning}&rdquo;</span>
                            </p>
                            {!outcome?.isCorrect && (
                                <p className="mt-1 text-sm">
                                    Susunan yang dimaksud: <span className="font-arabic font-bold text-base" dir="rtl">{correctSentence}</span>
                                </p>
                            )}
                            {outcome?.isCorrect && (
                                <p className="mt-1 text-xs font-bold">
                                    Damage {outcome.damage}
                                    {outcome.isCrit ? ' (kritikal!)' : ''} — kombo {battle.combo}x
                                </p>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={handleNext}
                        className="w-full font-black text-lg py-3.5 rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white shadow-amber-200"
                    >
                        Lanjut
                    </button>
                </div>
            ) : undefined}
        >
            <div className="sticky top-0 z-30 pb-3 pt-2 mb-4 -mx-4 px-4 shadow-md bg-white border-b border-amber-100 text-amber-900">
                <p className="text-sm font-bold text-center text-amber-700">
                    Susun kata-kata ini menjadi kalimat yang benar:
                </p>
            </div>

            {/* Susunan pemain — ketuk kata di sini untuk membatalkannya */}
            <div className="min-h-[76px] rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/60 p-3 mb-4">
                {picked.length === 0 ? (
                    <p className="text-center text-amber-800/60 text-sm py-4">Ketuk kata-kata di bawah secara berurutan</p>
                ) : (
                    <div className="flex flex-wrap justify-center gap-2" dir="rtl">
                        {picked.map((wordIndex, pos) => (
                            <button
                                key={`${wordIndex}-${pos}`}
                                onClick={() => handleUnpick(pos)}
                                disabled={revealed}
                                dir="rtl"
                                className={`px-3 py-2 rounded-xl border-2 font-arabic text-2xl leading-relaxed transition-all active:scale-95 ${
                                    revealed
                                        ? (wordIndex === current.correctOrder[pos]
                                            ? 'bg-green-500 border-green-600 text-white'
                                            : 'bg-red-500 border-red-600 text-white')
                                        : 'bg-amber-200 border-amber-400 text-amber-900'
                                }`}
                                title="Ketuk untuk membatalkan"
                            >
                                {current.words[wordIndex]}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Bank kata acak */}
            <div className="flex flex-wrap justify-center gap-2 pb-4" dir="rtl">
                {current.words.map((word, index) => {
                    const used = picked.includes(index);
                    return (
                        <button
                            key={`${word}-${index}`}
                            onClick={() => handlePick(index)}
                            disabled={revealed || used}
                            dir="rtl"
                            className={`px-3 py-2 rounded-xl border-2 transition-all active:scale-[0.96] font-arabic text-2xl sm:text-3xl leading-relaxed ${
                                used
                                    ? 'bg-gray-100 border-gray-200 text-gray-300 opacity-50'
                                    : 'bg-white hover:bg-amber-50 border-amber-200 text-amber-900 shadow-sm'
                            }`}
                        >
                            {word}
                        </button>
                    );
                })}
            </div>

            {/* Aksi: hapus terakhir / ulang / periksa */}
            {!revealed && (
                <div className="flex gap-2 pb-4">
                    <button
                        onClick={() => { if (picked.length > 0) { sound.playClick(); setPicked((prev) => prev.slice(0, -1)); } }}
                        disabled={picked.length === 0}
                        className="flex-1 py-3 rounded-xl border-2 border-amber-300 bg-white text-amber-800 font-bold disabled:opacity-40"
                    >
                        Hapus
                    </button>
                    <button
                        onClick={handleReset}
                        disabled={picked.length === 0}
                        className="flex-1 py-3 rounded-xl border-2 border-amber-300 bg-white text-amber-800 font-bold disabled:opacity-40 flex items-center justify-center gap-1"
                    >
                        <CrossIcon className="w-4 h-4" /> Ulang
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!allPicked}
                        className="flex-[2] py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black disabled:opacity-40 shadow-lg"
                    >
                        Periksa
                    </button>
                </div>
            )}
        </ModeBattleLayout>
    );
}
