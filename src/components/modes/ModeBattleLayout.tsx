'use client';

// Cangkang tampilan bersama untuk mode-mode battle Fase 5: bar HP pemain
// + musuh, arena visual (avatar pemain vs musuh, tombol kabur), area soal
// (children), footer penjelasan + tombol lanjut, dan layar hasil.
// Disengaja mirip BattleArena (tema terang yang sama) supaya pemain tidak
// perlu belajar ulang tampilannya saat ganti mode.
//
// Mode TIDAK memberi kitab drop — overlay hasil hanya menampilkan XP/gold.

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { PLAYER_MAX_HP } from '@/hooks/useBattle';
import { MODE_WIN_GOLD, MODE_WIN_XP, type ModeBattleResult } from '@/hooks/useModeBattle';
import { getMonsterById } from '@/data/monsters';
import { CheckIcon, CrossIcon, ExitIcon, FlameIcon, SwordIcon, TrophyIcon } from '../icons';

interface ModeBattleLayoutProps {
    chapterId: number;
    enemyName: string;
    modeLabel: string;
    playerHp: number;
    enemyHp: number;
    enemyMaxHp: number;
    combo: number;
    battleResult: ModeBattleResult;
    onComplete: (isWin: boolean) => void;
    /** Bila diisi, tampil tombol "Mode lain" untuk kembali ke pemilih mode. */
    onChangeMode?: () => void;
    children: React.ReactNode;
    /** Footer penjelasan + tombol lanjut; tampil hanya saat jawaban terungkap. */
    footer?: React.ReactNode;
}

export default function ModeBattleLayout({
    enemyName,
    modeLabel,
    playerHp,
    enemyHp,
    enemyMaxHp,
    combo,
    battleResult,
    onComplete,
    onChangeMode,
    children,
    footer,
}: ModeBattleLayoutProps) {
    const router = useRouter();
    const sound = useSound();
    const { playerName, playerGender } = useGameStore();
    const [confirmSurrender, setConfirmSurrender] = useState(false);
    const prevCombo = useRef(0);

    const avatarPath = playerGender === 'female'
        ? '/characters/player_santriwati.png'
        : '/characters/player_santri.png';

    const monster = getMonsterById(enemyName);
    const displayEnemyName = monster?.name || enemyName;
    const enemyImage = monster?.image || '/characters/monster_golem.png';

    // Bunyi kombo seperti BattleArena.
    useEffect(() => {
        if (combo > prevCombo.current && combo > 1) {
            sound.playCombo();
        }
        prevCombo.current = combo;
    }, [combo, sound]);

    return (
        <div className="h-dvh font-sans text-gray-900 relative overflow-hidden flex flex-col bg-gradient-to-b from-amber-100 via-amber-50 to-amber-100">
            <div className="absolute inset-0 pointer-events-none bg-[url('/patterns/pattern.png')] opacity-5"></div>

            {/* 1. HEADER HP */}
            <div className="relative z-20 px-4 pt-2 pb-1 shrink-0"
                style={{ paddingTop: 'max(0.5rem, var(--safe-top))' }}>
                <div className="max-w-2xl mx-auto rounded-xl p-2 bg-white/60 backdrop-blur-md border border-amber-200 shadow-lg">
                    <div className="flex justify-between items-center gap-3">
                        <div className="flex-1">
                            <div className="flex justify-between text-sm sm:text-base font-bold text-green-600 mb-1">
                                <span className="truncate max-w-[100px] sm:max-w-none text-green-700 dark:text-green-500">{playerName || 'SANTRI'}</span>
                                <span>{playerHp}/{PLAYER_MAX_HP}</span>
                            </div>
                            <div className="h-4 bg-gray-200/50 rounded-full overflow-hidden border border-gray-300/50">
                                <div
                                    className={`h-full transition-all duration-300 ${playerHp < PLAYER_MAX_HP * 0.3 ? 'bg-red-500 animate-pulse' : 'bg-gradient-to-r from-green-500 to-green-400'}`}
                                    style={{ width: `${Math.min(100, (playerHp / PLAYER_MAX_HP) * 100)}%` }}
                                />
                            </div>
                        </div>

                        {combo > 0 && (
                            <div className="w-16 flex flex-col items-center">
                                <span className="flex items-center gap-1 text-2xl font-black text-orange-500 drop-shadow-md animate-pulse">
                                    <FlameIcon className="w-6 h-6" />{combo}x
                                </span>
                            </div>
                        )}

                        <div className="flex-1">
                            <div className="flex justify-between text-sm sm:text-base font-bold text-red-700/80 mb-1">
                                <span className="truncate max-w-[100px] sm:max-w-none text-right text-red-700 dark:text-red-400">{displayEnemyName}</span>
                                <span>{enemyHp}/{enemyMaxHp}</span>
                            </div>
                            <div className="h-4 bg-gray-200/50 rounded-full overflow-hidden border border-gray-300/50">
                                <div
                                    className="h-full bg-gradient-to-l from-red-500 to-red-400 transition-all duration-300"
                                    style={{ width: `${(enemyHp / enemyMaxHp) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                    <p className="text-center text-[11px] font-bold text-amber-700 mt-1 tracking-wide">{modeLabel}</p>
                </div>
            </div>

            {/* 2. ARENA VISUAL */}
            <div className="relative z-10 flex-none h-[30vh] sm:h-[34vh] w-full flex items-center justify-center py-2">
                <div className="w-full max-w-lg mx-auto h-full px-4">
                    <div className="relative w-full h-full rounded-2xl flex items-center justify-between px-4 sm:px-12 overflow-hidden backdrop-blur-sm bg-gradient-to-b from-amber-200/50 to-amber-300/50 border border-amber-300 shadow-inner">
                        <div className="relative text-center shrink-0">
                            <div className="animate-float">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-amber-500 bg-amber-200 shadow-lg overflow-hidden mx-auto relative group">
                                    <img src={avatarPath} alt="Player" className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform" />
                                </div>
                            </div>
                            <p className="mt-2 text-xs sm:text-sm font-bold text-amber-900 bg-white/60 px-2 py-0.5 rounded-full shadow-sm inline-block min-w-[60px]">{playerName || 'SANTRI'}</p>
                        </div>

                        <div className="flex flex-col items-center gap-1 z-10">
                            <span className="text-amber-600 drop-shadow-md animate-pulse"><SwordIcon className="w-9 h-9 sm:w-12 sm:h-12" /></span>
                            <button
                                onClick={() => {
                                    if (confirmSurrender) {
                                        sound.playClick();
                                        if (onComplete) {
                                            onComplete(false);
                                        } else {
                                            router.push('/map');
                                        }
                                    } else {
                                        setConfirmSurrender(true);
                                        setTimeout(() => setConfirmSurrender(false), 3000);
                                    }
                                }}
                                className="group relative mt-2 flex flex-col items-center justify-center transition-transform hover:scale-105 active:scale-95"
                                title="Kabur"
                            >
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-b from-red-500 to-red-700 border-2 border-amber-300 shadow-[0_4px_0_rgb(153,27,27)] group-hover:shadow-[0_2px_0_rgb(153,27,27)] group-hover:translate-y-[2px] transition-all flex items-center justify-center z-10 text-white ${confirmSurrender ? 'animate-pulse' : ''}`}>
                                    <ExitIcon className="w-5 h-5" />
                                </div>
                                {confirmSurrender && (
                                    <span className="text-[10px] font-bold text-red-700 bg-white/80 px-1.5 py-0.5 rounded-full mt-1">Yakin kabur?</span>
                                )}
                            </button>
                            {onChangeMode && (
                                <button
                                    onClick={() => { sound.playClick(); onChangeMode(); }}
                                    className="mt-1 text-[11px] font-bold text-amber-800 bg-white/70 px-2 py-1 rounded-full border border-amber-300 shadow-sm"
                                >
                                    Mode lain
                                </button>
                            )}
                        </div>

                        <div className="relative text-center shrink-0">
                            <div className="animate-float" style={{ animationDelay: '1.5s' }}>
                                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-red-400 bg-red-100 shadow-lg overflow-hidden mx-auto relative flex items-center justify-center">
                                    <img
                                        src={enemyImage}
                                        alt={displayEnemyName}
                                        className="w-full h-full object-cover"
                                        style={{
                                            filter: `hue-rotate(${monster?.hueRotate || 0}deg)`,
                                            transform: `scale(${monster?.scale || 1})`,
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="mt-2 flex flex-col items-center">
                                <p className="text-xs font-bold text-amber-800 bg-white/60 px-2 py-0.5 rounded-full shadow-sm">{displayEnemyName}</p>
                                {monster?.nameAr && (
                                    <p className="text-[10px] font-arabic text-amber-700 mt-0.5" dir="rtl">{monster.nameAr}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. AREA SOAL */}
            <div className="relative z-20 rounded-t-3xl shadow-[0_-5px_30px_rgba(0,0,0,0.1)] flex-1 min-h-0 flex flex-col w-full max-w-lg mx-auto bg-white border-t border-amber-300">
                <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col relative">
                    {children}
                </div>
                {footer && (
                    <div className="shrink-0 p-4 pt-0">
                        {footer}
                    </div>
                )}
            </div>

            {/* 4. LAYAR HASIL */}
            {battleResult !== 'ongoing' && (
                <ModeResultOverlay result={battleResult} onDone={() => onComplete(battleResult === 'win')} />
            )}
        </div>
    );
}

/** Layar hasil battle mode (dipakai juga oleh HarakatBattleMode). */
export function ModeResultOverlay({
    result,
    winXp = MODE_WIN_XP,
    winGold = MODE_WIN_GOLD,
    onDone,
}: {
    result: ModeBattleResult;
    winXp?: number;
    winGold?: number;
    onDone: () => void;
}) {
    const sound = useSound();
    const doneRef = useRef(false);
    const onDoneRef = useRef(onDone);
    onDoneRef.current = onDone;
    const isWin = result === 'win';

    // Bunyi menang/kalah sekali saat overlay muncul.
    useEffect(() => {
        if (isWin) sound.playVictory();
        else sound.playDefeat();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Lanjut otomatis seperti BattleArena (2,5 detik setelah menang /
    // kalah), tapi pemain juga bisa menekan tombol langsung. Penjaga ref
    // supaya onDone tidak terpanggil dua kali; onDone dibaca lewat ref
    // agar timer tidak ter-reset tiap render parent.
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!doneRef.current) {
                doneRef.current = true;
                onDoneRef.current();
            }
        }, 2500);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 animate-fade-in backdrop-blur-sm">
            <div className={`w-full max-w-sm rounded-3xl p-6 text-center border-4 shadow-2xl ${isWin ? 'border-green-400 bg-gradient-to-br from-green-50 to-green-100' : 'border-red-400 bg-gradient-to-br from-red-50 to-red-100'}`}>
                <div className={`mx-auto mb-4 w-20 h-20 rounded-full flex items-center justify-center border-4 animate-bounce ${isWin ? 'bg-green-500 border-green-300 text-white' : 'bg-red-500 border-red-300 text-white'}`}>
                    {isWin ? <TrophyIcon className="w-10 h-10" /> : <CrossIcon className="w-10 h-10" />}
                </div>
                <h2 className={`text-4xl font-black mb-1 ${isWin ? 'text-green-700' : 'text-red-700'}`}>
                    {isWin ? 'Kemenangan!' : 'Kekalahan...'}
                </h2>
                <p className="text-gray-600 mb-2">
                    {isWin
                        ? `+${winXp} XP + ${winGold} gold!`
                        : 'Jangan menyerah, pelajari lagi!'}
                </p>
                <p className="text-xs text-gray-500 mb-2 flex items-center justify-center gap-1">
                    <CheckIcon className="w-4 h-4" /> Mode battle tidak memberi kitab — kitab tetap hadiah battle Kuis.
                </p>
                <button
                    onClick={() => {
                        sound.playClick();
                        if (!doneRef.current) {
                            doneRef.current = true;
                            onDone();
                        }
                    }}
                    className={`w-full font-bold py-3 mt-4 rounded-xl shadow-lg hover:scale-105 transition-transform ${isWin ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
                >
                    Kembali ke Peta
                </button>
            </div>
        </div>
    );
}
