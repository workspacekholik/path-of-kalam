export interface Question {
    id: string;
    chapterId: number;
    type: 'multiple_choice' | 'fill_blank' | 'identify' | 'harakat' | 'reading';
    difficulty: 'easy' | 'medium' | 'hard';
    questionAr: string;
    questionId: string;
    options?: string[];
    optionsAr?: string[]; // Optional Arabic text for options (display only)
    correctAnswer: string;
    explanation: string;
    xpReward: number;
}

// Fase 5 — mode battle baru (data saja; komponen dibangun B2).
export interface TashrifChainItem {
    id: string;
    chapterId: number;
    baseVerb: string; // Berharakat penuh (ch 2-3)
    meaning: string; // Arti Indonesia kata kerja dasar
    targetDhamir?: string; // Dhamir yang diminta (ch 2); kosong untuk ch 3
    targetForm: string; // Bentuk yang diminta: madhi/mudhari'/amr/mashdar/isim fa'il/...
    options: string[]; // 4 bentuk berharakat, semuanya unik
    correctAnswer: string;
    explanation: string;
}

export interface IrabDuelItem {
    id: string;
    chapterId: number;
    sentence: string; // Gundul (ch 4+); kata yang ditandai [[...]]
    options: string[]; // 4 kedudukan i'rab berbahasa Indonesia
    correctAnswer: string;
    explanation: string;
}

export interface FindErrorItem {
    id: string;
    chapterId: number;
    sentence: string; // Gundul; SATU kata dengan akhir i'rab yang salah
    options: string[]; // Kata-kata dari kalimat itu
    correctAnswer: string; // Kata yang salah (seperti tertulis di kalimat)
    correctForm: string; // Kata itu dalam bentuk yang benar, berharakat
    explanation: string;
}

export interface SentenceBuildItem {
    id: string;
    chapterId: number;
    words: string[]; // Kata Arab gundul dalam urutan acak
    correctOrder: number[]; // Permutasi lengkap indeks words
    meaning: string; // Arti Indonesia kalimat yang benar
    explanation: string;
}

// Fase 5 D1 — Mufradat (Taman Kata) + pengulangan berjarak (SRS).
// Kata yang dipelajari (arab) SELALU berharakat penuh; contoh kalimat
// mengikuti tangga harakat (berharakat ch 0-3, gundul ch 4+).
export interface MufradatWord {
    id: string; // unik, mis. 'mf_01_01'
    chapterId: number;
    arab: string; // SELALU berharakat penuh
    arti: string; // Arti Indonesia
    contoh: string; // Kalimat contoh (berharakat ch 0-3, gundul ch 4+)
    artiContoh: string; // Arti Indonesia kalimat contoh
}

// SRS: 3 keranjang — 0 = baru, 1 = belajar, 2 = hafal.
export type MufradatBox = 0 | 1 | 2;

export interface MufradatProgressEntry {
    box: MufradatBox;
    dueAt: number; // epoch ms — kapan kata ini jatuh tempo diulas lagi
}
