'use client';

// Mode battle "Cari Kesalahan" (chapter 5-11).
// Pemain melihat satu kalimat gundul dan mengetuk kata yang menurutnya
// salah i'rabnya. Setelah menjawab, ditampilkan bentuk benar kata itu
// (correctForm, berharakat — dari data) + penjelasan.
// Satu kata dalam kalimat memang salah; kata yang diketuk dibandingkan
// dengan correctAnswer persis seperti tertulis di kalimat.

import { useMemo, useState } from 'react';
import { useSound } from '@/hooks/useSound';
import { MODE_ENEMY_MAX_HP, pickRandomItem, useModeBattle, type AnswerOutcome } from '@/hooks/useModeBattle';
import { getFindErrorItems } from '@/data/mode_salah';
import type { FindErrorItem } from '@/data/types';
import ModeBattleLayout from './ModeBattleLayout';
import { CheckIcon, BookIcon } from '../icons';

interface Props {
    chapterId: number;
    enemyName: string;
    onComplete: (isWin: boolean) => void;
    onChangeMode?: () => void;
}

export default function FindErrorBattle({ chapterId, enemyName, onComplete, onChangeMode }: Props) {
    const sound = useSound();
    const pool = useMemo(() => getFindErrorItems(chapterId), [chapterId]);
    const battle = useModeBattle({ chapterId, enemyMaxHp: MODE_ENEMY_MAX_HP });

    const [current, setCurrent] = useState<FindErrorItem | null>(() => pickRandomItem(pool, []));
    const [askedIds, setAskedIds] = useState<string[]>(() => (current ? [current.id] : []));
    const [selected, setSelected] = useState<string | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);

    // Kata-kata kalimat, urutan seperti di kalimat (bukan urutan opsi).
    const words = useMemo(() => (current ? current.sentence.split(' ') : []), [current?.id]); // eslint-disable-line react-hooks/exhaustive-deps

    if (pool.length === 0 || !current) {
        return (
            <div className="min-h-dvh bg-amber-100 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-xl font-bold text-amber-900">Belum ada soal Cari Kesalahan untuk chapter ini.</p>
                <button onClick={() => onComplete(false)} className="px-6 py-3 bg-amber-500 text-white font-bold rounded-xl">Kembali ke Peta</button>
            </div>
        );
    }

    const handleAnswer = (word: string) => {
        if (revealed) return;
        sound.playClick();
        const result = battle.submitAnswer(word === current.correctAnswer);
        setSelected(word);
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
            modeLabel="Cari Kesalahan"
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
                                Kata yang salah: <span className="font-arabic font-bold text-base" dir="rtl">{current.correctAnswer}</span>
                                {' '}— bentuk benarnya: <span className="font-arabic font-bold text-lg" dir="rtl">{current.correctForm}</span>
                            </p>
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
                    Ketuk kata yang salah i&apos;rabnya:
                </p>
            </div>

            {/* Kalimat: tiap kata adalah tombol */}
            <div className="flex flex-wrap justify-center gap-2 pb-4" dir="rtl">
                {words.map((word, index) => {
                    const isSelected = selected === word;
                    const isWrongWord = word === current.correctAnswer;
                    let styleClass = 'bg-white hover:bg-amber-50 border-amber-200 text-amber-900 shadow-sm';
                    if (revealed) {
                        if (isWrongWord) styleClass = 'bg-red-500 border-red-600 text-white !opacity-100 ring-2 ring-red-400/50 shadow-md';
                        else if (isSelected) styleClass = 'bg-red-500 border-red-600 text-white';
                        else styleClass = 'bg-gray-100/50 border-gray-200 text-gray-400 opacity-50 grayscale';
                    } else if (isSelected) {
                        styleClass = 'bg-amber-200 border-amber-400';
                    }
                    return (
                        <button
                            key={`${word}-${index}`}
                            onClick={() => handleAnswer(word)}
                            disabled={revealed}
                            dir="rtl"
                            className={`px-3 py-2 rounded-xl border-2 transition-all active:scale-[0.96] font-arabic text-2xl sm:text-3xl leading-relaxed ${styleClass}`}
                        >
                            {word}
                        </button>
                    );
                })}
            </div>
            <p className="text-center text-sm text-amber-800/70 pb-4">
                Ada satu kata yang akhirannya tidak sesuai dengan kedudukannya.
            </p>
        </ModeBattleLayout>
    );
}
