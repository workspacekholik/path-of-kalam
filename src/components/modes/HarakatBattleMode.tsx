'use client';

// Mode battle "Tebak Harakat" (chapter 0-3) — PAKAI ULANG HarakatArena,
// bukan komponen baru. Wrapper ini hanya:
//  1. Menyusun pool soal dari data yang sudah ada (HarakatArena sendiri
//     hanya punya soal ch 12-14 + boss 15, jadi ch 0-3 tidak bisa
//     langsung memakai pool bawaannya):
//     - soal chapter yang questionAr-nya murni teks Arab berharakat
//       (tanpa tanda kutip/penjelasan Latin/kurung isian — soal isian
//       seperti "أَنْتَ ... (أَكْمِلِ الْجُمْلَةَ)" dikeluarkan karena
//       jawabannya terbuka, bukan satu teks pasti); jawaban benarnya
//       adalah questionAr itu sendiri, apa adanya.
//     - ch 2-3 ditambah bentuk tashrif berharakat dari mode_tashrif
//       (correctAnswer tiap item) supaya pool-nya cukup tebal.
//     Set 10 soal per battle dipilih berimbang (pickBalancedSet):
//     satu targetForm tashrif maksimal 3 soal, minimal 4 bentuk
//     berbeda — supaya tidak semua keluar bentuk yang sama.
//  2. Menghitung HP/damage/kombo dari callback onAnswer HarakatArena
//     dengan rumus yang sama seperti useModeBattle (20 x pengali kombo,
//     kritikal fahm, salah -15 HP). Tiap soal tepat satu percobaan:
//     salah -> -15 HP sekali, lalu lanjut ke soal berikut (jawaban benar
//     ditampilkan dulu); benar -> damage sekali. onAnswer dipanggil
//     tepat sekali per soal.
//  3. Menentukan menang/kalah: musuh 0 HP -> menang; pemain 0 HP ->
//     kalah; satu set selesai sementara musuh masih hidup -> kalah
//     (musuh belum tumbang). Hadiah menang +100 XP +50 gold, sama
//     seperti mode lain; HarakatArena sendiri dioper reward 0 supaya
//     tidak memberi hadiah ganda (hadiah default 500 XP/300 gold-nya
//     hanya berlaku untuk latihan Kitab ch 12-14).
//  4. Tombol "Keluar" HarakatArena kembali ke pemilih mode
//     (bila onChangeMode diisi), bukan langsung ke peta.
//
// Catatan: tidak ada timer dan tidak ada aturan boss di mode ini.

import { useMemo, useRef, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { PLAYER_MAX_HP } from '@/hooks/useBattle';
import { MODE_ENEMY_MAX_HP, MODE_WIN_GOLD, MODE_WIN_XP, MODE_WRONG_DAMAGE, MODE_XP_PER_CORRECT, shuffleArray, type ModeBattleResult } from '@/hooks/useModeBattle';
import { getQuestionsByChapter } from '@/data/questions';
import { getTashrifChainItems } from '@/data/mode_tashrif';
import type { Question } from '@/data/types';
import { getMonsterById } from '@/data/monsters';
import HarakatArena from '@/components/HarakatArena';
import { ModeResultOverlay } from './ModeBattleLayout';
import { FlameIcon } from '../icons';

interface Props {
    chapterId: number;
    enemyName: string;
    onComplete: (isWin: boolean) => void;
    onChangeMode?: () => void;
}

/** Jumlah soal per battle Tebak Harakat. */
const HARAKAT_BATTLE_QUESTIONS = 10;

/**
 * Bangun pool soal ketik-harakat untuk satu chapter dari data yang ada.
 * questionAr dipakai sebagai jawaban benar (berharakat, apa adanya);
 * HarakatArena sendiri yang menampilkannya gundul.
 */
function buildHarakatPool(chapterId: number): Question[] {
    // Soal chapter yang questionAr-nya murni teks Arab: tanpa tanda
    // kutip, tanpa titik dua, tanpa huruf Latin, tanpa kurung — soal
    // isian/latihan terstruktur lain tidak cocok untuk diketik ulang.
    // Bukan latihan vokal juga: soal makna ("مَعْنَى ...") dan soal yang
    // terpotong "..." dikeluarkan — jawaban benarnya bukan teks yang
    // pantas diketik ulang dengan harakat.
    const pure = getQuestionsByChapter(chapterId)
        .filter((q) => {
            const ar = q.questionAr || '';
            return ar.length > 0 && !/["\:A-Za-z()]/.test(ar) && !ar.includes('مَعْنَى') && !ar.trimEnd().endsWith('...');
        })
        .map((q): Question => ({
            ...q,
            type: 'harakat',
            correctAnswer: q.questionAr,
            options: undefined,
            optionsAr: undefined,
            xpReward: MODE_XP_PER_CORRECT,
        }));

    // Ch 2-3: tambah bentuk tashrif berharakat (correctAnswer tiap item).
    // Tiap kandidat ditandai "bentuk"-nya supaya pemilihan set bisa
    // dibatasi (lihat pickBalancedSet): satu targetForm maksimal 3 soal
    // per set; soal murni masing-masing bentuknya sendiri (kalimatnya
    // berbeda-beda) sehingga tidak kena cap.
    const extra: { form: string; question: Question }[] = [];
    if (chapterId === 2 || chapterId === 3) {
        for (const item of getTashrifChainItems(chapterId)) {
            extra.push({
                form: `tashrif:${item.targetForm}`,
                question: {
                    id: `hk_${item.id}`,
                    chapterId,
                    type: 'harakat',
                    difficulty: 'medium',
                    questionAr: item.correctAnswer,
                    questionId: `${item.baseVerb} (${item.meaning}) — bentuk ${item.targetForm}${item.targetDhamir ? ` untuk ${item.targetDhamir}` : ''}`,
                    correctAnswer: item.correctAnswer,
                    explanation: item.explanation,
                    xpReward: MODE_XP_PER_CORRECT,
                },
            });
        }
    }

    return pickBalancedSet(
        [
            ...pure.map((q): { form: string; question: Question } => ({ form: `pure:${q.id}`, question: q })),
            ...extra,
        ],
        HARAKAT_BATTLE_QUESTIONS,
    );
}

/**
 * Pilih set soal secara berimbang dari kandidat yang sudah diacak:
 * satu bentuk (targetForm tashrif) maksimal 3 soal per set — supaya
 * tidak semua keluar bentuk yang sama (mis. semua isim fa'il).
 * Soal murni masing-masing kuncinya unik (pure:<id>) sehingga tidak
 * kena cap. Cap 3 ini sekaligus menjamin minimal 4 bentuk berbeda
 * dalam set 10 soal: 10 soal tidak mungkin terisi dari 3 bentuk atau
 * kurang (3+3+3=9 < 10). Bila pool lebih kecil dari jumlah yang
 * diminta (mis. ch 1 hanya 8 soal), set berisi semua yang ada.
 */
function pickBalancedSet(
    candidates: { form: string; question: Question }[],
    count: number,
): Question[] {
    const picked: Question[] = [];
    const formCount = new Map<string, number>();
    for (const candidate of shuffleArray(candidates)) {
        if (picked.length >= count) break;
        const used = formCount.get(candidate.form) ?? 0;
        if (used >= 3) continue;
        formCount.set(candidate.form, used + 1);
        picked.push(candidate.question);
    }
    return shuffleArray(picked);
}

export default function HarakatBattleMode({ chapterId, enemyName, onComplete, onChangeMode }: Props) {
    const sound = useSound();
    const pool = useMemo(() => buildHarakatPool(chapterId), [chapterId]);

    const [playerHp, setPlayerHp] = useState(PLAYER_MAX_HP);
    const [enemyHp, setEnemyHp] = useState(MODE_ENEMY_MAX_HP);
    const [combo, setCombo] = useState(0);
    const [battleResult, setBattleResult] = useState<ModeBattleResult>('ongoing');
    const decidedRef = useRef(false);
    const playerHpRef = useRef(PLAYER_MAX_HP);
    const enemyHpRef = useRef(MODE_ENEMY_MAX_HP);
    const comboRef = useRef(0);

    const monster = getMonsterById(enemyName);
    const displayEnemyName = monster?.name || enemyName;

    const finishWin = () => {
        if (decidedRef.current) return;
        decidedRef.current = true;
        const store = useGameStore.getState();
        store.gainXP(MODE_WIN_XP);
        store.gainGold(MODE_WIN_GOLD);
        store.updateStats({
            totalBattlesWon: (store.stats.totalBattlesWon || 0) + 1,
        });
        if (playerHpRef.current === PLAYER_MAX_HP) {
            store.unlockAchievement('ac_jihad_03');
        }
        store.checkAchievements();
        setBattleResult('win');
    };

    const finishLose = () => {
        if (decidedRef.current) return;
        decidedRef.current = true;
        setBattleResult('lose');
    };

    // Tiap soal tepat satu percobaan (HarakatArena tidak lagi mengulang
    // soal yang salah): benar -> damage musuh, salah -> -15 HP pemain
    // sekali lalu soal berikutnya. Dipanggil tepat sekali per soal.
    const handleAnswer = (correct: boolean) => {
        if (decidedRef.current) return;
        const store = useGameStore.getState();
        const currentStats = store.stats;
        store.updateStats({
            totalQuestionsAnswered: (currentStats.totalQuestionsAnswered || 0) + 1,
            totalQuestionsCorrect: correct
                ? (currentStats.totalQuestionsCorrect || 0) + 1
                : (currentStats.totalQuestionsCorrect || 0),
            currentCorrectStreak: correct ? (currentStats.currentCorrectStreak || 0) + 1 : 0,
        });

        if (!correct) {
            comboRef.current = 0;
            setCombo(0);
            const nextHp = Math.max(0, playerHpRef.current - MODE_WRONG_DAMAGE);
            playerHpRef.current = nextHp;
            setPlayerHp(nextHp);
            if (nextHp <= 0) finishLose();
            return;
        }

        const fahm = store.playerStats.fahm;
        const isCrit = Math.random() < fahm / 100;
        const damage = Math.floor(20 * (1 + comboRef.current * 0.1) * (isCrit ? 2 : 1));
        store.gainXP(MODE_XP_PER_CORRECT);
        comboRef.current += 1;
        setCombo(comboRef.current);
        const nextEnemyHp = Math.max(0, enemyHpRef.current - damage);
        enemyHpRef.current = nextEnemyHp;
        setEnemyHp(nextEnemyHp);
        if (nextEnemyHp <= 0) finishWin();
    };

    // Satu set HarakatArena selesai. Bila musuh sudah tumbang, battle
    // pasti sudah diputuskan menang oleh handleAnswer; bila belum,
    // berarti pemain kehabisan soal sebelum menumbangkan musuh -> kalah.
    const handleHarakatComplete = () => {
        if (decidedRef.current) return;
        if (enemyHpRef.current > 0) finishLose();
        else finishWin();
    };

    if (pool.length === 0) {
        return (
            <div className="min-h-dvh bg-slate-900 text-white flex flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-xl font-bold">Belum ada soal Tebak Harakat untuk chapter ini.</p>
                <button onClick={() => onComplete(false)} className="px-6 py-3 bg-amber-600 font-bold rounded-xl">Kembali ke Peta</button>
            </div>
        );
    }

    return (
        <div className="min-h-dvh bg-slate-900 flex flex-col">
            {/* Bar HP battle (sticky, di atas HarakatArena) */}
            <div className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur border-b border-slate-700 px-4 py-2">
                <div className="max-w-2xl mx-auto">
                    <div className="flex justify-between items-center gap-3">
                        <div className="flex-1">
                            <div className="flex justify-between text-xs sm:text-sm font-bold text-green-400 mb-1">
                                <span>HP-mu</span>
                                <span>{playerHp}/{PLAYER_MAX_HP}</span>
                            </div>
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-300 ${playerHp < PLAYER_MAX_HP * 0.3 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}
                                    style={{ width: `${Math.min(100, (playerHp / PLAYER_MAX_HP) * 100)}%` }}
                                />
                            </div>
                        </div>
                        {combo > 0 && (
                            <span className="flex items-center gap-1 text-xl font-black text-orange-400 animate-pulse">
                                <FlameIcon className="w-5 h-5" />{combo}x
                            </span>
                        )}
                        <div className="flex-1">
                            <div className="flex justify-between text-xs sm:text-sm font-bold text-red-400 mb-1">
                                <span className="truncate">{displayEnemyName}</span>
                                <span>{enemyHp}/{MODE_ENEMY_MAX_HP}</span>
                            </div>
                            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-red-500 transition-all duration-300"
                                    style={{ width: `${(enemyHp / MODE_ENEMY_MAX_HP) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                    <p className="text-center text-[11px] font-bold text-amber-400 mt-1 tracking-wide">
                        Tebak Harakat — ketik ulang teks dengan harakat yang benar
                    </p>
                </div>
            </div>

            {battleResult === 'ongoing' ? (
                <HarakatArena
                    chapterId={chapterId}
                    questions={pool}
                    rewardXp={0}
                    rewardGold={0}
                    onAnswer={handleAnswer}
                    onExit={() => {
                        sound.playClick();
                        if (onChangeMode) onChangeMode();
                        else onComplete(false);
                    }}
                    onComplete={handleHarakatComplete}
                />
            ) : (
                <div className="flex-1 bg-slate-900" />
            )}

            {battleResult !== 'ongoing' && (
                <ModeResultOverlay
                    result={battleResult}
                    winXp={MODE_WIN_XP}
                    winGold={MODE_WIN_GOLD}
                    onDone={() => onComplete(battleResult === 'win')}
                />
            )}
        </div>
    );
}
