// Main Question Database - Aggregates all chapter questions
// This file imports all individual chapter question banks

import { dhamirQuestions } from './questions_dhamir';
import { tashrifQuestions } from './questions_tashrif';
import { istilahiQuestions } from './questions_istilahi';
import { kalamQuestions } from './questions_kalam';
import { questionsIrab } from './questions_irab';
import { ismiyahQuestions } from './questions_ismiyah';
import { filiyahQuestions } from './questions_filiyah';
import { afalQuestions } from './questions_afal';
import { marfuatQuestions } from './questions_marfuat';
import { manshubatQuestions } from './questions_manshubat';
import { makhfudzatQuestions } from './questions_makhfudzat';
// import { awamilQuestions } from './questions_awamil'; // Replaced by Reading
import { tutorialQuestions } from './questions_tutorial';
import { harakatQuestions, guardianOfEchoesQuestions } from './questions_harakat';
import { Question } from './types';

// Export Question interface from types for backward compatibility if needed, 
// or just rely on the import. better to re-export or just use local.
export type { Question }; // Re-export for other consumers


// Combine all questions into one array
export const questions: Question[] = [
    ...dhamirQuestions,
    ...tashrifQuestions,
    ...istilahiQuestions,
    ...kalamQuestions,
    ...questionsIrab,
    ...ismiyahQuestions,
    ...filiyahQuestions,
    ...afalQuestions,
    ...marfuatQuestions,
    ...manshubatQuestions,
    ...makhfudzatQuestions,
    // ...awamilQuestions, // Replaced
    // ...readingQuestions, // Replaced by harakatQuestions
    ...harakatQuestions,
    ...tutorialQuestions,
];

// Helper to get questions by chapter
export const getQuestionsByChapter = (chapterId: number): Question[] => {
    return questions.filter(q => q.chapterId === chapterId);
};

// Helper to get random question from chapter (with optional exclusion of already asked questions)
export const getRandomQuestion = (
    chapterId: number,
    excludeIds: string[] = []
): Question | null => {
    const chapterQuestions = getQuestionsByChapter(chapterId).filter(
        q => !excludeIds.includes(q.id)
    );

    if (chapterQuestions.length === 0) {
        // If all questions have been asked, reset and allow repeats
        const allChapterQuestions = getQuestionsByChapter(chapterId);
        if (allChapterQuestions.length === 0) return null;
        return allChapterQuestions[Math.floor(Math.random() * allChapterQuestions.length)];
    }

    return chapterQuestions[Math.floor(Math.random() * chapterQuestions.length)];
};

// Helper to get random question for BOSS (from multiple chapters)
export const getRandomQuestionForBoss = (
    chapterIds: number[],
    excludeIds: string[] = []
): Question | null => {
    // Filter questions from ANY of the relevant chapters, excluding already asked ones
    const pool = questions.filter(
        q => chapterIds.includes(q.chapterId) && !excludeIds.includes(q.id)
    );

    if (pool.length === 0) {
        // If exhausted, filter from relevant chapters but ignore exclusion (Reshuffle mechanic)
        const refreshPool = questions.filter(q => chapterIds.includes(q.chapterId));
        if (refreshPool.length === 0) return null; // Should not happen if chapters have questions
        return refreshPool[Math.floor(Math.random() * refreshPool.length)];
    }

    return pool[Math.floor(Math.random() * pool.length)];
};

// Helper to get random question for Guardian of Echoes (dedicated pool)
export const getRandomQuestionForGuardian = (
    excludeIds: string[] = []
): Question | null => {
    const pool = guardianOfEchoesQuestions.filter(
        q => !excludeIds.includes(q.id)
    );

    if (pool.length === 0) {
        // If all questions asked, reshuffle
        if (guardianOfEchoesQuestions.length === 0) return null;
        return guardianOfEchoesQuestions[Math.floor(Math.random() * guardianOfEchoesQuestions.length)];
    }

    return pool[Math.floor(Math.random() * pool.length)];
};

// Get questions by difficulty
export const getQuestionsByDifficulty = (
    chapterId: number,
    difficulty: 'easy' | 'medium' | 'hard'
): Question[] => {
    return questions.filter(q => q.chapterId === chapterId && q.difficulty === difficulty);
};

// Get question count per chapter
export const getQuestionCountByChapter = (chapterId: number): number => {
    return getQuestionsByChapter(chapterId).length;
};

// Statistics helper
export const getQuestionStats = () => {
    const stats: Record<number, { total: number; easy: number; medium: number; hard: number }> = {};

    questions.forEach(q => {
        if (!stats[q.chapterId]) {
            stats[q.chapterId] = { total: 0, easy: 0, medium: 0, hard: 0 };
        }
        stats[q.chapterId].total++;
        stats[q.chapterId][q.difficulty]++;
    });

    return stats;
};

// Console log for debugging question count (dev only)
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.log('📚 Question Bank Loaded:');
    console.log(`   Chapter 1 (Dhamir): ${getQuestionCountByChapter(1)} soal`);
    console.log(`   Chapter 2 (Tashrif): ${getQuestionCountByChapter(2)} soal`);
    console.log(`   Chapter 6 (Ismiyah): ${getQuestionCountByChapter(6)} soal`);
    console.log(`   Chapter 7 (Fi'liyah): ${getQuestionCountByChapter(7)} soal`);
    console.log(`   Total: ${questions.length} soal`);
}
