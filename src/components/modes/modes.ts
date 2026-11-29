// Mode-mode battle Fase 5: jenis mode + chapter mana saja tiap mode
// tersedia. Satu sumber kebenaran untuk pemilih mode (ModePicker) dan
// BattleWithStory, supaya keduanya tidak bisa berbeda pendapat.
//
// - Kuis: semua chapter (mode lama, BattleArena).
// - Rantai Tashrif: ch 2-3 (data mode_tashrif berharakat penuh).
// - Duel I'rab: ch 4+ (data mode_irab, kalimat gundul).
// - Cari Kesalahan: ch 5-11 (data mode_salah).
// - Susun Kalimat: ch 6+ (data mode_susun).
// - Tebak Harakat: ch 0-3 (pakai ulang HarakatArena; soal diturunkan
//   dari soal chapter yang questionAr-nya murni Arab + bentuk tashrif
//   berharakat — lihat HarakatBattleMode).

export type BattleMode = 'kuis' | 'tashrif' | 'irab' | 'salah' | 'susun' | 'harakat';

export const ALL_BATTLE_MODES: BattleMode[] = ['kuis', 'tashrif', 'irab', 'salah', 'susun', 'harakat'];

/** Mode apa saja yang tersedia untuk satu chapter. */
export function getAvailableModes(chapterId: number): BattleMode[] {
    const modes: BattleMode[] = ['kuis'];
    if (chapterId >= 2 && chapterId <= 3) modes.push('tashrif');
    if (chapterId >= 4) modes.push('irab');
    if (chapterId >= 5 && chapterId <= 11) modes.push('salah');
    if (chapterId >= 6) modes.push('susun');
    if (chapterId >= 0 && chapterId <= 3) modes.push('harakat');
    return modes;
}

/** Label jangkauan chapter untuk kartu pemilih mode. */
export const MODE_RANGE_LABEL: Record<BattleMode, string> = {
    kuis: 'Semua chapter',
    tashrif: 'Chapter 2-3',
    irab: 'Chapter 4+',
    salah: 'Chapter 5-11',
    susun: 'Chapter 6+',
    harakat: 'Chapter 0-3',
};
