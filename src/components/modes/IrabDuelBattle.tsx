'use client';

// Mode battle "Duel I'rab" (chapter 4+).
// Pemain melihat satu kalimat gundul; kata yang ditandai [[...]] di
// data disorot, lalu pemain memilih kedudukannya dari 4 opsi berbahasa
// Indonesia. Opsi tiap soal bisa berbeda (terutama ch 4: ada set
// isim/madhi/mudhari'/huruf dan isim/madhi/amr/huruf) — komponen
// menampilkan opsi soal itu apa adanya, tanpa asumsi satu set tetap.
// Kalimat ditampilkan gundul apa adanya, sesuai tangga harakat ch 4+.

import { useMemo, useState } from 'react';
import { useSound } from '@/hooks/useSound';
import { MODE_ENEMY_MAX_HP, pickRandomItem, shuffleArray, useModeBattle, type AnswerOutcome } from '@/hooks/useModeBattle';
import { getIrabDuelItems } from '@/data/mode_irab';
import type { IrabDuelItem } from '@/data/types';
import ModeBattleLayout from './ModeBattleLayout';
import { CheckIcon, BookIcon } from '../icons';

interface Props {
    chapterId: number;
    enemyName: string;
    onComplete: (isWin: boolean) => void;
    onChangeMode?: () => void;
}

/** Pecah kalimat menjadi segmen; segmen [[...]] ditandai untuk disorot. */
function parseMarkedSentence(sentence: string): { text: string; marked: boolean }[] {
    return sentence.split(/(\[\[.+?\]\])/g).map((part) => {
        const match = /^\[\[(.+)\]\]$/.exec(part);
        if (match) return { text: match[1], marked: true };
        return { text: part, marked: false };
    });
}

export default function IrabDuelBattle({ chapterId, enemyName, onComplete, onChangeMode }: Props) {
    const sound = useSound();
    const pool = useMemo(() => getIrabDuelItems(chapterId), [chapterId]);
    const battle = useModeBattle({ chapterId, enemyMaxHp: MODE_ENEMY_MAX_HP });

    const [current, setCurrent] = useState<IrabDuelItem | null>(() => pickRandomItem(pool, []));
    const [askedIds, setAskedIds] = useState<string[]>(() => (current ? [current.id] : []));
    const [selected, setSelected] = useState<string | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);

    const shuffledOptions = useMemo(
        () => (current ? shuffleArray(current.options) : []),
        [current?.id], // eslint-disable-line react-hooks/exhaustive-deps
    );

    const segments = useMemo(
        () => (current ? parseMarkedSentence(current.sentence) : []),
        [current?.id], // eslint-disable-line react-hooks/exhaustive-deps
    );

    if (pool.length === 0 || !current) {
        return (
            <div className="min-h-dvh bg-amber-100 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-xl font-bold text-amber-900">Belum ada soal Duel I&apos;rab untuk chapter ini.</p>
                <button onClick={() => onComplete(false)} className="px-6 py-3 bg-amber-500 text-white font-bold rounded-xl">Kembali ke Peta</button>
            </div>
        );
    }

    const handleAnswer = (option: string) => {
        if (revealed) return;
        sound.playClick();
        const result = battle.submitAnswer(option === current.correctAnswer);
        setSelected(option);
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
        setSelected(null);
        setOutcome(null);
        setRevealed(false);
    };

    return (
        <ModeBattleLayout
            chapterId={chapterId}
            enemyName={enemyName}
            modeLabel="Duel I'rab"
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
                            {outcome?.isCorrect && (
                                <p className="mt-1 text-xs font-bold">
                                    Damage {outcome.damage}
                                    {outcome.isCrit ? ' (kritikal!)' : ''} — kombo {battle.combo}x
                                </p>
                            )}
                            {!outcome?.isCorrect && (
                                <p className="mt-1 font-bold text-sm">Jawaban benar: {current.correctAnswer}</p>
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
            {/* Kalimat: kata bertanda disorot */}
            <div className="sticky top-0 z-30 pb-3 pt-2 mb-4 -mx-4 px-4 shadow-md bg-white border-b border-amber-100 text-amber-900">
                <p className="text-sm font-bold text-center text-amber-700 mb-1">
                    Apa kedudukan kata yang disorot?
                </p>
                <p className="text-2xl sm:text-3xl font-arabic leading-relaxed font-bold text-center" dir="rtl">
                    {segments.map((seg, i) => (
                        seg.marked
                            ? <span key={i} className="bg-amber-300 text-amber-900 rounded-lg px-1.5 py-0.5 mx-0.5">{seg.text}</span>
                            : <span key={i}>{seg.text}</span>
                    ))}
                </p>
            </div>

            {/* Opsi kedudukan i'rab (Bahasa Indonesia, apa adanya dari data) */}
            <div className="grid gap-3 w-full grid-cols-2 pb-4">
                {shuffledOptions.map((option) => {
                    const isSelected = selected === option;
                    const isCorrect = option === current.correctAnswer;
                    let styleClass = 'bg-white hover:bg-amber-50 border-amber-200 text-amber-900 shadow-sm';
                    if (revealed) {
                        if (isCorrect) styleClass = 'bg-green-500 border-green-600 text-white !opacity-100 ring-2 ring-green-400/50 shadow-md transform scale-[1.02]';
                        else if (isSelected) styleClass = 'bg-red-500 border-red-600 text-white';
                        else styleClass = 'bg-gray-100/50 border-gray-200 text-gray-400 opacity-50 grayscale';
                    } else if (isSelected) {
                        styleClass = 'bg-amber-200 border-amber-400';
                    }
                    return (
                        <button
                            key={option}
                            onClick={() => handleAnswer(option)}
                            disabled={revealed}
                            className={`relative p-3 rounded-xl border-2 transition-all active:scale-[0.96] flex items-center justify-center text-center leading-tight min-h-[64px] font-bold text-sm sm:text-base ${styleClass}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>
        </ModeBattleLayout>
    );
}
