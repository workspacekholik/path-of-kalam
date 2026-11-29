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
