'use client';

// Mekanik battle bersama untuk mode-mode Fase 5 (Rantai Tashrif, Duel
// I'rab, Cari Kesalahan, Susun Kalimat). Angka-angkanya disamakan dengan
// useBattle/BattleArena (mode Kuis) supaya semua mode terasa sepadan:
//
// - Musuh 100 HP, pemain 100 HP (PLAYER_MAX_HP dari useBattle).
// - Jawaban benar: damage 20 x (1 + kombo x 0.1), kritikal 2x bila
//   fahm memicu (peluang fahm%), persis rumus calculateDamage useBattle.
//   Tiap jawaban benar juga +10 XP langsung (seperti xpReward soal Kuis).
// - Jawaban salah: pemain -15 HP, kombo reset ke 0.
// - Menang: HP musuh 0 -> bonus +100 XP dan +50 gold. Kalah: HP pemain 0.
// - TIDAK ada kitab drop di mode (kitab tetap hadiah battle Kuis).
// - Aturan boss (timer, salah 3x kalah) TIDAK berlaku di mode.
//
// Komponen mode hanya mengurus tampilan soal + pilihan jawaban, lalu
// memanggil submitAnswer(benar / salah). State pilihan/jawaban terungkap
// tetap dipegang komponen masing-masing karena bentuknya beda-beda
// (pilih opsi, ketuk kata, susun berurutan).

import { useCallback, useEffect, useRef, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { PLAYER_MAX_HP } from '@/hooks/useBattle';
import { submitScoreAfterBattle } from '@/lib/leaderboard';

export type ModeBattleResult = 'ongoing' | 'win' | 'lose';

// XP per jawaban benar, dan bonus saat menang — sepadan dengan Kuis
// (Kuis: xpReward soal 10-20 per jawaban + bonus menang puluhan XP).
export const MODE_XP_PER_CORRECT = 10;
export const MODE_WIN_XP = 100;
export const MODE_WIN_GOLD = 50;
export const MODE_ENEMY_MAX_HP = 100;
export const MODE_WRONG_DAMAGE = 15;

export interface AnswerOutcome {
    isCorrect: boolean;
    damage: number;
    isCrit: boolean;
}

/** Acak salinan array (Fisher-Yates). Dipakai untuk mengacak opsi. */
export function shuffleArray<T>(items: readonly T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

/**
 * Ambil satu item acak dari pool yang id-nya belum ditanyakan.
 * Bila pool sudah habis ditanyakan semua, mulai lagi dari awal
 * (id yang sudah dipakai diabaikan) — sama seperti getRandomQuestion.
 */
export function pickRandomItem<T extends { id: string }>(
    pool: readonly T[],
    excludeIds: readonly string[],
): T | null {
    if (pool.length === 0) return null;
    const fresh = pool.filter((item) => !excludeIds.includes(item.id));
    const source = fresh.length > 0 ? fresh : [...pool];
    return source[Math.floor(Math.random() * source.length)];
}

interface UseModeBattleOptions {
    chapterId: number;
    enemyMaxHp?: number;
}

export function useModeBattle({ chapterId, enemyMaxHp = MODE_ENEMY_MAX_HP }: UseModeBattleOptions) {
    const [playerHp, setPlayerHp] = useState(PLAYER_MAX_HP);
    const [enemyHp, setEnemyHp] = useState(enemyMaxHp);
    const [combo, setCombo] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [answeredCount, setAnsweredCount] = useState(0);
    const [battleResult, setBattleResult] = useState<ModeBattleResult>('ongoing');
    const [lastDamage, setLastDamage] = useState<number | null>(null);
    const [lastCrit, setLastCrit] = useState(false);
    const winRewardsGiven = useRef(false);
    // Cermin HP di ref supaya submitAnswer bisa menghitung HP berikut
    // tanpa efek samping di dalam updater setState.
    const playerHpRef = useRef(PLAYER_MAX_HP);
    const enemyHpRef = useRef(enemyMaxHp);

    // chapterId dipakai sebagai penanda identitas battle (dipakai
    // komponen turunan lewat closure); simpan agar jelas di hook.
    void chapterId;

    const submitAnswer = useCallback((isCorrect: boolean): AnswerOutcome => {
        const store = useGameStore.getState();
        const fahm = store.playerStats.fahm;

        // Catat statistik seperti BattleArena.handleAnswer.
        const currentStats = store.stats;
        store.updateStats({
            totalQuestionsAnswered: (currentStats.totalQuestionsAnswered || 0) + 1,
            totalQuestionsCorrect: isCorrect
                ? (currentStats.totalQuestionsCorrect || 0) + 1
                : (currentStats.totalQuestionsCorrect || 0),
            currentCorrectStreak: isCorrect ? (currentStats.currentCorrectStreak || 0) + 1 : 0,
        });
        setAnsweredCount((prev) => prev + 1);

        if (!isCorrect) {
            setCombo(0);
            setLastDamage(null);
            setLastCrit(false);
            const nextPlayerHp = Math.max(0, playerHpRef.current - MODE_WRONG_DAMAGE);
            playerHpRef.current = nextPlayerHp;
            setPlayerHp(nextPlayerHp);
            if (nextPlayerHp <= 0) setBattleResult('lose');
            return { isCorrect: false, damage: 0, isCrit: false };
        }

        // Rumus damage sama dengan useBattle.calculateDamage: kombo yang
        // dipakai adalah kombo SEBELUM jawaban ini (jawaban benar pertama
        // kombo 0 -> pengali 1.0).
        const isCrit = Math.random() < fahm / 100;
        const damage = Math.floor(20 * (1 + combo * 0.1) * (isCrit ? 2 : 1));
        store.gainXP(MODE_XP_PER_CORRECT);
        setCombo((prev) => prev + 1);
        setCorrectCount((prev) => prev + 1);
        setLastDamage(damage);
        setLastCrit(isCrit);
        const nextEnemyHp = Math.max(0, enemyHpRef.current - damage);
        enemyHpRef.current = nextEnemyHp;
        setEnemyHp(nextEnemyHp);
        if (nextEnemyHp <= 0) setBattleResult('win');
        return { isCorrect: true, damage, isCrit };
    }, [combo]);

    // Hadiah menang — sekali saja (penjaga ref untuk StrictMode/dev).
    // Meniru efek onBattleEnd di useBattle: XP + gold, hitung kemenangan,
    // achievement Perfect Run bila tanpa damage, lalu cek achievement.
    useEffect(() => {
        if (battleResult !== 'win' || winRewardsGiven.current) return;
        winRewardsGiven.current = true;
        const store = useGameStore.getState();
        store.gainXP(MODE_WIN_XP);
        store.gainGold(MODE_WIN_GOLD);
        store.updateStats({
            totalBattlesWon: (store.stats.totalBattlesWon || 0) + 1,
        });
        if (playerHp === PLAYER_MAX_HP) {
            store.unlockAchievement('ac_jihad_03');
        }
        store.checkAchievements();
    }, [battleResult, playerHp]);

    // Leaderboard pesantren: kirim skor terbaik saat battle mode berakhir
    // (menang/kalah) — sama seperti battle Kuis di useBattle.
    useEffect(() => {
        if (battleResult === 'ongoing') return;
        submitScoreAfterBattle();
    }, [battleResult]);

    return {
        playerHp,
        enemyHp,
        enemyMaxHp,
        combo,
        correctCount,
        answeredCount,
        battleResult,
        lastDamage,
        lastCrit,
        submitAnswer,
    };
}
