'use client';

// Mode battle "Rantai Tashrif" (chapter 2-3).
// Pemain melihat kata kerja dasar (berharakat penuh, sesuai tangga
// harakat ch 0-3) + dhamir + bentuk yang diminta, lalu memilih 1 dari
// 4 bentuk tashrif. Jawaban benar beruntun memperpanjang rantai/kombo
// (kombo ditampilkan di bar HP, seperti mode Kuis — makin panjang
// rantai, makin besar damage lewat pengali kombo useModeBattle).
// Data ditampilkan apa adanya; komponen tidak menambah/menghapus harakat.

import { useMemo, useState } from 'react';
import { useSound } from '@/hooks/useSound';
import { MODE_ENEMY_MAX_HP, pickRandomItem, shuffleArray, useModeBattle, type AnswerOutcome } from '@/hooks/useModeBattle';
import { getTashrifChainItems } from '@/data/mode_tashrif';
import type { TashrifChainItem } from '@/data/types';
import ModeBattleLayout from './ModeBattleLayout';
import { CheckIcon, BookIcon } from '../icons';

interface Props {
    chapterId: number;
    enemyName: string;
    onComplete: (isWin: boolean) => void;
    onChangeMode?: () => void;
}

export default function TashrifChainBattle({ chapterId, enemyName, onComplete, onChangeMode }: Props) {
    const sound = useSound();
    const pool = useMemo(() => getTashrifChainItems(chapterId), [chapterId]);
    const battle = useModeBattle({ chapterId, enemyMaxHp: MODE_ENEMY_MAX_HP });

    const [current, setCurrent] = useState<TashrifChainItem | null>(() => pickRandomItem(pool, []));
    const [askedIds, setAskedIds] = useState<string[]>(() => (current ? [current.id] : []));
    const [selected, setSelected] = useState<string | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);

    // Opsi diacak tiap soal supaya posisi jawaban benar tidak menentu.
    const shuffledOptions = useMemo(
        () => (current ? shuffleArray(current.options) : []),
        [current?.id], // eslint-disable-line react-hooks/exhaustive-deps
    );

    if (pool.length === 0 || !current) {
        return (
            <div className="min-h-dvh bg-amber-100 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-xl font-bold text-amber-900">Belum ada soal Rantai Tashrif untuk chapter ini.</p>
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
            modeLabel="Rantai Tashrif"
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
                                    Rantai {battle.combo}x — damage {outcome.damage}
                                    {outcome.isCrit ? ' (kritikal!)' : ''}
                                </p>
                            )}
                            {!outcome?.isCorrect && (
                                <p className="mt-1 font-bold font-arabic text-lg text-right" dir="rtl">{current.correctAnswer}</p>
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
            {/* Pertanyaan: kata dasar + bentuk yang diminta */}
            <div className="sticky top-0 z-30 pb-3 pt-2 mb-4 -mx-4 px-4 shadow-md bg-white border-b border-amber-100 text-amber-900">
                <p className="text-sm font-bold text-center text-amber-700">
                    Bentuk <span className="text-amber-900">{current.targetForm}</span> dari kata kerja ini
                    {current.targetDhamir ? <> untuk dhamir <span className="font-arabic text-lg" dir="rtl">{current.targetDhamir}</span></> : ''}:
                </p>
                <p className="text-3xl sm:text-4xl font-arabic leading-relaxed font-bold text-center" dir="rtl">
                    {current.baseVerb}
                </p>
                <p className="text-base sm:text-lg font-medium text-center italic text-amber-800">
                    {current.baseVerb} = &ldquo;{current.meaning}&rdquo;
                </p>
            </div>

            {/* Opsi bentuk tashrif (berharakat, apa adanya dari data) */}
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
                            dir="rtl"
                            className={`relative p-3 rounded-xl border-2 transition-all active:scale-[0.96] flex items-center justify-center text-center leading-tight min-h-[64px] font-arabic text-2xl sm:text-3xl ${styleClass}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>
        </ModeBattleLayout>
    );
}
