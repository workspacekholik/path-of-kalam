import { Question } from './types';

/*
  Refined I'rab Questions
  - Chapter 12: Multiple Choice (4 Options) - 50 Questions (Fi'il+Fa'il+Maf'ul, Mubtada+Khobar, etc.)
  - Chapter 13 & 14: Multiple Choice (3 Options)
  - Chapter 15: Input (Harakat Type)
*/

// ============================================================================
// CHAPTER 12: Kalimat Sederhana (Simple Sentences) - 4 Options
// ============================================================================
export const harakatQuestionsChapter12: Question[] = [
    // --- PART 1: Fi'il + Fa'il + Maf'ul ---
    {
        id: 'har_12_01',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'كتب الأستاذ الدرس',
        questionId: 'Pilih harakat yang benar:',
        options: ['كَتَبَ الْأُسْتَاذُ الدَّرْسَ', 'كَتَبَ الْأُسْتَاذَ الدَّرْسُ', 'كَتَبَ الْأُسْتَاذُ الدَّرْسِ', 'كَتَبِ الْأُسْتَاذُ الدَّرْسَ'],
        optionsAr: ['كَتَبَ الْأُسْتَاذُ الدَّرْسَ', 'كَتَبَ الْأُسْتَاذَ الدَّرْسُ', 'كَتَبَ الْأُسْتَاذُ الدَّرْسِ', 'كَتَبِ الْأُسْتَاذُ الدَّرْسَ'],
        correctAnswer: 'كَتَبَ الْأُسْتَاذُ الدَّرْسَ',
        explanation: 'Fi\'il + Fa\'il (Marfu) + Maf\'ul Bih (Manshub)',
        xpReward: 30
    },
    {
        id: 'har_12_02',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'قرأ الإمام القرآن',
        questionId: 'Pilih harakat yang benar:',
        options: ['قَرَأَ الْإِمَامُ الْقُرْآنَ', 'قَرَأَ الْإِمَامَ الْقُرْآنُ', 'قَرَأَ الْإِمَامُ الْقُرْآنِ', 'قَرَأَ الْإِمَامِ الْقُرْآنَ'],
        optionsAr: ['قَرَأَ الْإِمَامُ الْقُرْآنَ', 'قَرَأَ الْإِمَامَ الْقُرْآنُ', 'قَرَأَ الْإِمَامُ الْقُرْآنِ', 'قَرَأَ الْإِمَامِ الْقُرْآنَ'],
        correctAnswer: 'قَرَأَ الْإِمَامُ الْقُرْآنَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_03',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'نصر الله المؤمن', // Singular for clarity
        questionId: 'Pilih harakat yang benar:',
        options: ['نَصَرَ اللهُ الْمُؤْمِنَ', 'نَصَرَ اللهَ الْمُؤْمِنُ', 'نَصَرَ اللهُ الْمُؤْمِنِ', 'نَصَرَ اللهِ الْمُؤْمِنَ'],
        optionsAr: ['نَصَرَ اللهُ الْمُؤْمِنَ', 'نَصَرَ اللهَ الْمُؤْمِنُ', 'نَصَرَ اللهُ الْمُؤْمِنِ', 'نَصَرَ اللهِ الْمُؤْمِنَ'],
        correctAnswer: 'نَصَرَ اللهُ الْمُؤْمِنَ',
        explanation: 'Fa\'il (Allah) Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_04',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ضرب الولد القطة',
        questionId: 'Pilih harakat yang benar:',
        options: ['ضَرَبَ الْوَلَدُ الْقِطَّةَ', 'ضَرَبَ الْوَلَدَ الْقِطَّةُ', 'ضَرَبَ الْوَلَدُ الْقِطَّةِ', 'ضَرَبَ الْوَلَدِ الْقِطَّةَ'],
        optionsAr: ['ضَرَبَ الْوَلَدُ الْقِطَّةَ', 'ضَرَبَ الْوَلَدَ الْقِطَّةُ', 'ضَرَبَ الْوَلَدُ الْقِطَّةِ', 'ضَرَبَ الْوَلَدِ الْقِطَّةَ'],
        correctAnswer: 'ضَرَبَ الْوَلَدُ الْقِطَّةَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_05',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'رفع التلميذ اليد',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَفَعَ التِّلْمِيذُ الْيَدَ', 'رَفَعَ التِّلْمِيذَ الْيَدُ', 'رَفَعَ التِّلْمِيذُ الْيَدِ', 'رَفَعَ التِّلْمِيذِ الْيَدَ'],
        optionsAr: ['رَفَعَ التِّلْمِيذُ الْيَدَ', 'رَفَعَ التِّلْمِيذَ الْيَدُ', 'رَفَعَ التِّلْمِيذُ الْيَدِ', 'رَفَعَ التِّلْمِيذِ الْيَدَ'],
        correctAnswer: 'رَفَعَ التِّلْمِيذُ الْيَدَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_06',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'غسل المريض الوجه',
        questionId: 'Pilih harakat yang benar:',
        options: ['غَسَلَ الْمَرِيضُ الْوَجْهَ', 'غَسَلَ الْمَرِيضَ الْوَجْهُ', 'غَسَلَ الْمَرِيضُ الْوَجْهِ', 'غَسَلَ الْمَرِيضِ الْوَجْهَ'],
        optionsAr: ['غَسَلَ الْمَرِيضُ الْوَجْهَ', 'غَسَلَ الْمَرِيضَ الْوَجْهُ', 'غَسَلَ الْمَرِيضُ الْوَجْهِ', 'غَسَلَ الْمَرِيضِ الْوَجْهَ'],
        correctAnswer: 'غَسَلَ الْمَرِيضُ الْوَجْهَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_07',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'لبس الرجل الثوب',
        questionId: 'Pilih harakat yang benar:',
        options: ['لَبِسَ الرَّجُلُ الثَّوْبَ', 'لَبِسَ الرَّجُلَ الثَّوْبُ', 'لَبِسَ الرَّجُلُ الثَّوْبِ', 'لَبِسَ الرَّجُلِ الثَّوْبَ'],
        optionsAr: ['لَبِسَ الرَّجُلُ الثَّوْبَ', 'لَبِسَ الرَّجُلَ الثَّوْبُ', 'لَبِسَ الرَّجُلُ الثَّوْبِ', 'لَبِسَ الرَّجُلِ الثَّوْبَ'],
        correctAnswer: 'لَبِسَ الرَّجُلُ الثَّوْبَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_08',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ركب المسافر الطائرة',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَكِبَ الْمُسَافِرُ الطَّائِرَةَ', 'رَكِبَ الْمُسَافِرَ الطَّائِرَةُ', 'رَكِبَ الْمُسَافِرُ الطَّائِرَةِ', 'رَكِبَ الْمُسَافِرِ الطَّائِرَةَ'],
        optionsAr: ['رَكِبَ الْمُسَافِرُ الطَّائِرَةَ', 'رَكِبَ الْمُسَافِرَ الطَّائِرَةُ', 'رَكِبَ الْمُسَافِرُ الطَّائِرَةِ', 'رَكِبَ الْمُسَافِرِ الطَّائِرَةَ'],
        correctAnswer: 'رَكِبَ الْمُسَافِرُ الطَّائِرَةَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_09',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'زرع الفلاح الأرض',
        questionId: 'Pilih harakat yang benar:',
        options: ['زَرَعَ الْفَلَّاحُ الْأَرْضَ', 'زَرَعَ الْفَلَّاحَ الْأَرْضُ', 'زَرَعَ الْفَلَّاحُ الْأَرْضِ', 'زَرَعَ الْفَلَّاحِ الْأَرْضَ'],
        optionsAr: ['زَرَعَ الْفَلَّاحُ الْأَرْضَ', 'زَرَعَ الْفَلَّاحَ الْأَرْضُ', 'زَرَعَ الْفَلَّاحُ الْأَرْضِ', 'زَرَعَ الْفَلَّاحِ الْأَرْضَ'],
        correctAnswer: 'زَرَعَ الْفَلَّاحُ الْأَرْضَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    {
        id: 'har_12_10',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'طبخ الطباخ الطعام',
        questionId: 'Pilih harakat yang benar:',
        options: ['طَبَخَ الطَّبَّاخُ الطَّعَامَ', 'طَبَخَ الطَّبَّاخَ الطَّعَامُ', 'طَبَخَ الطَّبَّاخُ الطَّعَامِ', 'طَبَخَ الطَّبَّاخِ الطَّعَامَ'],
        optionsAr: ['طَبَخَ الطَّبَّاخُ الطَّعَامَ', 'طَبَخَ الطَّبَّاخَ الطَّعَامُ', 'طَبَخَ الطَّبَّاخُ الطَّعَامِ', 'طَبَخَ الطَّبَّاخِ الطَّعَامَ'],
        correctAnswer: 'طَبَخَ الطَّبَّاخُ الطَّعَامَ',
        explanation: 'Fa\'il Marfu, Maf\'ul Manshub',
        xpReward: 30
    },
    // --- PART 2: Mubtada' + Shibhul Jumlah ---
    {
        id: 'har_12_11',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الكتاب على المكتب',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْكِتَابُ عَلَى الْمَكْتَبِ', 'الْكِتَابَ عَلَى الْمَكْتَبُ', 'الْكِتَابُ عَلَى الْمَكْتَبُ', 'الْكِتَابِ عَلَى الْمَكْتَبِ'],
        optionsAr: ['الْكِتَابُ عَلَى الْمَكْتَبِ', 'الْكِتَابَ عَلَى الْمَكْتَبُ', 'الْكِتَابُ عَلَى الْمَكْتَبُ', 'الْكِتَابِ عَلَى الْمَكْتَبِ'],
        correctAnswer: 'الْكِتَابُ عَلَى الْمَكْتَبِ',
        explanation: 'Mubtada Marfu, Majrur dengan \'Ala\'',
        xpReward: 30
    },
    {
        id: 'har_12_12',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'القلم في الحقيبة',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْقَلَمُ فِي الْحَقِيبَةِ', 'الْقَلَمَ فِي الْحَقِيبَةُ', 'الْقَلَمُ فِي الْحَقِيبَةُ', 'الْقَلَمِ فِي الْحَقِيبَةِ'],
        optionsAr: ['الْقَلَمُ فِي الْحَقِيبَةِ', 'الْقَلَمَ فِي الْحَقِيبَةُ', 'الْقَلَمُ فِي الْحَقِيبَةُ', 'الْقَلَمِ فِي الْحَقِيبَةِ'],
        correctAnswer: 'الْقَلَمُ فِي الْحَقِيبَةِ',
        explanation: 'Mubtada Marfu, Majrur dengan \'Fi\'',
        xpReward: 30
    },
    {
        id: 'har_12_13',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'العصفور فوق الشجرة',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْعُصْفُورُ فَوْقَ الشَّجَرَةِ', 'الْعُصْفُورَ فَوْقُ الشَّجَرَةُ', 'الْعُصْفُورُ فَوْقَ الشَّجَرَةُ', 'الْعُصْفُورِ فَوْقِ الشَّجَرَةِ'],
        optionsAr: ['الْعُصْفُورُ فَوْقَ الشَّجَرَةِ', 'الْعُصْفُورَ فَوْقُ الشَّجَرَةُ', 'الْعُصْفُورُ فَوْقَ الشَّجَرَةُ', 'الْعُصْفُورِ فَوْقِ الشَّجَرَةِ'],
        correctAnswer: 'الْعُصْفُورُ فَوْقَ الشَّجَرَةِ',
        explanation: 'Mubtada Marfu, Mudhaf Ilaih Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_14',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الأستاذ أمام الفصل',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْأُسْتَاذُ أَمَامَ الْفَصْلِ', 'الْأُسْتَاذَ أَمَامُ الْفَصْلُ', 'الْأُسْتَاذُ أَمَامَ الْفَصْلُ', 'الْأُسْتَاذِ أَمَامِ الْفَصْلِ'],
        optionsAr: ['الْأُسْتَاذُ أَمَامَ الْفَصْلِ', 'الْأُسْتَاذَ أَمَامُ الْفَصْلُ', 'الْأُسْتَاذُ أَمَامَ الْفَصْلُ', 'الْأُسْتَاذِ أَمَامِ الْفَصْلِ'],
        correctAnswer: 'الْأُسْتَاذُ أَمَامَ الْفَصْلِ',
        explanation: 'Mubtada Marfu, Mudhaf Ilaih Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_15',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'السيارة وراء المسجد',
        questionId: 'Pilih harakat yang benar:',
        options: ['السَّيَّارَةُ وَرَاءَ الْمَسْجِدِ', 'السَّيَّارَةَ وَرَاءُ الْمَسْجِدُ', 'السَّيَّارَةُ وَرَاءَ الْمَسْجِدُ', 'السَّيَّارَةِ وَرَاءَ الْمَسْجِدِ'],
        optionsAr: ['السَّيَّارَةُ وَرَاءَ الْمَسْجِدِ', 'السَّيَّارَةَ وَرَاءُ الْمَسْجِدُ', 'السَّيَّارَةُ وَرَاءَ الْمَسْجِدُ', 'السَّيَّارَةِ وَرَاءَ الْمَسْجِدِ'],
        correctAnswer: 'السَّيَّارَةُ وَرَاءَ الْمَسْجِدِ',
        explanation: 'Mubtada Marfu, Zhorof makan + Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_16',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الماء في الكوب',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْمَاءُ فِي الْكُوبِ', 'الْمَاءَ فِي الْكُوبُ', 'الْمَاءُ فِي الْكُوبُ', 'الْمَاءِ فِي الْكُوبِ'],
        optionsAr: ['الْمَاءُ فِي الْكُوبِ', 'الْمَاءَ فِي الْكُوبُ', 'الْمَاءُ فِي الْكُوبُ', 'الْمَاءِ فِي الْكُوبِ'],
        correctAnswer: 'الْمَاءُ فِي الْكُوبِ',
        explanation: 'Mubtada Marfu, Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_17',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'السمك في الماء',
        questionId: 'Pilih harakat yang benar:',
        options: ['السَّمَكُ فِي الْمَاءِ', 'السَّمَكَ فِي الْمَاءُ', 'السَّمَكُ فِي الْمَاءُ', 'السَّمَكِ فِي الْمَاءِ'],
        optionsAr: ['السَّمَكُ فِي الْمَاءِ', 'السَّمَكَ فِي الْمَاءُ', 'السَّمَكُ فِي الْمَاءُ', 'السَّمَكِ فِي الْمَاءِ'],
        correctAnswer: 'السَّمَكُ فِي الْمَاءِ',
        explanation: 'Mubtada Marfu, Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_18',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الصورة على الجدار',
        questionId: 'Pilih harakat yang benar:',
        options: ['الصُّورَةُ عَلَى الْجِدَارِ', 'الصُّورَةَ عَلَى الْجِدَارُ', 'الصُّورَةُ عَلَى الْجِدَارُ', 'الصُّورَةِ عَلَى الْجِدَارِ'],
        optionsAr: ['الصُّورَةُ عَلَى الْجِدَارِ', 'الصُّورَةَ عَلَى الْجِدَارُ', 'الصُّورَةُ عَلَى الْجِدَارُ', 'الصُّورَةِ عَلَى الْجِدَارِ'],
        correctAnswer: 'الصُّورَةُ عَلَى الْجِدَارِ',
        explanation: 'Mubtada Marfu, Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_19',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'السجادة على الأرض',
        questionId: 'Pilih harakat yang benar:',
        options: ['السَّجَّادَةُ عَلَى الْأَرْضِ', 'السَّجَّادَةَ عَلَى الْأَرْضُ', 'السَّجَّادَةُ عَلَى الْأَرْضُ', 'السَّجَّادَةِ عَلَى الْأَرْضِ'],
        optionsAr: ['السَّجَّادَةُ عَلَى الْأَرْضِ', 'السَّجَّادَةَ عَلَى الْأَرْضُ', 'السَّجَّادَةُ عَلَى الْأَرْضُ', 'السَّجَّادَةِ عَلَى الْأَرْضِ'],
        correctAnswer: 'السَّجَّادَةُ عَلَى الْأَرْضِ',
        explanation: 'Mubtada Marfu, Majrur',
        xpReward: 30
    },
    {
        id: 'har_12_20',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'المصباح فوق السرير',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْمِصْبَاحُ فَوْقَ السَّرِيرِ', 'الْمِصْبَاحَ فَوْقُ السَّرِيرُ', 'الْمِصْبَاحُ فَوْقَ السَّرِيرُ', 'الْمِصْبَاحِ فَوْقِ السَّرِيرِ'],
        optionsAr: ['الْمِصْبَاحُ فَوْقَ السَّرِيرِ', 'الْمِصْبَاحَ فَوْقُ السَّرِيرُ', 'الْمِصْبَاحُ فَوْقَ السَّرِيرُ', 'الْمِصْبَاحِ فَوْقِ السَّرِيرِ'],
        correctAnswer: 'الْمِصْبَاحُ فَوْقَ السَّرِيرِ',
        explanation: 'Mubtada Marfu, Mudhaf Ilaih Majrur',
        xpReward: 30
    },
    // --- PART 3: Mubtada' + Khobar ---
    {
        id: 'har_12_21',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الحديقة واسعة',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْحَدِيقَةُ وَاسِعَةٌ', 'الْحَدِيقَةَ وَاسِعَةُ', 'الْحَدِيقَةُ وَاسِعَةُ', 'الْحَدِيقَةِ وَاسِعَةٌ'],
        optionsAr: ['الْحَدِيقَةُ وَاسِعَةٌ', 'الْحَدِيقَةَ وَاسِعَةُ', 'الْحَدِيقَةُ وَاسِعَةُ', 'الْحَدِيقَةِ وَاسِعَةٌ'],
        correctAnswer: 'الْحَدِيقَةُ وَاسِعَةٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_22',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الفصل نظيف',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْفَصْلُ نَظِيفٌ', 'الْفَصْلَ نَظِيفُ', 'الْفَصْلُ نَظِيفُ', 'الْفَصْلِ نَظِيفٌ'],
        optionsAr: ['الْفَصْلُ نَظِيفٌ', 'الْفَصْلَ نَظِيفُ', 'الْفَصْلُ نَظِيفُ', 'الْفَصْلِ نَظِيفٌ'],
        correctAnswer: 'الْفَصْلُ نَظِيفٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_23',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'المدرسة كبيرة',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْمَدْرَسَةُ كَبِيرَةٌ', 'الْمَدْرَسَةَ كَبِيرَةُ', 'الْمَدْرَسَةُ كَبِيرَةُ', 'الْمَدْرَسَةِ كَبِيرَةٌ'],
        optionsAr: ['الْمَدْرَسَةُ كَبِيرَةٌ', 'الْمَدْرَسَةَ كَبِيرَةُ', 'الْمَدْرَسَةُ كَبِيرَةُ', 'الْمَدْرَسَةِ كَبِيرَةٌ'],
        correctAnswer: 'الْمَدْرَسَةُ كَبِيرَةٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_24',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'المدرس ماهر',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْمُدَرِّسُ مَاهِرٌ', 'الْمُدَرِّسَ مَاهِرُ', 'الْمُدَرِّسُ مَاهِرُ', 'الْمُدَرِّسِ مَاهِرٌ'],
        optionsAr: ['الْمُدَرِّسُ مَاهِرٌ', 'الْمُدَرِّسَ مَاهِرُ', 'الْمُدَرِّسُ مَاهِرُ', 'الْمُدَرِّسِ مَاهِرٌ'],
        correctAnswer: 'الْمُدَرِّسُ مَاهِرٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_25',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'التلميذ مجتهد',
        questionId: 'Pilih harakat yang benar:',
        options: ['التِّلْمِيذُ مُجْتَهِدٌ', 'التِّلْمِيذَ مُجْتَهِدُ', 'التِّلْمِيذُ مُجْتَهِدُ', 'التِّلْمِيذِ مُجْتَهِدٌ'],
        optionsAr: ['التِّلْمِيذُ مُجْتَهِدٌ', 'التِّلْمِيذَ مُجْتَهِدُ', 'التِّلْمِيذُ مُجْتَهِدُ', 'التِّلْمِيذِ مُجْتَهِدٌ'],
        correctAnswer: 'التِّلْمِيذُ مُجْتَهِدٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_26',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'البيت جميل',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْبَيْتُ جَمِيلٌ', 'الْبَيْتَ جَمِيلُ', 'الْبَيْتُ جَمِيلُ', 'الْبَيْتِ جَمِيلٌ'],
        optionsAr: ['الْبَيْتُ جَمِيلٌ', 'الْبَيْتَ جَمِيلُ', 'الْبَيْتُ جَمِيلُ', 'الْبَيْتِ جَمِيلٌ'],
        correctAnswer: 'الْبَيْتُ جَمِيلٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_27',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الشارع واسع',
        questionId: 'Pilih harakat yang benar:',
        options: ['الشَّارِعُ وَاسِعٌ', 'الشَّارِعَ وَاسِعُ', 'الشَّارِعُ وَاسِعُ', 'الشَّارِعِ وَاسِعٌ'],
        optionsAr: ['الشَّارِعُ وَاسِعٌ', 'الشَّارِعَ وَاسِعُ', 'الشَّارِعُ وَاسِعُ', 'الشَّارِعِ وَاسِعٌ'],
        correctAnswer: 'الشَّارِعُ وَاسِعٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_28',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'البحر عميق',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْبَحْرُ عَمِيقٌ', 'الْبَحْرَ عَمِيقُ', 'الْبَحْرُ عَمِيقُ', 'الْبَحْرِ عَمِيقٌ'],
        optionsAr: ['الْبَحْرُ عَمِيقٌ', 'الْبَحْرَ عَمِيقُ', 'الْبَحْرُ عَمِيقُ', 'الْبَحْرِ عَمِيقٌ'],
        correctAnswer: 'الْبَحْرُ عَمِيقٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_29',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الجو حار',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْجَوُّ حَارٌّ', 'الْجَوَّ حَارُّ', 'الْجَوُّ حَارُّ', 'الْجَوِّ حَارٌّ'],
        optionsAr: ['الْجَوُّ حَارٌّ', 'الْجَوَّ حَارُّ', 'الْجَوُّ حَارُّ', 'الْجَوِّ حَارٌّ'],
        correctAnswer: 'الْجَوُّ حَارٌّ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_30',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الليل مظلم',
        questionId: 'Pilih harakat yang benar:',
        options: ['اللَّيْلُ مُظْلِمٌ', 'اللَّيْلَ مُظْلِمُ', 'اللَّيْلُ مُظْلِمُ', 'اللَّيْلِ مُظْلِمٌ'],
        optionsAr: ['اللَّيْلُ مُظْلِمٌ', 'اللَّيْلَ مُظْلِمُ', 'اللَّيْلُ مُظْلِمُ', 'اللَّيْلِ مُظْلِمٌ'],
        correctAnswer: 'اللَّيْلُ مُظْلِمٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_31',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'النهار مضيء',
        questionId: 'Pilih harakat yang benar:',
        options: ['النَّهَارُ مُضِيءٌ', 'النَّهَارَ مُضِيءُ', 'النَّهَارُ مُضِيءُ', 'النَّهَارِ مُضِيءٌ'],
        optionsAr: ['النَّهَارُ مُضِيءٌ', 'النَّهَارَ مُضِيءُ', 'النَّهَارُ مُضِيءُ', 'النَّهَارِ مُضِيءٌ'],
        correctAnswer: 'النَّهَارُ مُضِيءٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_32',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'المسلم صادق',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْمُسْلِمُ صَادِقٌ', 'الْمُسْلِمَ صَادِقُ', 'الْمُسْلِمُ صَادِقُ', 'الْمُسْلِمِ صَادِقٌ'],
        optionsAr: ['الْمُسْلِمُ صَادِقٌ', 'الْمُسْلِمَ صَادِقُ', 'الْمُسْلِمُ صَادِقُ', 'الْمُسْلِمِ صَادِقٌ'],
        correctAnswer: 'الْمُسْلِمُ صَادِقٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    {
        id: 'har_12_33',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الكافر كاذب',
        questionId: 'Pilih harakat yang benar:',
        options: ['الْكَافِرُ كَاذِبٌ', 'الْكَافِرَ كَاذِبُ', 'الْكَافِرُ كَاذِبُ', 'الْكَافِرِ كَاذِبٌ'],
        optionsAr: ['الْكَافِرُ كَاذِبٌ', 'الْكَافِرَ كَاذِبُ', 'الْكَافِرُ كَاذِبُ', 'الْكَافِرِ كَاذِبٌ'],
        correctAnswer: 'الْكَافِرُ كَاذِبٌ',
        explanation: 'Mubtada dan Khobar Marfu',
        xpReward: 30
    },
    // --- PART 4: Fi'il + Dhamir + Maf'ul (or Variasi Lain) ---
    {
        id: 'har_12_34',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'كتبت الدرس',
        questionId: 'Pilih harakat yang benar:',
        options: ['كَتَبْتُ الدَّرْسَ', 'كَتَبْتَ الدَّرْسُ', 'كَتَبْتُ الدَّرْسُ', 'كَتَبْتِ الدَّرْسِ'],
        optionsAr: ['كَتَبْتُ الدَّرْسَ', 'كَتَبْتَ الدَّرْسُ', 'كَتَبْتُ الدَّرْسُ', 'كَتَبْتِ الدَّرْسِ'],
        correctAnswer: 'كَتَبْتُ الدَّرْسَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih (Manshub)',
        xpReward: 35
    },
    {
        id: 'har_12_35',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'قرأت الكتاب',
        questionId: 'Pilih harakat yang benar:',
        options: ['قَرَأْتُ الْكِتَابَ', 'قَرَأْتَ الْكِتَابُ', 'قَرَأْتُ الْكِتَابُ', 'قَرَأْتِ الْكِتَابَ'],
        optionsAr: ['قَرَأْتُ الْكِتَابَ', 'قَرَأْتَ الْكِتَابُ', 'قَرَأْتُ الْكِتَابُ', 'قَرَأْتِ الْكِتَابَ'],
        correctAnswer: 'قَرَأْتُ الْكِتَابَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_36',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'فهمت المسألة',
        questionId: 'Pilih harakat yang benar:',
        options: ['فَهِمْتُ الْمَسْأَلَةَ', 'فَهِمْتُ الْمَسْأَلَةُ', 'فَهِمْتَ الْمَسْأَلَةُ', 'فَهِمْتِ الْمَسْأَلَةِ'],
        optionsAr: ['فَهِمْتُ الْمَسْأَلَةَ', 'فَهِمْتُ الْمَسْأَلَةُ', 'فَهِمْتَ الْمَسْأَلَةُ', 'فَهِمْتِ الْمَسْأَلَةِ'],
        correctAnswer: 'فَهِمْتُ الْمَسْأَلَةَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_37',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'سمعنا الخبر',
        questionId: 'Pilih harakat yang benar:',
        options: ['سَمِعْنَا الْخَبَرَ', 'سَمِعْنَا الْخَبَرُ', 'سَمِعْنَا الْخَبَرِ', 'سَمِعْنَا الْخَبَرْ'],
        optionsAr: ['سَمِعْنَا الْخَبَرَ', 'سَمِعْنَا الْخَبَرُ', 'سَمِعْنَا الْخَبَرِ', 'سَمِعْنَا الْخَبَرْ'],
        correctAnswer: 'سَمِعْنَا الْخَبَرَ',
        explanation: 'Fi\'il + Fa\'il (Na) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_38',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'نصرت المظلوم',
        questionId: 'Pilih harakat yang benar:',
        options: ['نَصَرْتُ الْمَظْلُومَ', 'نَصَرْتَ الْمَظْلُومُ', 'نَصَرْتُ الْمَظْلُومُ', 'نَصَرْتِ الْمَظْلُومِ'],
        optionsAr: ['نَصَرْتُ الْمَظْلُومَ', 'نَصَرْتَ الْمَظْلُومُ', 'نَصَرْتُ الْمَظْلُومُ', 'نَصَرْتِ الْمَظْلُومِ'],
        correctAnswer: 'نَصَرْتُ الْمَظْلُومَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_39',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'أكلت التفاحة',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَكَلْتُ التُّفَّاحَةَ', 'أَكَلْتَ التُّفَّاحَةُ', 'أَكَلْتُ التُّفَّاحَةُ', 'أَكَلْتِ التُّفَّاحَةَ'],
        optionsAr: ['أَكَلْتُ التُّفَّاحَةَ', 'أَكَلْتَ التُّفَّاحَةُ', 'أَكَلْتُ التُّفَّاحَةُ', 'أَكَلْتِ التُّفَّاحَةَ'],
        correctAnswer: 'أَكَلْتُ التُّفَّاحَةَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_40',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'شربنا اللبن',
        questionId: 'Pilih harakat yang benar:',
        options: ['شَرِبْنَا اللَّبَنَ', 'شَرِبْنَا اللَّبَنُ', 'شَرِبْنَا اللَّبَنِ', 'شَرِبْنَا اللَّبَنْ'],
        optionsAr: ['شَرِبْنَا اللَّبَنَ', 'شَرِبْنَا اللَّبَنُ', 'شَرِبْنَا اللَّبَنِ', 'شَرِبْنَا اللَّبَنْ'],
        correctAnswer: 'شَرِبْنَا اللَّبَنَ',
        explanation: 'Fi\'il + Fa\'il (Na) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_41',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'فتحت الباب',
        questionId: 'Pilih harakat yang benar:',
        options: ['فَتَحْتُ الْبَابَ', 'فَتَحْتَ الْبَابُ', 'فَتَحْتُ الْبَابُ', 'فَتَحْتِ الْبَابَ'],
        optionsAr: ['فَتَحْتُ الْبَابَ', 'فَتَحْتَ الْبَابُ', 'فَتَحْتُ الْبَابُ', 'فَتَحْتِ الْبَابَ'],
        correctAnswer: 'فَتَحْتُ الْبَابَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_42',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'غسلنا الملابس',
        questionId: 'Pilih harakat yang benar:',
        options: ['غَسَلْنَا الْمَلَابِسَ', 'غَسَلْنَا الْمَلَابِسُ', 'غَسَلْنَا الْمَلَابِسِ', 'غَسَلْنَا الْمَلَابِسْ'],
        optionsAr: ['غَسَلْنَا الْمَلَابِسَ', 'غَسَلْنَا الْمَلَابِسُ', 'غَسَلْنَا الْمَلَابِسِ', 'غَسَلْنَا الْمَلَابِسْ'],
        correctAnswer: 'غَسَلْنَا الْمَلَابِسَ',
        explanation: 'Fi\'il + Fa\'il (Na) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_43',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'حفظت الدرس',
        questionId: 'Pilih harakat yang benar:',
        options: ['حَفِظْتُ الدَّرْسَ', 'حَفِظْتَ الدَّرْسُ', 'حَفِظْتُ الدَّرْسُ', 'حَفِظْتِ الدَّرْسِ'],
        optionsAr: ['حَفِظْتُ الدَّرْسَ', 'حَفِظْتَ الدَّرْسُ', 'حَفِظْتُ الدَّرْسُ', 'حَفِظْتِ الدَّرْسِ'],
        correctAnswer: 'حَفِظْتُ الدَّرْسَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_44',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'طلبنا العلم',
        questionId: 'Pilih harakat yang benar:',
        options: ['طَلَبْنَا الْعِلْمَ', 'طَلَبْنَا الْعِلْمُ', 'طَلَبْنَا الْعِلْمِ', 'طَلَبْنَا الْعِلْمْ'],
        optionsAr: ['طَلَبْنَا الْعِلْمَ', 'طَلَبْنَا الْعِلْمُ', 'طَلَبْنَا الْعِلْمِ', 'طَلَبْنَا الْعِلْمْ'],
        correctAnswer: 'طَلَبْنَا الْعِلْمَ',
        explanation: 'Fi\'il + Fa\'il (Na) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_45',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'وجدت القلم',
        questionId: 'Pilih harakat yang benar:',
        options: ['وَجَدْتُ الْقَلَمَ', 'وَجَدْتَ الْقَلَمُ', 'وَجَدْتُ الْقَلَمُ', 'وَجَدْتِ الْقَلَمِ'],
        optionsAr: ['وَجَدْتُ الْقَلَمَ', 'وَجَدْتَ الْقَلَمُ', 'وَجَدْتُ الْقَلَمُ', 'وَجَدْتِ الْقَلَمِ'],
        correctAnswer: 'وَجَدْتُ الْقَلَمَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_46',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'عملت الواجب',
        questionId: 'Pilih harakat yang benar:',
        options: ['عَمِلْتُ الْوَاجِبَ', 'عَمِلْتَ الْوَاجِبُ', 'عَمِلْتُ الْوَاجِبُ', 'عَمِلْتِ الْوَاجِبِ'],
        optionsAr: ['عَمِلْتُ الْوَاجِبَ', 'عَمِلْتَ الْوَاجِبُ', 'عَمِلْتُ الْوَاجِبُ', 'عَمِلْتِ الْوَاجِبِ'],
        correctAnswer: 'عَمِلْتُ الْوَاجِبَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_47',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ساعدنا الفقير',
        questionId: 'Pilih harakat yang benar:',
        options: ['سَاعَدْنَا الْفَقِيرَ', 'سَاعَدْنَا الْفَقِيرُ', 'سَاعَدْنَا الْفَقِيرِ', 'سَاعَدْنَا الْفَقِيرْ'],
        optionsAr: ['سَاعَدْنَا الْفَقِيرَ', 'سَاعَدْنَا الْفَقِيرُ', 'سَاعَدْنَا الْفَقِيرِ', 'سَاعَدْنَا الْفَقِيرْ'],
        correctAnswer: 'سَاعَدْنَا الْفَقِيرَ',
        explanation: 'Fi\'il + Fa\'il (Na) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_48',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ركبت الحافلة',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَكِبْتُ الْحَافِلَةَ', 'رَكِبْتَ الْحَافِلَةُ', 'رَكِبْتُ الْحَافِلَةُ', 'رَكِبْتِ الْحَافِلَةِ'],
        optionsAr: ['رَكِبْتُ الْحَافِلَةَ', 'رَكِبْتَ الْحَافِلَةُ', 'رَكِبْتُ الْحَافِلَةُ', 'رَكِبْتِ الْحَافِلَةِ'],
        correctAnswer: 'رَكِبْتُ الْحَافِلَةَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_49',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'شاهدت التلفاز',
        questionId: 'Pilih harakat yang benar:',
        options: ['شَاهَدْتُ التِّلْفَازَ', 'شَاهَدْتَ التِّلْفَازُ', 'شَاهَدْتُ التِّلْفَازُ', 'شَاهَدْتِ التِّلْفَازِ'],
        optionsAr: ['شَاهَدْتُ التِّلْفَازَ', 'شَاهَدْتَ التِّلْفَازُ', 'شَاهَدْتُ التِّلْفَازُ', 'شَاهَدْتِ التِّلْفَازِ'],
        correctAnswer: 'شَاهَدْتُ التِّلْفَازَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
    {
        id: 'har_12_50',
        chapterId: 12,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'رأيت النور',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَأَيْتُ النُّورَ', 'رَأَيْتَ النُّورُ', 'رَأَيْتُ النُّورُ', 'رَأَيْتِ النُّورِ'],
        optionsAr: ['رَأَيْتُ النُّورَ', 'رَأَيْتَ النُّورُ', 'رَأَيْتُ النُّورُ', 'رَأَيْتِ النُّورِ'],
        correctAnswer: 'رَأَيْتُ النُّورَ',
        explanation: 'Fi\'il + Fa\'il (Tu) + Maf\'ul Bih',
        xpReward: 35
    },
];

// ============================================================================
// CHAPTER 13: Kalimat Kompleks (Complex Sentences) - 3 Options
// ============================================================================
export const harakatQuestionsChapter13: Question[] = [
    // --- PART 1: Idhafah (Possessive) & Na'at (Adjective) ---
    {
        id: 'har_13_01',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'كتاب الأستاذ جديد',
        questionId: 'Pilih harakat yang benar:',
        options: ['كِتَابُ الْأُسْتَاذِ جَدِيدٌ', 'كِتَابُ الْأُسْتَاذَ جَدِيدٌ', 'كِتَابَ الْأُسْتَاذِ جَدِيدٌ', 'كِتَابُ الْأُسْتَاذُ جَدِيدٌ'],
        optionsAr: ['كِتَابُ الْأُسْتَاذِ جَدِيدٌ', 'كِتَابُ الْأُسْتَاذَ جَدِيدٌ', 'كِتَابَ الْأُسْتَاذِ جَدِيدٌ', 'كِتَابُ الْأُسْتَاذُ جَدِيدٌ'],
        correctAnswer: 'كِتَابُ الْأُسْتَاذِ جَدِيدٌ',
        explanation: 'Idhafah: Mudhaf (Dhommah), Mudhaf Ilaih (Kasrah)',
        xpReward: 40
    },
    {
        id: 'har_13_02',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'باب المسجد مفتوح',
        questionId: 'Pilih harakat yang benar:',
        options: ['بَابُ الْمَسْجِدِ مَفْتُوحٌ', 'بَابُ الْمَسْجِدَ مَفْتُوحٌ', 'بَابَ الْمَسْجِدِ مَفْتُوحٌ', 'بَابُ الْمَسْجِدِ مَفْتُوحًا'],
        optionsAr: ['بَابُ الْمَسْجِدِ مَفْتُوحٌ', 'بَابُ الْمَسْجِدَ مَفْتُوحٌ', 'بَابَ الْمَسْجِدِ مَفْتُوحٌ', 'بَابُ الْمَسْجِدِ مَفْتُوحًا'],
        correctAnswer: 'بَابُ الْمَسْجِدِ مَفْتُوحٌ',
        explanation: 'Mubtada (Mudhaf) + Mudhaf Ilaih + Khobar',
        xpReward: 40
    },
    {
        id: 'har_13_03',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'حقيبة الطالب ثقيلة',
        questionId: 'Pilih harakat yang benar:',
        options: ['حَقِيبَةُ الطَّالِبِ ثَقِيلَةٌ', 'حَقِيبَةَ الطَّالِبِ ثَقِيلَةٌ', 'حَقِيبَةُ الطَّالِبُ ثَقِيلَةٌ', 'حَقِيبَةُ الطَّالِبَ ثَقِيلَةٌ'],
        optionsAr: ['حَقِيبَةُ الطَّالِبِ ثَقِيلَةٌ', 'حَقِيبَةَ الطَّالِبِ ثَقِيلَةٌ', 'حَقِيبَةُ الطَّالِبُ ثَقِيلَةٌ', 'حَقِيبَةُ الطَّالِبَ ثَقِيلَةٌ'],
        correctAnswer: 'حَقِيبَةُ الطَّالِبِ ثَقِيلَةٌ',
        explanation: 'Idhafah + Na\'at/Khobar',
        xpReward: 40
    },
    {
        id: 'har_13_04',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'قلم الحبر أزرق',
        questionId: 'Pilih harakat yang benar:',
        options: ['قَلَمُ الْحِبْرِ أَزْرَقُ', 'قَلَمُ الْحِبْرَ أَزْرَقُ', 'قَلَمَ الْحِبْرِ أَزْرَقُ', 'قَلَمُ الْحِبْرِ أَزْرَقِ'],
        optionsAr: ['قَلَمُ الْحِبْرِ أَزْرَقُ', 'قَلَمُ الْحِبْرَ أَزْرَقُ', 'قَلَمَ الْحِبْرِ أَزْرَقُ', 'قَلَمُ الْحِبْرِ أَزْرَقِ'],
        correctAnswer: 'قَلَمُ الْحِبْرِ أَزْرَقُ',
        explanation: 'Idhafah (Mudhaf Ilaih Majrur)',
        xpReward: 40
    },
    {
        id: 'har_13_05',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'سيارة المدير جميلة',
        questionId: 'Pilih harakat yang benar:',
        options: ['سَيَّارَةُ الْمُدِيرِ جَمِيلَةٌ', 'سَيَّارَةَ الْمُدِيرِ جَمِيلَةٌ', 'سَيَّارَةُ الْمُدِيرُ جَمِيلَةٌ', 'سَيَّارَةُ الْمُدِيرِ جَمِيلَةٍ'],
        optionsAr: ['سَيَّارَةُ الْمُدِيرِ جَمِيلَةٌ', 'سَيَّارَةَ الْمُدِيرِ جَمِيلَةٌ', 'سَيَّارَةُ الْمُدِيرُ جَمِيلَةٌ', 'سَيَّارَةُ الْمُدِيرِ جَمِيلَةٍ'],
        correctAnswer: 'سَيَّارَةُ الْمُدِيرِ جَمِيلَةٌ',
        explanation: 'Mubtada (Idhafah) + Khobar',
        xpReward: 40
    },
    {
        id: 'har_13_06',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'الرجل الصالح محبوب',
        questionId: 'Pilih harakat yang benar:',
        options: ['الرَّجُلُ الصَّالِحُ مَحْبُوبٌ', 'الرَّجُلَ الصَّالِحَ مَحْبُوبٌ', 'الرَّجُلُ الصَّالِحَ مَحْبُوبٌ', 'الرَّجُلِ الصَّالِحِ مَحْبُوبٌ'],
        optionsAr: ['الرَّجُلُ الصَّالِحُ مَحْبُوبٌ', 'الرَّجُلَ الصَّالِحَ مَحْبُوبٌ', 'الرَّجُلُ الصَّالِحَ مَحْبُوبٌ', 'الرَّجُلِ الصَّالِحِ مَحْبُوبٌ'],
        correctAnswer: 'الرَّجُلُ الصَّالِحُ مَحْبُوبٌ',
        explanation: 'Na\'at (Sifat) mengikuti Man\'ut (Mubtada)',
        xpReward: 40
    },
    {
        id: 'har_13_07',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'قرأت كتابا مفيدا',
        questionId: 'Pilih harakat yang benar:',
        options: ['قَرَأْتُ كِتَابًا مُفِيدًا', 'قَرَأْتُ كِتَابًا مُفِيدٌ', 'قَرَأْتُ كِتَابٍ مُفِيدٍ', 'قَرَأْتُ كِتَابُ مُفِيدُ'],
        optionsAr: ['قَرَأْتُ كِتَابًا مُفِيدًا', 'قَرَأْتُ كِتَابًا مُفِيدٌ', 'قَرَأْتُ كِتَابٍ مُفِيدٍ', 'قَرَأْتُ كِتَابُ مُفِيدُ'],
        correctAnswer: 'قَرَأْتُ كِتَابًا مُفِيدًا',
        explanation: 'Na\'at Manshub mengikuti Maf\'ul Bih',
        xpReward: 40
    },
    {
        id: 'har_13_08',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'هذا بيت كبير',
        questionId: 'Pilih harakat yang benar:',
        options: ['هَذَا بَيْتٌ كَبِيرٌ', 'هَذَا بَيْتًا كَبِيرًا', 'هَذَا بَيْتٍ كَبِيرٍ', 'هَذَا بَيْتٌ كَبِيرًا'],
        optionsAr: ['هَذَا بَيْتٌ كَبِيرٌ', 'هَذَا بَيْتًا كَبِيرًا', 'هَذَا بَيْتٍ كَبِيرٍ', 'هَذَا بَيْتٌ كَبِيرًا'],
        correctAnswer: 'هَذَا بَيْتٌ كَبِيرٌ',
        explanation: 'Na\'at Marfu mengikuti Khobar',
        xpReward: 40
    },
    {
        id: 'har_13_09',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'نظرت إلى السماء الصافية',
        questionId: 'Pilih harakat yang benar:',
        options: ['نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةِ', 'نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةَ', 'نَظَرْتُ إِلَى السَّمَاءَ الصَّافِيَةِ', 'نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةُ'],
        optionsAr: ['نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةِ', 'نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةَ', 'نَظَرْتُ إِلَى السَّمَاءَ الصَّافِيَةِ', 'نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةُ'],
        correctAnswer: 'نَظَرْتُ إِلَى السَّمَاءِ الصَّافِيَةِ',
        explanation: 'Na\'at Majrur mengikuti Isim Majrur',
        xpReward: 40
    },
    {
        id: 'har_13_10',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ركبت سيارة سريعة',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَكِبْتُ سَيَّارَةً سَرِيعَةً', 'رَكِبْتُ سَيَّارَةً سَرِيعَةٌ', 'رَكِبْتُ سَيَّارَةٍ سَرِيعَةٍ', 'رَكِبْتُ سَيَّارَةُ سَرِيعَةُ'],
        optionsAr: ['رَكِبْتُ سَيَّارَةً سَرِيعَةً', 'رَكِبْتُ سَيَّارَةً سَرِيعَةٌ', 'رَكِبْتُ سَيَّارَةٍ سَرِيعَةٍ', 'رَكِبْتُ سَيَّارَةُ سَرِيعَةُ'],
        correctAnswer: 'رَكِبْتُ سَيَّارَةً سَرِيعَةً',
        explanation: 'Na\'at Manshub mengikuti Maf\'ul Bih',
        xpReward: 40
    },
    // --- PART 2: Huruf (Inna & Kana Families) ---
    {
        id: 'har_13_11',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'إن الله غفور',
        questionId: 'Pilih harakat yang benar:',
        options: ['إِنَّ اللهَ غَفُورٌ', 'إِنَّ اللهُ غَفُورٌ', 'إِنَّ اللهَ غَفُورًا', 'إِنَّ اللهِ غَفُورٌ'],
        optionsAr: ['إِنَّ اللهَ غَفُورٌ', 'إِنَّ اللهُ غَفُورٌ', 'إِنَّ اللهَ غَفُورًا', 'إِنَّ اللهِ غَفُورٌ'],
        correctAnswer: 'إِنَّ اللهَ غَفُورٌ',
        explanation: 'Inna: Isim Manshub, Khobar Marfu',
        xpReward: 45
    },
    {
        id: 'har_13_12',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'كان الجو باردا',
        questionId: 'Pilih harakat yang benar:',
        options: ['كَانَ الْجَوُّ بَارِدًا', 'كَانَ الْجَوَّ بَارِدًا', 'كَانَ الْجَوُّ بَارِدٌ', 'كَانَ الْجَوُّ بَارِدٍ'],
        optionsAr: ['كَانَ الْجَوُّ بَارِدًا', 'كَانَ الْجَوَّ بَارِدًا', 'كَانَ الْجَوُّ بَارِدٌ', 'كَانَ الْجَوُّ بَارِدٍ'],
        correctAnswer: 'كَانَ الْجَوُّ بَارِدًا',
        explanation: 'Kana: Isim Marfu, Khobar Manshub',
        xpReward: 45
    },
    {
        id: 'har_13_13',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'لعل النصر قريب',
        questionId: 'Pilih harakat yang benar:',
        options: ['لَعَلَّ النَّصْرَ قَرِيبٌ', 'لَعَلَّ النَّصْرُ قَرِيبٌ', 'لَعَلَّ النَّصْرَ قَرِيبًا', 'لَعَلَّ النَّصْرِ قَرِيبٌ'],
        optionsAr: ['لَعَلَّ النَّصْرَ قَرِيبٌ', 'لَعَلَّ النَّصْرُ قَرِيبٌ', 'لَعَلَّ النَّصْرَ قَرِيبًا', 'لَعَلَّ النَّصْرِ قَرِيبٌ'],
        correctAnswer: 'لَعَلَّ النَّصْرَ قَرِيبٌ',
        explanation: 'La\'alla (Saudaranya Inna)',
        xpReward: 45
    },
    {
        id: 'har_13_14',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'أصبح المريض صحيحا',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَصْبَحَ الْمَرِيضُ صَحِيحًا', 'أَصْبَحَ الْمَرِيضَ صَحِيحًا', 'أَصْبَحَ الْمَرِيضُ صَحِيحٌ', 'أَصْبَحَ الْمَرِيضَ صَحِيحٌ'],
        optionsAr: ['أَصْبَحَ الْمَرِيضُ صَحِيحًا', 'أَصْبَحَ الْمَرِيضَ صَحِيحًا', 'أَصْبَحَ الْمَرِيضُ صَحِيحٌ', 'أَصْبَحَ الْمَرِيضَ صَحِيحٌ'],
        correctAnswer: 'أَصْبَحَ الْمَرِيضُ صَحِيحًا',
        explanation: 'Ashbaha (Saudaranya Kana)',
        xpReward: 45
    },
    {
        id: 'har_13_15',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ليت الشباب عائد',
        questionId: 'Pilih harakat yang benar:',
        options: ['لَيْتَ الشَّبَابَ عَائِدٌ', 'لَيْتَ الشَّبَابُ عَائِدٌ', 'لَيْتَ الشَّبَابَ عَائِدًا', 'لَيْتَ الشَّبَابِ عَائِدٌ'],
        optionsAr: ['لَيْتَ الشَّبَابَ عَائِدٌ', 'لَيْتَ الشَّبَابُ عَائِدٌ', 'لَيْتَ الشَّبَابَ عَائِدًا', 'لَيْتَ الشَّبَابِ عَائِدٌ'],
        correctAnswer: 'لَيْتَ الشَّبَابَ عَائِدٌ',
        explanation: 'Laita (Saudaranya Inna)',
        xpReward: 45
    },
    {
        id: 'har_13_16',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'ليس النجاح سهلا',
        questionId: 'Pilih harakat yang benar:',
        options: ['لَيْسَ النَّجَاحُ سَهْلًا', 'لَيْسَ النَّجَاحَ سَهْلًا', 'لَيْسَ النَّجَاحُ سَهْلٌ', 'لَيْسَ النَّجَاحَ سَهْلٌ'],
        optionsAr: ['لَيْسَ النَّجَاحُ سَهْلًا', 'لَيْسَ النَّجَاحَ سَهْلًا', 'لَيْسَ النَّجَاحُ سَهْلٌ', 'لَيْسَ النَّجَاحَ سَهْلٌ'],
        correctAnswer: 'لَيْسَ النَّجَاحُ سَهْلًا',
        explanation: 'Laisa (Saudaranya Kana)',
        xpReward: 45
    },
    {
        id: 'har_13_17',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'أن العلم نور',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَنَّ الْعِلْمَ نُورٌ', 'أَنَّ الْعِلْمُ نُورٌ', 'أَنَّ الْعِلْمَ نُورًا', 'أَنَّ الْعِلْمِ نُورٌ'],
        optionsAr: ['أَنَّ الْعِلْمَ نُورٌ', 'أَنَّ الْعِلْمُ نُورٌ', 'أَنَّ الْعِلْمَ نُورًا', 'أَنَّ الْعِلْمِ نُورٌ'],
        correctAnswer: 'أَنَّ الْعِلْمَ نُورٌ',
        explanation: 'Anna (Saudaranya Inna)',
        xpReward: 45
    },
    {
        id: 'har_13_18',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'كان المسلمون متحدين',
        questionId: 'Pilih harakat yang benar:',
        options: ['كَانَ الْمُسْلِمُونَ مُتَّحِدِينَ', 'كَانَ الْمُسْلِمُونَ مُتَّحِدُونَ', 'كَانَ الْمُسْلِمِينَ مُتَّحِدِينَ', 'كَانَ الْمُسْلِمِينَ مُتَّحِدُونَ'],
        optionsAr: ['كَانَ الْمُسْلِمُونَ مُتَّحِدِينَ', 'كَانَ الْمُسْلِمُونَ مُتَّحِدُونَ', 'كَانَ الْمُسْلِمِينَ مُتَّحِدِينَ', 'كَانَ الْمُسْلِمِينَ مُتَّحِدُونَ'],
        correctAnswer: 'كَانَ الْمُسْلِمُونَ مُتَّحِدِينَ',
        explanation: 'Kana: Isim Marfu (Waw), Khobar Manshub (Ya)',
        xpReward: 50
    },
    {
        id: 'har_13_19',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'إن المؤمنين إخوة',
        questionId: 'Pilih harakat yang benar:',
        options: ['إِنَّ الْمُؤْمِنِينَ إِخْوَةٌ', 'إِنَّ الْمُؤْمِنُونَ إِخْوَةٌ', 'إِنَّ الْمُؤْمِنِينَ إِخْوَةً', 'إِنَّ الْمُؤْمِنُونَ إِخْوَةً'],
        optionsAr: ['إِنَّ الْمُؤْمِنِينَ إِخْوَةٌ', 'إِنَّ الْمُؤْمِنُونَ إِخْوَةٌ', 'إِنَّ الْمُؤْمِنِينَ إِخْوَةً', 'إِنَّ الْمُؤْمِنُونَ إِخْوَةً'],
        correctAnswer: 'إِنَّ الْمُؤْمِنِينَ إِخْوَةٌ',
        explanation: 'Inna: Isim Manshub (Ya), Khobar Marfu',
        xpReward: 50
    },
    {
        id: 'har_13_20',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'صار الماء ثلجا',
        questionId: 'Pilih harakat yang benar:',
        options: ['صَارَ الْمَاءُ ثَلْجًا', 'صَارَ الْمَاءَ ثَلْجًا', 'صَارَ الْمَاءُ ثَلْجٌ', 'صَارَ الْمَاءَ ثَلْجٌ'],
        optionsAr: ['صَارَ الْمَاءُ ثَلْجًا', 'صَارَ الْمَاءَ ثَلْجًا', 'صَارَ الْمَاءُ ثَلْجٌ', 'صَارَ الْمَاءَ ثَلْجٌ'],
        correctAnswer: 'صَارَ الْمَاءُ ثَلْجًا',
        explanation: 'Shara (Saudaranya Kana)',
        xpReward: 45
    },
    // --- PART 3: Athaf (Conjunctions) ---
    {
        id: 'har_13_21',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'جاء زيد وعمرو',
        questionId: 'Pilih harakat yang benar:',
        options: ['جَاءَ زَيْدٌ وَعَمْرٌو', 'جَاءَ زَيْدٌ وَعَمْرًا', 'جَاءَ زَيْدٌ وَعَمْرٍو', 'جَاءَ زَيْدَ وَعَمْرٌو'],
        optionsAr: ['جَاءَ زَيْدٌ وَعَمْرٌو', 'جَاءَ زَيْدٌ وَعَمْرًا', 'جَاءَ زَيْدٌ وَعَمْرٍو', 'جَاءَ زَيْدَ وَعَمْرٌو'],
        correctAnswer: 'جَاءَ زَيْدٌ وَعَمْرٌو',
        explanation: 'Ma\'thuf (Amr) mengikuti Ma\'thuf \'Alaih (Zaid/Fa\'il)',
        xpReward: 40
    },
    {
        id: 'har_13_22',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'رأيت زيدا وعمرا',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَأَيْتُ زَيْدًا وَعَمْرًا', 'رَأَيْتُ زَيْدًا وَعَمْرٌو', 'رَأَيْتُ زَيْدًا وَعَمْرٍو', 'رَأَيْتُ زَيْدٌ وَعَمْرًا'],
        optionsAr: ['رَأَيْتُ زَيْدًا وَعَمْرًا', 'رَأَيْتُ زَيْدًا وَعَمْرٌو', 'رَأَيْتُ زَيْدًا وَعَمْرٍو', 'رَأَيْتُ زَيْدٌ وَعَمْرًا'],
        correctAnswer: 'رَأَيْتُ زَيْدًا وَعَمْرًا',
        explanation: 'Ma\'thuf Manshub mengikuti Ma\'thuf \'Alaih',
        xpReward: 40
    },
    {
        id: 'har_13_23',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'مررت بزيد وعمرو',
        questionId: 'Pilih harakat yang benar:',
        options: ['مَرَرْتُ بِزَيْدٍ وَعَمْرٍو', 'مَرَرْتُ بِزَيْدٍ وَعَمْرًا', 'مَرَرْتُ بِزَيْدٍ وَعَمْرٌو', 'مَرَرْتُ بِزَيْدً وَعَمْرٍو'],
        optionsAr: ['مَرَرْتُ بِزَيْدٍ وَعَمْرٍو', 'مَرَرْتُ بِزَيْدٍ وَعَمْرًا', 'مَرَرْتُ بِزَيْدٍ وَعَمْرٌو', 'مَرَرْتُ بِزَيْدً وَعَمْرٍو'],
        correctAnswer: 'مَرَرْتُ بِزَيْدٍ وَعَمْرٍو',
        explanation: 'Ma\'thuf Majrur mengikuti Ma\'thuf \'Alaih',
        xpReward: 40
    },
    {
        id: 'har_13_24',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'أكلت الخبز واللحم',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَكَلْتُ الْخُبْزَ وَاللَّحْمَ', 'أَكَلْتُ الْخُبْزَ وَاللَّحْمُ', 'أَكَلْتُ الْخُبْزَ وَاللَّحْمِ', 'أَكَلْتُ الْخُبْزُ وَاللَّحْمَ'],
        optionsAr: ['أَكَلْتُ الْخُبْزَ وَاللَّحْمَ', 'أَكَلْتُ الْخُبْزَ وَاللَّحْمُ', 'أَكَلْتُ الْخُبْزَ وَاللَّحْمِ', 'أَكَلْتُ الْخُبْزُ وَاللَّحْمَ'],
        correctAnswer: 'أَكَلْتُ الْخُبْزَ وَاللَّحْمَ',
        explanation: 'Ma\'thuf Manshub mengikuti Maf\'ul Bih',
        xpReward: 40
    },
    {
        id: 'har_13_25',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'دخل المدير والمدرس',
        questionId: 'Pilih harakat yang benar:',
        options: ['دَخَلَ الْمُدِيرُ وَالْمُدَرِّسُ', 'دَخَلَ الْمُدِيرُ وَالْمُدَرِّسَ', 'دَخَلَ الْمُدِيرَ وَالْمُدَرِّسُ', 'دَخَلَ الْمُدِيرُ وَالْمُدَرِّسِ'],
        optionsAr: ['دَخَلَ الْمُدِيرُ وَالْمُدَرِّسُ', 'دَخَلَ الْمُدِيرُ وَالْمُدَرِّسَ', 'دَخَلَ الْمُدِيرَ وَالْمُدَرِّسُ', 'دَخَلَ الْمُدِيرُ وَالْمُدَرِّسِ'],
        correctAnswer: 'دَخَلَ الْمُدِيرُ وَالْمُدَرِّسُ',
        explanation: 'Ma\'thuf Marfu mengikuti Fa\'il',
        xpReward: 40
    },
    {
        id: 'har_13_26',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'قرأت الكتاب ثم الصحيفة',
        questionId: 'Pilih harakat yang benar:',
        options: ['قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةَ', 'قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةُ', 'قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةِ', 'قَرَأْتُ الْكِتَابُ ثُمَّ الصَّحِيفَةَ'],
        optionsAr: ['قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةَ', 'قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةُ', 'قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةِ', 'قَرَأْتُ الْكِتَابُ ثُمَّ الصَّحِيفَةَ'],
        correctAnswer: 'قَرَأْتُ الْكِتَابَ ثُمَّ الصَّحِيفَةَ',
        explanation: 'Athaf dengan \'Summa\' (Kemudian)',
        xpReward: 40
    },
    {
        id: 'har_13_27',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'جاء محمد فعلي',
        questionId: 'Pilih harakat yang benar:',
        options: ['جَاءَ مُحَمَّدٌ فَعَلِيٌّ', 'جَاءَ مُحَمَّدٌ فَعَلِيًّا', 'جَاءَ مُحَمَّدٌ فَعَلِيٍّ', 'جَاءَ مُحَمَّدَ فَعَلِيٌّ'],
        optionsAr: ['جَاءَ مُحَمَّدٌ فَعَلِيٌّ', 'جَاءَ مُحَمَّدٌ فَعَلِيًّا', 'جَاءَ مُحَمَّدٌ فَعَلِيٍّ', 'جَاءَ مُحَمَّدَ فَعَلِيٌّ'],
        correctAnswer: 'جَاءَ مُحَمَّدٌ فَعَلِيٌّ',
        explanation: 'Athaf dengan \'Fa\' (Lalu/Maka)',
        xpReward: 40
    },
    {
        id: 'har_13_28',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'medium',
        questionAr: 'لا تأكل السمك وتشرب اللبن',
        questionId: 'Pilih harakat yang benar:',
        options: ['لَا تَأْكُلِ السَّمَكَ وَتَشْرَبَ اللَّبَنَ', 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبُ اللَّبَنَ', 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبِ اللَّبَنَ', 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبْ اللَّبَنَ'],
        optionsAr: ['لَا تَأْكُلِ السَّمَكَ وَتَشْرَبَ اللَّبَنَ', 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبُ اللَّبَنَ', 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبِ اللَّبَنَ', 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبْ اللَّبَنَ'],
        correctAnswer: 'لَا تَأْكُلِ السَّمَكَ وَتَشْرَبَ اللَّبَنَ',
        explanation: 'Wawu Ma\'iyah (Dan/Bersamaan)',
        xpReward: 50
    },
    {
        id: 'har_13_29',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ما جاء زيد لكن عمرو',
        questionId: 'Pilih harakat yang benar:',
        options: ['مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٌو', 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرًا', 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٍو', 'مَا جَاءَ زَيْدَ لَكِنْ عَمْرٌو'],
        optionsAr: ['مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٌو', 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرًا', 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٍو', 'مَا جَاءَ زَيْدَ لَكِنْ عَمْرٌو'],
        correctAnswer: 'مَا جَاءَ زَيْدٌ لَكِنْ عَمْرٌو',
        explanation: 'Athaf dengan \'Lakin\' (Tetapi)',
        xpReward: 50
    },
    {
        id: 'har_13_30',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أزيد عندك أم عمرو',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَزَيْدٌ عِنْدَكَ أَمْ عَمْرٌو', 'أَزَيْدٌ عِنْدَكَ أَمْ عَمْرًا', 'أَزَيْدٌ عِنْدَكَ أَمْ عَمْرٍو', 'أَزَيْدَ عِنْدَكَ أَمْ عَمْرٌو'],
        optionsAr: ['أَزَيْدٌ عِنْدَكَ أَمْ عَمْرٌو', 'أَزَيْدٌ عِنْدَكَ أَمْ عَمْرًا', 'أَزَيْدٌ عِنْدَكَ أَمْ عَمْرٍو', 'أَزَيْدَ عِنْدَكَ أَمْ عَمْرٌو'],
        correctAnswer: 'أَزَيْدٌ عِنْدَكَ أَمْ عَمْرٌو',
        explanation: 'Athaf dengan \'Am\' (Atau)',
        xpReward: 50
    },
    // --- PART 4: Tabi' (Badal, Taukid) & Others ---
    {
        id: 'har_13_31',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'جاء الأستاذ زيد',
        questionId: 'Pilih harakat yang benar:',
        options: ['جَاءَ الْأُسْتَاذُ زَيْدٌ', 'جَاءَ الْأُسْتَاذُ زَيْدًا', 'جَاءَ الْأُسْتَاذُ زَيْدٍ', 'جَاءَ الْأُسْتَاذَ زَيْدٌ'],
        optionsAr: ['جَاءَ الْأُسْتَاذُ زَيْدٌ', 'جَاءَ الْأُسْتَاذُ زَيْدًا', 'جَاءَ الْأُسْتَاذُ زَيْدٍ', 'جَاءَ الْأُسْتَاذَ زَيْدٌ'],
        correctAnswer: 'جَاءَ الْأُسْتَاذُ زَيْدٌ',
        explanation: 'Badal (Zaid) Marfu mengikuti Mubdal Minhu (Al-Ustadz)',
        xpReward: 50
    },
    {
        id: 'har_13_32',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'رأيت الأستاذ زيدا',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَأَيْتُ الْأُسْتَاذَ زَيْدًا', 'رَأَيْتُ الْأُسْتَاذَ زَيْدٌ', 'رَأَيْتُ الْأُسْتَاذَ زَيْدٍ', 'رَأَيْتُ الْأُسْتَاذُ زَيْدًا'],
        optionsAr: ['رَأَيْتُ الْأُسْتَاذَ زَيْدًا', 'رَأَيْتُ الْأُسْتَاذَ زَيْدٌ', 'رَأَيْتُ الْأُسْتَاذَ زَيْدٍ', 'رَأَيْتُ الْأُسْتَاذُ زَيْدًا'],
        correctAnswer: 'رَأَيْتُ الْأُسْتَاذَ زَيْدًا',
        explanation: 'Badal Manshub mengikuti Mubdal Minhu',
        xpReward: 50
    },
    {
        id: 'har_13_33',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'مررت بالأستاذ زيد',
        questionId: 'Pilih harakat yang benar:',
        options: ['مَرَرْتُ بِالْأُسْتَاذِ زَيْدٍ', 'مَرَرْتُ بِالْأُسْتَاذِ زَيْدًا', 'مَرَرْتُ بِالْأُسْتَاذِ زَيْدٌ', 'مَرَرْتُ بِالْأُسْتَاذَ زَيْدٍ'],
        optionsAr: ['مَرَرْتُ بِالْأُسْتَاذِ زَيْدٍ', 'مَرَرْتُ بِالْأُسْتَاذِ زَيْدًا', 'مَرَرْتُ بِالْأُسْتَاذِ زَيْدٌ', 'مَرَرْتُ بِالْأُسْتَاذَ زَيْدٍ'],
        correctAnswer: 'مَرَرْتُ بِالْأُسْتَاذِ زَيْدٍ',
        explanation: 'Badal Majrur mengikuti Mubdal Minhu',
        xpReward: 50
    },
    {
        id: 'har_13_34',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أكلت الرغيف نصفه',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَكَلْتُ الرَّغِيفَ نِصْفَهُ', 'أَكَلْتُ الرَّغِيفَ نِصْفُهُ', 'أَكَلْتُ الرَّغِيفَ نِصْفِهِ', 'أَكَلْتُ الرَّغِيفَ نِصْفَُ'],
        optionsAr: ['أَكَلْتُ الرَّغِيفَ نِصْفَهُ', 'أَكَلْتُ الرَّغِيفَ نِصْفُهُ', 'أَكَلْتُ الرَّغِيفَ نِصْفِهِ', 'أَكَلْتُ الرَّغِيفَ نِصْفَُ'],
        correctAnswer: 'أَكَلْتُ الرَّغِيفَ نِصْفَهُ',
        explanation: 'Badal Ba\'dh min Kull (Sebagian dari keseluruhan)',
        xpReward: 50
    },
    {
        id: 'har_13_35',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'نفعني زيد علمه',
        questionId: 'Pilih harakat yang benar:',
        options: ['نَفَعَنِي زَيْدٌ عِلْمُهُ', 'نَفَعَنِي زَيْدٌ عِلْمَهُ', 'نَفَعَنِي زَيْدٌ عِلْمِهِ', 'نَفَعَنِي زَيْدَ عِلْمُهُ'],
        optionsAr: ['نَفَعَنِي زَيْدٌ عِلْمُهُ', 'نَفَعَنِي زَيْدٌ عِلْمَهُ', 'نَفَعَنِي زَيْدٌ عِلْمِهِ', 'نَفَعَنِي زَيْدَ عِلْمُهُ'],
        correctAnswer: 'نَفَعَنِي زَيْدٌ عِلْمُهُ',
        explanation: 'Badal Isytimal (Kandungan)',
        xpReward: 50
    },
    {
        id: 'har_13_36',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'جاء القوم كلهم',
        questionId: 'Pilih harakat yang benar:',
        options: ['جَاءَ الْقَوْمُ كُلُّهُمْ', 'جَاءَ الْقَوْمُ كُلَّهُمْ', 'جَاءَ الْقَوْمُ كُلِّهُمْ', 'جَاءَ الْقَوْمَ كُلُّهُمْ'],
        optionsAr: ['جَاءَ الْقَوْمُ كُلُّهُمْ', 'جَاءَ الْقَوْمُ كُلَّهُمْ', 'جَاءَ الْقَوْمُ كُلِّهُمْ', 'جَاءَ الْقَوْمَ كُلُّهُمْ'],
        correctAnswer: 'جَاءَ الْقَوْمُ كُلُّهُمْ',
        explanation: 'Taukid Ma\'nawi (Penguat) Marfu',
        xpReward: 50
    },
    {
        id: 'har_13_37',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'رأيت القوم كلهم',
        questionId: 'Pilih harakat yang benar:',
        options: ['رَأَيْتُ الْقَوْمَ كُلَّهُمْ', 'رَأَيْتُ الْقَوْمَ كُلُّهُمْ', 'رَأَيْتُ الْقَوْمَ كُلِّهُمْ', 'رَأَيْتُ الْقَوْمُ كُلَّهُمْ'],
        optionsAr: ['رَأَيْتُ الْقَوْمَ كُلَّهُمْ', 'رَأَيْتُ الْقَوْمَ كُلُّهُمْ', 'رَأَيْتُ الْقَوْمَ كُلِّهُمْ', 'رَأَيْتُ الْقَوْمُ كُلَّهُمْ'],
        correctAnswer: 'رَأَيْتُ الْقَوْمَ كُلَّهُمْ',
        explanation: 'Taukid Ma\'nawi Manshub',
        xpReward: 50
    },
    {
        id: 'har_13_38',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'مررت بالقوم كلهم',
        questionId: 'Pilih harakat yang benar:',
        options: ['مَرَرْتُ بِالْقَوْمِ كُلِّهُمْ', 'مَرَرْتُ بِالْقَوْمِ كُلَّهُمْ', 'مَرَرْتُ بِالْقَوْمِ كُلُّهُمْ', 'مَرَرْتُ بِالْقَوْمُ كُلِّهُمْ'],
        optionsAr: ['مَرَرْتُ بِالْقَوْمِ كُلِّهُمْ', 'مَرَرْتُ بِالْقَوْمِ كُلَّهُمْ', 'مَرَرْتُ بِالْقَوْمِ كُلُّهُمْ', 'مَرَرْتُ بِالْقَوْمُ كُلِّهُمْ'],
        correctAnswer: 'مَرَرْتُ بِالْقَوْمِ كُلِّهُمْ',
        explanation: 'Taukid Ma\'nawi Majrur',
        xpReward: 50
    },
    {
        id: 'har_13_39',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'يا زيد',
        questionId: 'Pilih harakat yang benar:',
        options: ['يَا زَيْدُ', 'يَا زَيْدٍ', 'يَا زَيْدًا', 'يَا زَيْدٌ'],
        optionsAr: ['يَا زَيْدُ', 'يَا زَيْدٍ', 'يَا زَيْدًا', 'يَا زَيْدٌ'],
        correctAnswer: 'يَا زَيْدُ',
        explanation: 'Munada Mufrod Alam (Mabni Dhommah)',
        xpReward: 40
    },
    {
        id: 'har_13_40',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'يا عبد الله',
        questionId: 'Pilih harakat yang benar:',
        options: ['يَا عَبْدَ اللهِ', 'يَا عَبْدُ اللهِ', 'يَا عَبْدِ اللهِ', 'يَا عَبْدًا اللهِ'],
        optionsAr: ['يَا عَبْدَ اللهِ', 'يَا عَبْدُ اللهِ', 'يَا عَبْدِ اللهِ', 'يَا عَبْدًا اللهِ'],
        correctAnswer: 'يَا عَبْدَ اللهِ',
        explanation: 'Munada Mudhaf (Manshub)',
        xpReward: 40
    },
    {
        id: 'har_13_41',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ضربت ضربا',
        questionId: 'Pilih harakat yang benar:',
        options: ['ضَرَبْتُ ضَرْبًا', 'ضَرَبْتُ ضَرْبٌ', 'ضَرَبْتُ ضَرْبٍ', 'ضَرَبْتُ ضَرْبُ'],
        optionsAr: ['ضَرَبْتُ ضَرْبًا', 'ضَرَبْتُ ضَرْبٌ', 'ضَرَبْتُ ضَرْبٍ', 'ضَرَبْتُ ضَرْبُ'],
        correctAnswer: 'ضَرَبْتُ ضَرْبًا',
        explanation: 'Maf\'ul Mutlaq (Manshub)',
        xpReward: 45
    },
    {
        id: 'har_13_42',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'جلست جلوسا',
        questionId: 'Pilih harakat yang benar:',
        options: ['جَلَسْتُ جُلُوسًا', 'جَلَسْتُ جُلُوسٌ', 'جَلَسْتُ جُلُوسٍ', 'جَلَسْتُ جُلُوسُ'],
        optionsAr: ['جَلَسْتُ جُلُوسًا', 'جَلَسْتُ جُلُوسٌ', 'جَلَسْتُ جُلُوسٍ', 'جَلَسْتُ جُلُوسُ'],
        correctAnswer: 'جَلَسْتُ جُلُوسًا',
        explanation: 'Maf\'ul Mutlaq (Manshub)',
        xpReward: 45
    },
    {
        id: 'har_13_43',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'قمت إكراما للأستاذ',
        questionId: 'Pilih harakat yang benar:',
        options: ['قُمْتُ إِكْرَامًا لِلْأُسْتَاذِ', 'قُمْتُ إِكْرَامٌ لِلْأُسْتَاذِ', 'قُمْتُ إِكْرَامٍ لِلْأُسْتَاذِ', 'قُمْتُ إِكْرَامُ لِلْأُسْتَاذِ'],
        optionsAr: ['قُمْتُ إِكْرَامًا لِلْأُسْتَاذِ', 'قُمْتُ إِكْرَامٌ لِلْأُسْتَاذِ', 'قُمْتُ إِكْرَامٍ لِلْأُسْتَاذِ', 'قُمْتُ إِكْرَامُ لِلْأُسْتَاذِ'],
        correctAnswer: 'قُمْتُ إِكْرَامًا لِلْأُسْتَاذِ',
        explanation: 'Maf\'ul Li Ajlih (Tujuan/Alasan) Manshub',
        xpReward: 50
    },
    {
        id: 'har_13_44',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'سرت والنيل',
        questionId: 'Pilih harakat yang benar:',
        options: ['سِرْتُ وَالنِّيلَ', 'سِرْتُ وَالنِّيلُ', 'سِرْتُ وَالنِّيلِ', 'سِرْتُ وَالنِّيلْ'],
        optionsAr: ['سِرْتُ وَالنِّيلَ', 'سِرْتُ وَالنِّيلُ', 'سِرْتُ وَالنِّيلِ', 'سِرْتُ وَالنِّيلْ'],
        correctAnswer: 'سِرْتُ وَالنِّيلَ',
        explanation: 'Maf\'ul Ma\'ah (Wawu Mai\'yah/Bersamaan) Manshub',
        xpReward: 50
    },
    {
        id: 'har_13_45',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لا رجل في الدار',
        questionId: 'Pilih harakat yang benar:',
        options: ['لَا رَجُلَ فِي الدَّارِ', 'لَا رَجُلُ فِي الدَّارِ', 'لَا رَجُلٍ فِي الدَّارِ', 'لَا رَجُلٌ فِي الدَّارِ'],
        optionsAr: ['لَا رَجُلَ فِي الدَّارِ', 'لَا رَجُلُ فِي الدَّارِ', 'لَا رَجُلٍ فِي الدَّارِ', 'لَا رَجُلٌ فِي الدَّارِ'],
        correctAnswer: 'لَا رَجُلَ فِي الدَّارِ',
        explanation: 'La Nafiyah Lil Jinsi (Mabni Fathah)',
        xpReward: 50
    },
    {
        id: 'har_13_46',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أيها الطالب',
        questionId: 'Pilih harakat yang benar:',
        options: ['أَيُّهَا الطَّالِبُ', 'أَيُّهَا الطَّالِبَ', 'أَيُّهَا الطَّالِبِ', 'أَيُّهَا الطَّالِبْ'],
        optionsAr: ['أَيُّهَا الطَّالِبُ', 'أَيُّهَا الطَّالِبَ', 'أَيُّهَا الطَّالِبِ', 'أَيُّهَا الطَّالِبْ'],
        correctAnswer: 'أَيُّهَا الطَّالِبُ',
        explanation: 'Munada dengan Ayyuha (Marfu)',
        xpReward: 45
    },
    {
        id: 'har_13_47',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'يا طالب العلم',
        questionId: 'Pilih harakat yang benar:',
        options: ['يَا طَالِبَ الْعِلْمِ', 'يَا طَالِبُ الْعِلْمِ', 'يَا طَالِبِ الْعِلْمِ', 'يَا طَالِبٌ الْعِلْمِ'],
        optionsAr: ['يَا طَالِبَ الْعِلْمِ', 'يَا طَالِبُ الْعِلْمِ', 'يَا طَالِبِ الْعِلْمِ', 'يَا طَالِبٌ الْعِلْمِ'],
        correctAnswer: 'يَا طَالِبَ الْعِلْمِ',
        explanation: 'Munada Mudhaf (Manshub)',
        xpReward: 40
    },
    {
        id: 'har_13_48',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'إياك والكذب',
        questionId: 'Pilih harakat yang benar:',
        options: ['إِيَّاكَ وَالْكَذِبَ', 'إِيَّاكَ وَالْكَذِبُ', 'إِيَّاكَ وَالْكَذِبِ', 'إِيَّاكَ وَالْكَذِبْ'],
        optionsAr: ['إِيَّاكَ وَالْكَذِبَ', 'إِيَّاكَ وَالْكَذِبُ', 'إِيَّاكَ وَالْكَذِبِ', 'إِيَّاكَ وَالْكَذِبْ'],
        correctAnswer: 'إِيَّاكَ وَالْكَذِبَ',
        explanation: 'Tahdzir (Peringatan) Manshub',
        xpReward: 50
    },
    {
        id: 'har_13_49',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'نعم الرجل زيد',
        questionId: 'Pilih harakat yang benar:',
        options: ['نِعْمَ الرَّجُلُ زَيْدٌ', 'نِعْمَ الرَّجُلَ زَيْدٌ', 'نِعْمَ الرَّجُلُ زَيْدًا', 'نِعْمَ الرَّجُلَ زَيْدًا'],
        optionsAr: ['نِعْمَ الرَّجُلُ زَيْدٌ', 'نِعْمَ الرَّجُلَ زَيْدٌ', 'نِعْمَ الرَّجُلُ زَيْدًا', 'نِعْمَ الرَّجُلَ زَيْدًا'],
        correctAnswer: 'نِعْمَ الرَّجُلُ زَيْدٌ',
        explanation: 'Fi\'il Madh (Pujian) + Fa\'il + Makhshush (Marfu)',
        xpReward: 50
    },
    {
        id: 'har_13_50',
        chapterId: 13,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'بئس الخلق الكذب',
        questionId: 'Pilih harakat yang benar:',
        options: ['بِئْسَ الْخُلُقُ الْكَذِبُ', 'بِئْسَ الْخُلُقَ الْكَذِبُ', 'بِئْسَ الْخُلُقُ الْكَذِبَ', 'بِئْسَ الْخُلُقَ الْكَذِبَ'],
        optionsAr: ['بِئْسَ الْخُلُقُ الْكَذِبُ', 'بِئْسَ الْخُلُقَ الْكَذِبُ', 'بِئْسَ الْخُلُقُ الْكَذِبَ', 'بِئْسَ الْخُلُقَ الْكَذِبَ'],
        correctAnswer: 'بِئْسَ الْخُلُقُ الْكَذِبُ',
        explanation: 'Fi\'il Dzamm (Celaan) + Fa\'il + Makhshush',
        xpReward: 50
    },
];

// ============================================================================
// CHAPTER 14: Multi-Kalimat (Multiple Sentences) - 3 Options
// ============================================================================
export const harakatQuestionsChapter14: Question[] = [
    // --- PART 1: Multi-Verb Sentences (Sequence of Actions) ---
    {
        id: 'har_14_01',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ذهب الطالب إلى الفصل وجلس على الكرسي',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلِ وَجَلَسَ عَلَى الْكُرْسِيِّ',
            'ذَهَبَ الطَّالِبَ إِلَى الْفَصْلُ وَجَلَسَ عَلَى الْكُرْسِيُّ',
            'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلِ وَجَلَسَ عَلَى الْكُرْسِيَّ',
            'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلَ وَجَلَسَ عَلَى الْكُرْسِيُّ'
        ],
        optionsAr: [
            'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلِ وَجَلَسَ عَلَى الْكُرْسِيِّ',
            'ذَهَبَ الطَّالِبَ إِلَى الْفَصْلُ وَجَلَسَ عَلَى الْكُرْسِيُّ',
            'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلِ وَجَلَسَ عَلَى الْكُرْسِيَّ',
            'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلَ وَجَلَسَ عَلَى الْكُرْسِيُّ'
        ],
        correctAnswer: 'ذَهَبَ الطَّالِبُ إِلَى الْفَصْلِ وَجَلَسَ عَلَى الْكُرْسِيِّ',
        explanation: 'Urutan 2 Fi\'il (Dzahaba & Jalasa) dengan Fa\'il yang sama',
        xpReward: 60
    },
    {
        id: 'har_14_02',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أخذ الولد القلم وكتب به الرسالة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَخَذَ الْوَلَدُ الْقَلَمَ وَكَتَبَ بِهِ الرِّسَالَةَ',
            'أَخَذَ الْوَلَدَ الْقَلَمُ وَكَتَبَ بِهِ الرِّسَالَةُ',
            'أَخَذَ الْوَلَدُ الْقَلَمِ وَكَتَبَ بِهِ الرِّسَالَةِ',
            'أَخَذَ الْوَلَدُ الْقَلَمَ وَكَتَبَ بِهِ الرِّسَالَةُ'
        ],
        optionsAr: [
            'أَخَذَ الْوَلَدُ الْقَلَمَ وَكَتَبَ بِهِ الرِّسَالَةَ',
            'أَخَذَ الْوَلَدَ الْقَلَمُ وَكَتَبَ بِهِ الرِّسَالَةُ',
            'أَخَذَ الْوَلَدُ الْقَلَمِ وَكَتَبَ بِهِ الرِّسَالَةِ',
            'أَخَذَ الْوَلَدُ الْقَلَمَ وَكَتَبَ بِهِ الرِّسَالَةُ'
        ],
        correctAnswer: 'أَخَذَ الْوَلَدُ الْقَلَمَ وَكَتَبَ بِهِ الرِّسَالَةَ',
        explanation: '2 Fi\'il Mutadi (Butuh Objek/Maf\'ul Bih)',
        xpReward: 60
    },
    {
        id: 'har_14_03',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'دخل الأستاذ الفصل ثم بدأ الدرس',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'دَخَلَ الْأُسْتَاذُ الْفَصْلَ ثُمَّ بَدَأَ الدَّرْسَ',
            'دَخَلَ الْأُسْتَاذَ الْفَصْلُ ثُمَّ بَدَأَ الدَّرْسُ',
            'دَخَلَ الْأُسْتَاذُ الْفَصْلِ ثُمَّ بَدَأَ الدَّرْسَ',
            'دَخَلَ الْأُسْتَاذُ الْفَصْلَ ثُمَّ بَدَأَ الدَّرْسُ'
        ],
        optionsAr: [
            'دَخَلَ الْأُسْتَاذُ الْفَصْلَ ثُمَّ بَدَأَ الدَّرْسَ',
            'دَخَلَ الْأُسْتَاذَ الْفَصْلُ ثُمَّ بَدَأَ الدَّرْسُ',
            'دَخَلَ الْأُسْتَاذُ الْفَصْلِ ثُمَّ بَدَأَ الدَّرْسَ',
            'دَخَلَ الْأُسْتَاذُ الْفَصْلَ ثُمَّ بَدَأَ الدَّرْسُ'
        ],
        correctAnswer: 'دَخَلَ الْأُسْتَاذُ الْفَصْلَ ثُمَّ بَدَأَ الدَّرْسَ',
        explanation: 'Urutan kronologis dengan \'Summa\'',
        xpReward: 60
    },
    {
        id: 'har_14_04',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أكلت الخبز وشربت اللبن',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَكَلْتُ الْخُبْزَ وَشَرِبْتُ اللَّبَنَ',
            'أَكَلْتُ الْخُبْزُ وَشَرِبْتُ اللَّبَنُ',
            'أَكَلْتُ الْخُبْزَ وَشَرِبْتُ اللَّبَنِ',
            'أَكَلْتُ الْخُبْزُ وَشَرِبْتُ اللَّبَنَ'
        ],
        optionsAr: [
            'أَكَلْتُ الْخُبْزَ وَشَرِبْتُ اللَّبَنَ',
            'أَكَلْتُ الْخُبْزُ وَشَرِبْتُ اللَّبَنُ',
            'أَكَلْتُ الْخُبْزَ وَشَرِبْتُ اللَّبَنِ',
            'أَكَلْتُ الْخُبْزُ وَشَرِبْتُ اللَّبَنَ'
        ],
        correctAnswer: 'أَكَلْتُ الْخُبْزَ وَشَرِبْتُ اللَّبَنَ',
        explanation: '2 aktivitas (Makan & Minum) dengan Fa\'il \'Tu\' (Saya)',
        xpReward: 60
    },
    {
        id: 'har_14_05',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'قام الرجل فتوضأ وصلى ركعتين',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'قَامَ الرَّجُلُ فَتَوَضَّأَ وَصَلَّى رَكْعَتَيْنِ',
            'قَامَ الرَّجُلَ فَتَوَضَّأَ وَصَلَّى رَكْعَتَانِ',
            'قَامَ الرَّجُلِ فَتَوَضَّأَ وَصَلَّى رَكْعَتَيْنِ',
            'قَامَ الرَّجُلُ فَتَوَضَّأَ وَصَلَّى رَكْعَتَانِ'
        ],
        optionsAr: [
            'قَامَ الرَّجُلُ فَتَوَضَّأَ وَصَلَّى رَكْعَتَيْنِ',
            'قَامَ الرَّجُلَ فَتَوَضَّأَ وَصَلَّى رَكْعَتَانِ',
            'قَامَ الرَّجُلِ فَتَوَضَّأَ وَصَلَّى رَكْعَتَيْنِ',
            'قَامَ الرَّجُلُ فَتَوَضَّأَ وَصَلَّى رَكْعَتَانِ'
        ],
        correctAnswer: 'قَامَ الرَّجُلُ فَتَوَضَّأَ وَصَلَّى رَكْعَتَيْنِ',
        explanation: 'Rangkaian 3 kegiatan: Berdiri, Wudhu, Shalat',
        xpReward: 65
    },
    // --- PART 2: Long Dependencies (Separated Mubtada/Khobar or Verb/Subject) ---
    {
        id: 'har_14_11',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الطالب الذي يدرس في الفصل مجتهد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدٌ',
            'الطَّالِبَ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدٌ',
            'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدًا',
            'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلَ مُجْتَهِدٌ'
        ],
        optionsAr: [
            'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدٌ',
            'الطَّالِبَ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدٌ',
            'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدًا',
            'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلَ مُجْتَهِدٌ'
        ],
        correctAnswer: 'الطَّالِبُ الَّذِي يَدْرُسُ فِي الْفَصْلِ مُجْتَهِدٌ',
        explanation: 'Khobar (Mujtahid) terpisah jauh dari Mubtada (Ath-Thalib)',
        xpReward: 70
    },
    {
        id: 'har_14_12',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الرجل الكريم في القرية محبوب',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الرَّجُلُ الْكَرِيمُ فِي الْقَرْيَةِ مَحْبُوبٌ',
            'الرَّجُلَ الْكَرِيمَ فِي الْقَرْيَةِ مَحْبُوبٌ',
            'الرَّجُلُ الْكَرِيمُ فِي الْقَرْيَةِ مَحْبُوبًا',
            'الرَّجُلُ الْكَرِيمَ فِي الْقَرْيَةِ مَحْبُوبٌ'
        ],
        optionsAr: [
            'الرَّجُلُ الْكَرِيمُ فِي الْقَرْيَةِ مَحْبُوبٌ',
            'الرَّجُلَ الْكَرِيمَ فِي الْقَرْيَةِ مَحْبُوبٌ',
            'الرَّجُلُ الْكَرِيمُ فِي الْقَرْيَةِ مَحْبُوبًا',
            'الرَّجُلُ الْكَرِيمَ فِي الْقَرْيَةِ مَحْبُوبٌ'
        ],
        correctAnswer: 'الرَّجُلُ الْكَرِيمُ فِي الْقَرْيَةِ مَحْبُوبٌ',
        explanation: 'Mubtada + Na\'at + Jar-Majrur + Khobar',
        xpReward: 70
    },
    {
        id: 'har_14_13',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'باب المسجد الكبير مفتوح',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'بَابُ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحٌ',
            'بَابَ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحٌ',
            'بَابُ الْمَسْجِدِ الْكَبِيرُ مَفْتُوحٌ',
            'بَابُ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحًا'
        ],
        optionsAr: [
            'بَابُ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحٌ',
            'بَابَ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحٌ',
            'بَابُ الْمَسْجِدِ الْكَبِيرُ مَفْتُوحٌ',
            'بَابُ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحًا'
        ],
        correctAnswer: 'بَابُ الْمَسْجِدِ الْكَبِيرِ مَفْتُوحٌ',
        explanation: 'Mubtada (Mudhaf) + Mudhaf Ilaih + Na\'at + Khobar',
        xpReward: 70
    },
    {
        id: 'har_14_14',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'كتاب الطالب الجديد مفيد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'كِتَابُ الطَّالِبِ الْجَدِيدِ مُفِيدٌ',
            'كِتَابُ الطَّالِبِ الْجَدِيدُ مُفِيدٌ',
            'كِتَابَ الطَّالِبِ الْجَدِيدِ مُفِيدٌ',
            'كِتَابُ الطَّالِبِ الْجَدِيدِ مُفِيدًا'
        ],
        optionsAr: [
            'كِتَابُ الطَّالِبِ الْجَدِيدِ مُفِيدٌ',
            'كِتَابُ الطَّالِبِ الْجَدِيدُ مُفِيدٌ',
            'كِتَابَ الطَّالِبِ الْجَدِيدِ مُفِيدٌ',
            'كِتَابُ الطَّالِبِ الْجَدِيدِ مُفِيدًا'
        ],
        correctAnswer: 'كِتَابُ الطَّالِبِ الْجَدِيدِ مُفِيدٌ',
        explanation: 'Jadid adalah Na\'at untuk Thalib (karena kasrah)',
        xpReward: 70
    },
    {
        id: 'har_14_15',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'حقيبة المدرس الجديدة جميلة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةٌ',
            'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةِ جَمِيلَةٌ',
            'حَقِيبَةَ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةٌ',
            'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةً'
        ],
        optionsAr: [
            'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةٌ',
            'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةِ جَمِيلَةٌ',
            'حَقِيبَةَ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةٌ',
            'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةً'
        ],
        correctAnswer: 'حَقِيبَةُ الْمُدَرِّسِ الْجَدِيدَةُ جَمِيلَةٌ',
        explanation: 'Jadidah (Muannats) Na\'at untuk Haqibah (Muannats)',
        xpReward: 70
    },
    {
        id: 'har_14_16',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'صوت المؤذن في الصباح جميل',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٌ',
            'صَوْتَ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٌ',
            'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٍ',
            'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلًا'
        ],
        optionsAr: [
            'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٌ',
            'صَوْتَ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٌ',
            'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٍ',
            'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلًا'
        ],
        correctAnswer: 'صَوْتُ الْمُؤَذِّنِ فِي الصَّبَاحِ جَمِيلٌ',
        explanation: 'Mubtada + Mudhaf Ilaih + Ket. Waktu + Khobar',
        xpReward: 70
    },
    {
        id: 'har_14_17',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أمير المؤمنين عمر عادل',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَمِيرُ الْمُؤْمِنِينَ عُمَرُ عَادِلٌ',
            'أَمِيرَ الْمُؤْمِنِينَ عُمَرُ عَادِلٌ',
            'أَمِيرُ الْمُؤْمِنِينَ عُمَرَ عَادِلٌ',
            'أَمِيرُ الْمُؤْمِنِينَ عُمَرُ عَادِلًا'
        ],
        optionsAr: [
            'أَمِيرُ الْمُؤْمِنِينَ عُمَرُ عَادِلٌ',
            'أَمِيرَ الْمُؤْمِنِينَ عُمَرُ عَادِلٌ',
            'أَمِيرُ الْمُؤْمِنِينَ عُمَرَ عَادِلٌ',
            'أَمِيرُ الْمُؤْمِنِينَ عُمَرُ عَادِلًا'
        ],
        correctAnswer: 'أَمِيرُ الْمُؤْمِنِينَ عُمَرُ عَادِلٌ',
        explanation: 'Mubtada + Mudhaf Ilaih + Badal (Umar) + Khobar',
        xpReward: 70
    },
    {
        id: 'har_14_18',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أكل الولد الصغير التفاحة الكبيرة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَكَلَ الْوَلَدُ الصَّغِيرُ التُّفَّاحَةَ الْكَبِيرَةَ',
            'أَكَلَ الْوَلَدُ الصَّغِيرَ التُّفَّاحَةُ الْكَبِيرَةُ',
            'أَكَلَ الْوَلَدَ الصَّغِيرُ التُّفَّاحَةَ الْكَبِيرَةَ',
            'أَكَلَ الْوَلَدُ الصَّغِيرِ التُّفَّاحَةَ الْكَبِيرَةَ'
        ],
        optionsAr: [
            'أَكَلَ الْوَلَدُ الصَّغِيرُ التُّفَّاحَةَ الْكَبِيرَةَ',
            'أَكَلَ الْوَلَدُ الصَّغِيرَ التُّفَّاحَةُ الْكَبِيرَةُ',
            'أَكَلَ الْوَلَدَ الصَّغِيرُ التُّفَّاحَةَ الْكَبِيرَةَ',
            'أَكَلَ الْوَلَدُ الصَّغِيرِ التُّفَّاحَةَ الْكَبِيرَةَ'
        ],
        correctAnswer: 'أَكَلَ الْوَلَدُ الصَّغِيرُ التُّفَّاحَةَ الْكَبِيرَةَ',
        explanation: 'Na\'at pada Fa\'il dan Maf\'ul Bih sekaligus',
        xpReward: 70
    },
    {
        id: 'har_14_19',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ذهب الطلاب كلهم إلى الملعب',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'ذَهَبَ الطُّلَّابُ كُلُّهُمْ إِلَى الْمَلْعَبِ',
            'ذَهَبَ الطُّلَّابَ كُلُّهُمْ إِلَى الْمَلْعَبِ',
            'ذَهَبَ الطُّلَّابُ كُلَّهُمْ إِلَى الْمَلْعَبِ',
            'ذَهَبَ الطُّلَّابُ كُلُّهُمْ إِلَى الْمَلْعَبُ'
        ],
        optionsAr: [
            'ذَهَبَ الطُّلَّابُ كُلُّهُمْ إِلَى الْمَلْعَبِ',
            'ذَهَبَ الطُّلَّابَ كُلُّهُمْ إِلَى الْمَلْعَبِ',
            'ذَهَبَ الطُّلَّابُ كُلَّهُمْ إِلَى الْمَلْعَبِ',
            'ذَهَبَ الطُّلَّابُ كُلُّهُمْ إِلَى الْمَلْعَبُ'
        ],
        correctAnswer: 'ذَهَبَ الطُّلَّابُ كُلُّهُمْ إِلَى الْمَلْعَبِ',
        explanation: 'Taukid memisahkan Fa\'il dan Keterangan Tempat',
        xpReward: 70
    },
    {
        id: 'har_14_20',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'رأيت الطائرات تحلق في السماء',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقُ فِي السَّمَاءِ',
            'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقَ فِي السَّمَاءِ',
            'رَأَيْتُ الطَّائِرَاتُ تُحَلِّقُ فِي السَّمَاءِ',
            'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقُ فِي السَّمَاءَ'
        ],
        optionsAr: [
            'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقُ فِي السَّمَاءِ',
            'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقَ فِي السَّمَاءِ',
            'رَأَيْتُ الطَّائِرَاتُ تُحَلِّقُ فِي السَّمَاءِ',
            'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقُ فِي السَّمَاءَ'
        ],
        correctAnswer: 'رَأَيْتُ الطَّائِرَاتِ تُحَلِّقُ فِي السَّمَاءِ',
        explanation: 'Jamak Muannats Salim Manshub dengan Kasrah',
        xpReward: 70
    },
    {
        id: 'har_14_21',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أختي الصغيرة تقرأ القرآن كل يوم',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أُخْتِي الصَّغِيرَةُ تَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ',
            'أُخْتِي الصَّغِيرَةَ تَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ',
            'أُخْتِي الصَّغِيرَةُ تَقْرَأُ الْقُرْآنَ كُلُّ يَوْمٍ',
            'أُخْتِي الصَّغِيرَةُ تَقْرَأَ الْقُرْآنَ كُلَّ يَوْمٍ'
        ],
        optionsAr: [
            'أُخْتِي الصَّغِيرَةُ تَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ',
            'أُخْتِي الصَّغِيرَةَ تَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ',
            'أُخْتِي الصَّغِيرَةُ تَقْرَأُ الْقُرْآنَ كُلُّ يَوْمٍ',
            'أُخْتِي الصَّغِيرَةُ تَقْرَأَ الْقُرْآنَ كُلَّ يَوْمٍ'
        ],
        correctAnswer: 'أُخْتِي الصَّغِيرَةُ تَقْرَأُ الْقُرْآنَ كُلَّ يَوْمٍ',
        explanation: 'Mubtada + Na\'at + Khobar Jumlah + Zharaf',
        xpReward: 75
    },
    {
        id: 'har_14_22',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'إن في المدرسة طلابا كثيرين',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابًا كَثِيرِينَ',
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابٌ كَثِيرُونَ',
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابًا كَثِيرُونَ',
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابٌ كَثِيرِينَ'
        ],
        optionsAr: [
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابًا كَثِيرِينَ',
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابٌ كَثِيرُونَ',
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابًا كَثِيرُونَ',
            'إِنَّ فِي الْمَدْرَسَةِ طُلَّابٌ كَثِيرِينَ'
        ],
        correctAnswer: 'إِنَّ فِي الْمَدْرَسَةِ طُلَّابًا كَثِيرِينَ',
        explanation: 'Isim Inna Muakkhar (Diakhirkan) Manshub',
        xpReward: 80
    },
    {
        id: 'har_14_23',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'كان في القاعة رجال صالحون',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'كَانَ فِي الْقَاعَةِ رِجَالٌ صَالِحُونَ',
            'كَانَ فِي الْقَاعَةِ رِجَالًا صَالِحِينَ',
            'كَانَ فِي الْقَاعَةِ رِجَالٌ صَالِحِينَ',
            'كَانَ فِي الْقَاعَةِ رِجَالًا صَالِحُونَ'
        ],
        optionsAr: [
            'كَانَ فِي الْقَاعَةِ رِجَالٌ صَالِحُونَ',
            'كَانَ فِي الْقَاعَةِ رِجَالًا صَالِحِينَ',
            'كَانَ فِي الْقَاعَةِ رِجَالٌ صَالِحِينَ',
            'كَانَ فِي الْقَاعَةِ رِجَالًا صَالِحُونَ'
        ],
        correctAnswer: 'كَانَ فِي الْقَاعَةِ رِجَالٌ صَالِحُونَ',
        explanation: 'Isim Kana Muakkhar Marfu',
        xpReward: 80
    },
    {
        id: 'har_14_24',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'هذا هو الطالب الذي فاز بالجائزة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةِ',
            'هَذَا هُوَ الطَّالِبَ الَّذِي فَازَ بِالْجَائِزَةِ',
            'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةُ',
            'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةَ'
        ],
        optionsAr: [
            'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةِ',
            'هَذَا هُوَ الطَّالِبَ الَّذِي فَازَ بِالْجَائِزَةِ',
            'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةُ',
            'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةَ'
        ],
        correctAnswer: 'هَذَا هُوَ الطَّالِبُ الَّذِي فَازَ بِالْجَائِزَةِ',
        explanation: 'Jumlah Shilah setelah Isim Maushul',
        xpReward: 75
    },
    {
        id: 'har_14_25',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ساعدت الفقير الذي وجدته في الطريق',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقِ',
            'سَاعَدْتُ الْفَقِيرُ الَّذِي وَجَدْتُهُ فِي الطَّرِيقِ',
            'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقُ',
            'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقَ'
        ],
        optionsAr: [
            'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقِ',
            'سَاعَدْتُ الْفَقِيرُ الَّذِي وَجَدْتُهُ فِي الطَّرِيقِ',
            'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقُ',
            'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقَ'
        ],
        correctAnswer: 'سَاعَدْتُ الْفَقِيرَ الَّذِي وَجَدْتُهُ فِي الطَّرِيقِ',
        explanation: 'Maf\'ul Bih berupa Isim Maushul + Shilah',
        xpReward: 75
    },
    // --- PART 3: Jumlah Syarthiyah (Conditional) & Haliyah (Circumstantial) ---
    {
        id: 'har_14_26',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'من جد وجد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'مَنْ جَدَّ وَجَدَ',
            'مَنْ جَدُّ وَجَدَ',
            'مَنْ جَدَّ وَجَدُ',
            'مَنْ جَدَّ وَجِدَ'
        ],
        optionsAr: [
            'مَنْ جَدَّ وَجَدَ',
            'مَنْ جَدُّ وَجَدَ',
            'مَنْ جَدَّ وَجَدُ',
            'مَنْ جَدَّ وَجِدَ'
        ],
        correctAnswer: 'مَنْ جَدَّ وَجَدَ',
        explanation: 'Man Syarthiyah (Barangsiapa) + Fi\'il Madhi',
        xpReward: 65
    },
    {
        id: 'har_14_27',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'إن تدرس تنجح',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'إِنْ تَدْرُسْ تَنْجَحْ',
            'إِنْ تَدْرُسُ تَنْجَحُ',
            'إِنْ تَدْرُسَ تَنْجَحَ',
            'إِنْ تَدْرُسْ تَنْجَحُ'
        ],
        optionsAr: [
            'إِنْ تَدْرُسْ تَنْجَحْ',
            'إِنْ تَدْرُسُ تَنْجَحُ',
            'إِنْ تَدْرُسَ تَنْجَحَ',
            'إِنْ تَدْرُسْ تَنْجَحُ'
        ],
        correctAnswer: 'إِنْ تَدْرُسْ تَنْجَحْ',
        explanation: 'In Syarthiyah menjazamkan 2 Fi\'il Mudhari (Sukun)',
        xpReward: 80
    },
    {
        id: 'har_14_28',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'من يزرع يحصد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'مَنْ يَزْرَعْ يَحْصُدْ',
            'مَنْ يَزْرَعُ يَحْصُدُ',
            'مَنْ يَزْرَعَ يَحْصُدَ',
            'مَنْ يَزْرَعْ يَحْصُدُ'
        ],
        optionsAr: [
            'مَنْ يَزْرَعْ يَحْصُدْ',
            'مَنْ يَزْرَعُ يَحْصُدُ',
            'مَنْ يَزْرَعَ يَحْصُدَ',
            'مَنْ يَزْرَعْ يَحْصُدُ'
        ],
        correctAnswer: 'مَنْ يَزْرَعْ يَحْصُدْ',
        explanation: 'Man Syarthiyah menjazamkan Fi\'il Mudhari',
        xpReward: 80
    },
    {
        id: 'har_14_29',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'مهما تفعل يعلمه الله',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'مَهْمَا تَفْعَلْ يَعْلَمْهُ اللهُ',
            'مَهْمَا تَفْعَلُ يَعْلَمُهُ اللهُ',
            'مَهْمَا تَفْعَلَ يَعْلَمَهُ اللهُ',
            'مَهْمَا تَفْعَلْ يَعْلَمُهُ اللهُ'
        ],
        optionsAr: [
            'مَهْمَا تَفْعَلْ يَعْلَمْهُ اللهُ',
            'مَهْمَا تَفْعَلُ يَعْلَمُهُ اللهُ',
            'مَهْمَا تَفْعَلَ يَعْلَمَهُ اللهُ',
            'مَهْمَا تَفْعَلْ يَعْلَمُهُ اللهُ'
        ],
        correctAnswer: 'مَهْمَا تَفْعَلْ يَعْلَمْهُ اللهُ',
        explanation: 'Mahma adalah Isim Syarat yang menjazamkan',
        xpReward: 80
    },
    {
        id: 'har_14_30',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'حيثما تذهب أذهب',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'حَيْثُمَا تَذْهَبْ أَذْهَبْ',
            'حَيْثُمَا تَذْهَبُ أَذْهَبُ',
            'حَيْثُمَا تَذْهَبَ أَذْهَبَ',
            'حَيْثُمَا تَذْهَبْ أَذْهَبُ'
        ],
        optionsAr: [
            'حَيْثُمَا تَذْهَبْ أَذْهَبْ',
            'حَيْثُمَا تَذْهَبُ أَذْهَبُ',
            'حَيْثُمَا تَذْهَبَ أَذْهَبَ',
            'حَيْثُمَا تَذْهَبْ أَذْهَبُ'
        ],
        correctAnswer: 'حَيْثُمَا تَذْهَبْ أَذْهَبْ',
        explanation: 'Haitsuma menjazamkan 2 Fi\'il (Sukun)',
        xpReward: 80
    },
    {
        id: 'har_14_31',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'جاء الطالب وهو يبتسم',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمُ',
            'جَاءَ الطَّالِبَ وَهُوَ يَبْتَسِمُ',
            'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمَ',
            'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمْ'
        ],
        optionsAr: [
            'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمُ',
            'جَاءَ الطَّالِبَ وَهُوَ يَبْتَسِمُ',
            'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمَ',
            'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمْ'
        ],
        correctAnswer: 'جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمُ',
        explanation: 'Wawu Hal (Jumlah Haliyah) menjelaskan keadaan Fa\'il',
        xpReward: 75
    },
    {
        id: 'har_14_32',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'رأيت الطائر وهو يطير',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرُ',
            'رَأَيْتُ الطَّائِرُ وَهُوَ يَطِيرُ',
            'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرَ',
            'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرْ'
        ],
        optionsAr: [
            'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرُ',
            'رَأَيْتُ الطَّائِرُ وَهُوَ يَطِيرُ',
            'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرَ',
            'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرْ'
        ],
        correctAnswer: 'رَأَيْتُ الطَّائِرَ وَهُوَ يَطِيرُ',
        explanation: 'Jumlah Haliyah menjelaskan keadaan Maf\'ul Bih',
        xpReward: 75
    },
    {
        id: 'har_14_33',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لا تشرب وأنت واقف',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'لَا تَشْرَبْ وَأَنْتَ وَاقِفٌ',
            'لَا تَشْرَبُ وَأَنْتَ وَاقِفٌ',
            'لَا تَشْرَبْ وَأَنْتَ وَاقِفًا',
            'لَا تَشْرَبْ وَأَنْتَ وَاقِفٍ'
        ],
        optionsAr: [
            'لَا تَشْرَبْ وَأَنْتَ وَاقِفٌ',
            'لَا تَشْرَبُ وَأَنْتَ وَاقِفٌ',
            'لَا تَشْرَبْ وَأَنْتَ وَاقِفًا',
            'لَا تَشْرَبْ وَأَنْتَ وَاقِفٍ'
        ],
        correctAnswer: 'لَا تَشْرَبْ وَأَنْتَ وَاقِفٌ',
        explanation: 'La Nahiyah (Larangan) Jazm + Jumlah Haliyah',
        xpReward: 80
    },
    {
        id: 'har_14_34',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'دخلت المسجد والإمام يخطب',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَخْطُبُ',
            'دَخَلْتُ الْمَسْجِدُ وَالْإِمَامُ يَخْطُبُ',
            'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامَ يَخْطُبُ',
            'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَخْطُبْ'
        ],
        optionsAr: [
            'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَخْطُبُ',
            'دَخَلْتُ الْمَسْجِدُ وَالْإِمَامُ يَخْطُبُ',
            'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامَ يَخْطُبُ',
            'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَخْطُبْ'
        ],
        correctAnswer: 'دَخَلْتُ الْمَسْجِدَ وَالْإِمَامُ يَخْطُبُ',
        explanation: 'Jumlah Haliyah (Mubtada berupa Isim + Khobar berupa Jumlah Fi\'liyah)',
        xpReward: 75
    },
    {
        id: 'har_14_35',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'خرجت والشمس طالعة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'خَرَجْتُ وَالشَّمْسُ طَالِعَةٌ',
            'خَرَجْتُ وَالشَّمْسَ طَالِعَةٌ',
            'خَرَجْتُ وَالشَّمْسِ طَالِعَةٌ',
            'خَرَجْتُ وَالشَّمْسُ طَالِعَةً'
        ],
        optionsAr: [
            'خَرَجْتُ وَالشَّمْسُ طَالِعَةٌ',
            'خَرَجْتُ وَالشَّمْسَ طَالِعَةٌ',
            'خَرَجْتُ وَالشَّمْسِ طَالِعَةٌ',
            'خَرَجْتُ وَالشَّمْسُ طَالِعَةً'
        ],
        correctAnswer: 'خَرَجْتُ وَالشَّمْسُ طَالِعَةٌ',
        explanation: 'Wawu Hal memulai Jumlah Ismiyah baru (Mubtada Khobar)',
        xpReward: 75
    },
    {
        id: 'har_14_36',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أحب أن أقرأ القرآن',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنَ',
            'أُحِبُّ أَنْ أَقْرَأُ الْقُرْآنَ',
            'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنُ',
            'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنِ'
        ],
        optionsAr: [
            'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنَ',
            'أُحِبُّ أَنْ أَقْرَأُ الْقُرْآنَ',
            'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنُ',
            'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنِ'
        ],
        correctAnswer: 'أُحِبُّ أَنْ أَقْرَأَ الْقُرْآنَ',
        explanation: 'An Mashdariyah memanshubkan Fi\'il Mudhari (Fathah)',
        xpReward: 70
    },
    {
        id: 'har_14_37',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أراد الطالب أن يرجع إلى البيت',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَرَادَ الطَّالِبُ أَنْ يَرْجِعَ إِلَى الْبَيْتِ',
            'أَرَادَ الطَّالِبَ أَنْ يَرْجِعَ إِلَى الْبَيْتِ',
            'أَرَادَ الطَّالِبُ أَنْ يَرْجِعُ إِلَى الْبَيْتِ',
            'أَرَادَ الطَّالِبُ أَنْ يَرْجِعَ إِلَى الْبَيْتَ'
        ],
        optionsAr: [
            'أَرَادَ الطَّالِبُ أَنْ يَرْجِعَ إِلَى الْبَيْتِ',
            'أَرَادَ الطَّالِبَ أَنْ يَرْجِعَ إِلَى الْبَيْتِ',
            'أَرَادَ الطَّالِبُ أَنْ يَرْجِعُ إِلَى الْبَيْتِ',
            'أَرَادَ الطَّالِبُ أَنْ يَرْجِعَ إِلَى الْبَيْتَ'
        ],
        correctAnswer: 'أَرَادَ الطَّالِبُ أَنْ يَرْجِعَ إِلَى الْبَيْتِ',
        explanation: 'Fa\'il Marfu + An Mashdariyah Manshub',
        xpReward: 70
    },
    {
        id: 'har_14_38',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'يجب على المسلمين أن يتحدوا',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدُوا',
            'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدُونَ',
            'يَجِبُ عَلَى الْمُسْلِمُونَ أَنْ يَتَّحِدُوا',
            'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدْ'
        ],
        optionsAr: [
            'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدُوا',
            'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدُونَ',
            'يَجِبُ عَلَى الْمُسْلِمُونَ أَنْ يَتَّحِدُوا',
            'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدْ'
        ],
        correctAnswer: 'يَجِبُ عَلَى الْمُسْلِمِينَ أَنْ يَتَّحِدُوا',
        explanation: 'An membuang Nuun pada Af\'alul Khamsah',
        xpReward: 80
    },
    {
        id: 'har_14_39',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لن ينجح الكسول',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'لَنْ يَنْجَحَ الْكَسُولُ',
            'لَنْ يَنْجَحُ الْكَسُولُ',
            'لَنْ يَنْجَحَ الْكَسُولَ',
            'لَنْ يَنْجَحْ الْكَسُولُ'
        ],
        optionsAr: [
            'لَنْ يَنْجَحَ الْكَسُولُ',
            'لَنْ يَنْجَحُ الْكَسُولُ',
            'لَنْ يَنْجَحَ الْكَسُولَ',
            'لَنْ يَنْجَحْ الْكَسُولُ'
        ],
        correctAnswer: 'لَنْ يَنْجَحَ الْكَسُولُ',
        explanation: 'Lan (Tidak akan) memanshubkan Fi\'il Mudhari',
        xpReward: 65
    },
    {
        id: 'har_14_40',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لم يلد ولم يولد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'لَمْ يَلِدْ وَلَمْ يُولَدْ',
            'لَمْ يَلِدُ وَلَمْ يُولَدُ',
            'لَمْ يَلِدَ وَلَمْ يُولَدَ',
            'لَمْ يَلِدْ وَلَمْ يُولَدَا'
        ],
        optionsAr: [
            'لَمْ يَلِدْ وَلَمْ يُولَدْ',
            'لَمْ يَلِدُ وَلَمْ يُولَدُ',
            'لَمْ يَلِدَ وَلَمْ يُولَدَ',
            'لَمْ يَلِدْ وَلَمْ يُولَدَا'
        ],
        correctAnswer: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
        explanation: 'Lam (Tidak) menjazamkan Fi\'il Mudhari (Sukun)',
        xpReward: 65
    },
    // --- PART 4: Complex Mix (Relative Clauses, Passive Voice, etc.) ---
    {
        id: 'har_14_41',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'قال الأستاذ إن الامتحان سهل',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانَ سَهْلٌ',
            'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانُ سَهْلٌ',
            'قَالَ الْأُسْتَاذَ إِنَّ الْاِمْتِحَانَ سَهْلٌ',
            'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانَ سَهْلًا'
        ],
        optionsAr: [
            'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانَ سَهْلٌ',
            'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانُ سَهْلٌ',
            'قَالَ الْأُسْتَاذَ إِنَّ الْاِمْتِحَانَ سَهْلٌ',
            'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانَ سَهْلًا'
        ],
        correctAnswer: 'قَالَ الْأُسْتَاذُ إِنَّ الْاِمْتِحَانَ سَهْلٌ',
        explanation: 'Maf\'ul Bih berupa Jumlah (Inna wa Ismuha wa Khabaruha)',
        xpReward: 80
    },
    {
        id: 'har_14_42',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ظننت أن الجو بارد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدٌ',
            'ظَنَنْتُ أَنَّ الْجَوُّ بَارِدٌ',
            'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدًا',
            'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدٍ'
        ],
        optionsAr: [
            'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدٌ',
            'ظَنَنْتُ أَنَّ الْجَوُّ بَارِدٌ',
            'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدًا',
            'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدٍ'
        ],
        correctAnswer: 'ظَنَنْتُ أَنَّ الْجَوَّ بَارِدٌ',
        explanation: 'Anna dan Isimnya menggantikan Maf\'ul Bih',
        xpReward: 80
    },
    {
        id: 'har_14_43',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'علمت أن الله غفور',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'عَلِمْتُ أَنَّ اللهَ غَفُورٌ',
            'عَلِمْتُ أَنَّ اللهُ غَفُورٌ',
            'عَلِمْتُ أَنَّ اللهَ غَفُورًا',
            'عَلِمْتُ أَنَّ اللهَ غَفُورٍ'
        ],
        optionsAr: [
            'عَلِمْتُ أَنَّ اللهَ غَفُورٌ',
            'عَلِمْتُ أَنَّ اللهُ غَفُورٌ',
            'عَلِمْتُ أَنَّ اللهَ غَفُورًا',
            'عَلِمْتُ أَنَّ اللهَ غَفُورٍ'
        ],
        correctAnswer: 'عَلِمْتُ أَنَّ اللهَ غَفُورٌ',
        explanation: 'Anna menashobkan Lafdzul Jalalah',
        xpReward: 80
    },
    {
        id: 'har_14_44',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'قرئ الكتاب وجلس الطالب',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'قُرِئَ الْكِتَابُ وَجَلَسَ الطَّالِبُ',
            'قُرِئَ الْكِتَابَ وَجَلَسَ الطَّالِبُ',
            'قُرِئَ الْكِتَابُ وَجَلَسَ الطَّالِبَ',
            'قُرِئَ الْكِتَابَ وَجَلَسَ الطَّالِبَ'
        ],
        optionsAr: [
            'قُرِئَ الْكِتَابُ وَجَلَسَ الطَّالِبُ',
            'قُرِئَ الْكِتَابَ وَجَلَسَ الطَّالِبُ',
            'قُرِئَ الْكِتَابُ وَجَلَسَ الطَّالِبَ',
            'قُرِئَ الْكِتَابَ وَجَلَسَ الطَّالِبَ'
        ],
        correctAnswer: 'قُرِئَ الْكِتَابُ وَجَلَسَ الطَّالِبُ',
        explanation: 'Naibul Fa\'il (Kitab) Marfu',
        xpReward: 75
    },
    {
        id: 'har_14_45',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فتح الباب ودخل الضيوف',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فُتِحَ الْبَابُ وَدَخَلَ الضُّيُوفُ',
            'فُتِحَ الْبَابَ وَدَخَلَ الضُّيُوفُ',
            'فُتِحَ الْبَابُ وَدَخَلَ الضُّيُوفَ',
            'فُتِحَ الْبَابَ وَدَخَلَ الضُّيُوفَ'
        ],
        optionsAr: [
            'فُتِحَ الْبَابُ وَدَخَلَ الضُّيُوفُ',
            'فُتِحَ الْبَابَ وَدَخَلَ الضُّيُوفُ',
            'فُتِحَ الْبَابُ وَدَخَلَ الضُّيُوفَ',
            'فُتِحَ الْبَابَ وَدَخَلَ الضُّيُوفَ'
        ],
        correctAnswer: 'فُتِحَ الْبَابُ وَدَخَلَ الضُّيُوفُ',
        explanation: 'Naibul Fa\'il (Pintu) Marfu',
        xpReward: 75
    },
    {
        id: 'har_14_46',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'يسرني أن تنجح',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'يَسُرُّنِي أَنْ تَنْجَحَ',
            'يَسُرُّنِي أَنْ تَنْجَحُ',
            'يَسُرُّنِي أَنْ تَنْجَحْ',
            'يَسُرُّنِي أَنْ تَنْجَحِ'
        ],
        optionsAr: [
            'يَسُرُّنِي أَنْ تَنْجَحَ',
            'يَسُرُّنِي أَنْ تَنْجَحُ',
            'يَسُرُّنِي أَنْ تَنْجَحْ',
            'يَسُرُّنِي أَنْ تَنْجَحِ'
        ],
        correctAnswer: 'يَسُرُّنِي أَنْ تَنْجَحَ',
        explanation: 'An Mashdariyah sebagai Fa\'il dari Yasurru',
        xpReward: 85
    },
    {
        id: 'har_14_47',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أعجبني ما صنعت',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَعْجَبَنِي مَا صَنَعْتَ',
            'أَعْجَبَنِي مَا صَنَعْتُ',
            'أَعْجَبَنِي مَا صَنَعْتِ',
            'أَعْجَبَنِي مَا صَنَعَتْ'
        ],
        optionsAr: [
            'أَعْجَبَنِي مَا صَنَعْتَ',
            'أَعْجَبَنِي مَا صَنَعْتُ',
            'أَعْجَبَنِي مَا صَنَعْتِ',
            'أَعْجَبَنِي مَا صَنَعَتْ'
        ],
        correctAnswer: 'أَعْجَبَنِي مَا صَنَعْتَ',
        explanation: 'Ma Mashdariyah + Fi\'il Madhi sebagai Fa\'il',
        xpReward: 85
    },
    {
        id: 'har_14_48',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لا إله إلا الله',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'لَا إِلَهَ إِلَّا اللهُ',
            'لَا إِلَهَ إِلَّا اللهَ',
            'لَا إِلَهَ إِلَّا اللهِ',
            'لَا إِلَهُ إِلَّا اللهُ'
        ],
        optionsAr: [
            'لَا إِلَهَ إِلَّا اللهُ',
            'لَا إِلَهَ إِلَّا اللهَ',
            'لَا إِلَهَ إِلَّا اللهِ',
            'لَا إِلَهُ إِلَّا اللهُ'
        ],
        correctAnswer: 'لَا إِلَهَ إِلَّا اللهُ',
        explanation: 'La Nafiyah Lil Jinsi + Isim (Mabni Fathah) + Khobar Mahdzuf + Badal (Allah)',
        xpReward: 20
    },
    {
        id: 'har_14_49',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'سبحان الله وبحمده',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
            'سُبْحَانُ اللهِ وَبِحَمْدِهِ',
            'سُبْحَانَ اللهُ وَبِحَمْدِهِ',
            'سُبْحَانَ اللهَ وَبِحَمْدِهِ'
        ],
        optionsAr: [
            'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
            'سُبْحَانُ اللهِ وَبِحَمْدِهِ',
            'سُبْحَانَ اللهُ وَبِحَمْدِهِ',
            'سُبْحَانَ اللهَ وَبِحَمْدِهِ'
        ],
        correctAnswer: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
        explanation: 'Maf\'ul Mutlaq dari Fi\'il yang dibuang',
        xpReward: 90
    },
    {
        id: 'har_14_50',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الحمد لله رب العالمين',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
            'الْحَمْدَ لِلَّهِ رَبِّ الْعَالَمِينَ',
            'الْحَمْدُ لِلَّهِ رَبُّ الْعَالَمِينَ',
            'الْحَمْدُ لِلَّهِ رَبَّ الْعَالَمِينَ'
        ],
        optionsAr: [
            'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
            'الْحَمْدَ لِلَّهِ رَبِّ الْعَالَمِينَ',
            'الْحَمْدُ لِلَّهِ رَبُّ الْعَالَمِينَ',
            'الْحَمْدُ لِلَّهِ رَبَّ الْعَالَمِينَ'
        ],
        correctAnswer: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        explanation: 'Mubtada + Jar Majrur + Na\'at (Majrur)',
        xpReward: 20
    },
    // --- PART 5: Bonus - Istitsna, Munada, & Tamyiz ---
    {
        id: 'har_14_51',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'حضر الطلاب إلا عليا',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيًّا',
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيٌّ',
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيٍّ',
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيْ'
        ],
        optionsAr: [
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيًّا',
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيٌّ',
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيٍّ',
            'حَضَرَ الطُّلَّابُ إِلَّا عَلِيْ'
        ],
        correctAnswer: 'حَضَرَ الطُّلَّابُ إِلَّا عَلِيًّا',
        explanation: 'Istitsna\' Tam Mujab (Kalimat positif sempurna) - Mustatsna Manshub',
        xpReward: 90
    },
    {
        id: 'har_14_52',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'يا عبد الله اتق الله',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'يَا عَبْدَ اللهِ اتَّقِ اللهَ',
            'يَا عَبْدُ اللهِ اتَّقِ اللهَ',
            'يَا عَبْدَ اللهِ اتَّقِ اللهُ',
            'يَا عَبْدَ اللهِ اتَّقِ اللهِ'
        ],
        optionsAr: [
            'يَا عَبْدَ اللهِ اتَّقِ اللهَ',
            'يَا عَبْدُ اللهِ اتَّقِ اللهَ',
            'يَا عَبْدَ اللهِ اتَّقِ اللهُ',
            'يَا عَبْدَ اللهِ اتَّقِ اللهِ'
        ],
        correctAnswer: 'يَا عَبْدَ اللهِ اتَّقِ اللهَ',
        explanation: 'Munada Mudhaf Manshub + Fi\'il Amr membuang Huruf Illat',
        xpReward: 90
    },
    {
        id: 'har_14_53',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: ' اشتريت عشرين كتابا',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'اشْتَرَيْتُ عِشْرِينَ كِتَابًا',
            'اشْتَرَيْتُ عِشْرُونَ كِتَابًا',
            'اشْتَرَيْتُ عِشْرِينَ كِتَابٍ',
            'اشْتَرَيْتُ عِشْرِينَ كِتَابُ'
        ],
        optionsAr: [
            'اشْتَرَيْتُ عِشْرِينَ كِتَابًا',
            'اشْتَرَيْتُ عِشْرُونَ كِتَابًا',
            'اشْتَرَيْتُ عِشْرِينَ كِتَابٍ',
            'اشْتَرَيْتُ عِشْرِينَ كِتَابُ'
        ],
        correctAnswer: 'اشْتَرَيْتُ عِشْرِينَ كِتَابًا',
        explanation: 'Maf\'ul Bih (Isim \'Uqud) + Tamyiz Manshub',
        xpReward: 90
    },
    {
        id: 'har_14_54',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'نعم الرجل زيد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'نِعْمَ الرَّجُلُ زَيْدٌ',
            'نِعْمَ الرَّجُلَ زَيْدٌ',
            'نِعْمَ الرَّجُلُ زَيْدًا',
            'نِعْمَ الرَّجُلُ زَيْدٍ'
        ],
        optionsAr: [
            'نِعْمَ الرَّجُلُ زَيْدٌ',
            'نِعْمَ الرَّجُلَ زَيْدٌ',
            'نِعْمَ الرَّجُلُ زَيْدًا',
            'نِعْمَ الرَّجُلُ زَيْدٍ'
        ],
        correctAnswer: 'نِعْمَ الرَّجُلُ زَيْدٌ',
        explanation: 'Fi\'il Madh (Pujian) + Fa\'il + Makhshush bil Madh (Mubtada Muakkhar)',
        xpReward: 95
    },
    {
        id: 'har_14_55',
        chapterId: 14,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لولا العلم لضل الناس',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'لَوْلَا الْعِلْمُ لَضَلَّ النَّاسُ',
            'لَوْلَا الْعِلْمَ لَضَلَّ النَّاسُ',
            'لَوْلَا الْعِلْمُ لَضَلَّ النَّاسَ',
            'لَوْلَا الْعِلْمِ لَضَلَّ النَّاسُ'
        ],
        optionsAr: [
            'لَوْلَا الْعِلْمُ لَضَلَّ النَّاسُ',
            'لَوْلَا الْعِلْمَ لَضَلَّ النَّاسُ',
            'لَوْلَا الْعِلْمُ لَضَلَّ النَّاسَ',
            'لَوْلَا الْعِلْمِ لَضَلَّ النَّاسُ'
        ],
        correctAnswer: 'لَوْلَا الْعِلْمُ لَضَلَّ النَّاسُ',
        explanation: 'Isim setelah Laula adalah Mubtada (Khobar Mahdzuf)',
        xpReward: 95
    },

];

// ============================================================================
// GUARDIAN OF ECHOES BOSS - Dedicated Question Pool
// - Used exclusively for the Guardian of Echoes boss battle
// - High difficulty I'rab/Harakat questions
// ============================================================================
export const guardianOfEchoesQuestions: Question[] = [
    {
        id: 'har_15_01',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'إنما الأعمال بالنيات وإنما لكل امرئ ما نوى',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
            'إِنَّمَا الْأَعْمَالِ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
            'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلُّ امْرِئٍ مَا نَوَى',
            'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتُ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى'
        ],
        optionsAr: [
            'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
            'إِنَّمَا الْأَعْمَالِ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
            'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلُّ امْرِئٍ مَا نَوَى',
            'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتُ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى'
        ],
        correctAnswer: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
        explanation: 'Hadits Niat (Full) - Mubtada Khobar & Jar Majrur',
        xpReward: 20
    },
    {
        id: 'har_15_02',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ',
            'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتِهِ إِلَى اللهِ وَرَسُولِهِ',
            'فَمَنْ كَانَتْ هِجْرَتَه إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ',
            'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهَ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهَ وَرَسُولِهِ'
        ],
        optionsAr: [
            'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ',
            'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتِهِ إِلَى اللهِ وَرَسُولِهِ',
            'فَمَنْ كَانَتْ هِجْرَتَه إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ',
            'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهَ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهَ وَرَسُولِهِ'
        ],
        correctAnswer: 'فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ',
        explanation: 'Jawab Syarat (Fa) + Mubtada (Hijratuhu) + Khobar (Ila Allahi)',
        xpReward: 20
    },
    {
        id: 'har_15_03',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا',
            'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةً يَنْكِحُهَا',
            'وَمَنْ كَانَتْ هِجْرَتَه لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا',
            'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبَهَا أَوْ امْرَأَةٍ يَنْكِحُهَا'
        ],
        optionsAr: [
            'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا',
            'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةً يَنْكِحُهَا',
            'وَمَنْ كَانَتْ هِجْرَتَه لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا',
            'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبَهَا أَوْ امْرَأَةٍ يَنْكِحُهَا'
        ],
        correctAnswer: 'وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا',
        explanation: 'Imra\'atin majrur (athof ke Dunya), Yankihuha marfu\'',
        xpReward: 20
    },
    {
        id: 'har_15_04',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فهجرته إلى ما هاجر إليه',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
            'فَهِجْرَتِهِ إِلَى مَا هَاجَرَ إِلَيْهِ',
            'فَهِجْرَتَه إِلَى مَا هَاجَرَ إِلَيْهِ',
            'فَهِجْرَتُهُ إِلَى مَا هَاجَرْ إِلَيْهِ'
        ],
        optionsAr: [
            'فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
            'فَهِجْرَتِهِ إِلَى مَا هَاجَرَ إِلَيْهِ',
            'فَهِجْرَتَه إِلَى مَا هَاجَرَ إِلَيْهِ',
            'فَهِجْرَتُهُ إِلَى مَا هَاجَرْ إِلَيْهِ'
        ],
        correctAnswer: 'فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',
        explanation: 'Hajara (Fi\'il Madhi mabni fathah)',
        xpReward: 20
    },
    {
        id: 'har_15_05',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أن تؤمن بالله وملائكتهم وكتبه ورسله واليوم الآخر',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ',
            'أَنْ تُؤْمِنُ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ',
            'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمَ الْآخِرَ',
            'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهَ وَكُتُبِهَ وَرُسُلِهَ وَالْيَوْمِ الْآخِرِ'
        ],
        optionsAr: [
            'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ',
            'أَنْ تُؤْمِنُ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ',
            'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمَ الْآخِرَ',
            'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهَ وَكُتُبِهَ وَرُسُلِهَ وَالْيَوْمِ الْآخِرِ'
        ],
        correctAnswer: 'أَنْ تُؤْمِنَ بِاللهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ',
        explanation: 'Semua ma\'thuf (ikut majrur) pada lafadz Allah',
        xpReward: 20
    },
    {
        id: 'har_15_06',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وتؤمن بالقدر خيره وشره',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
            'وَتُؤْمِنُ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
            'وَتُؤْمِنَ بِالْقَدَرِ خَيْرَهُ وَشَرَّهُ',
            'وَتُؤْمِنَ بِالْقَدَرُ خَيْرُهُ وَشَرُّهُ'
        ],
        optionsAr: [
            'وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
            'وَتُؤْمِنُ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
            'وَتُؤْمِنَ بِالْقَدَرِ خَيْرَهُ وَشَرَّهُ',
            'وَتُؤْمِنَ بِالْقَدَرُ خَيْرُهُ وَشَرُّهُ'
        ],
        correctAnswer: 'وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ',
        explanation: 'Khairihi (Badal dari Qadar Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_07',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
            'لَا يُؤْمِنْ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
            'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبُّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
            'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسَهُ'
        ],
        optionsAr: [
            'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
            'لَا يُؤْمِنْ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
            'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبُّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
            'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسَهُ'
        ],
        correctAnswer: 'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
        explanation: 'Hatta memanshubkan (Yuhibba), Ma maushul + Yuhibbu marfu',
        xpReward: 20
    },
    {
        id: 'har_15_08',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
            'مَنْ كَانَ يُؤْمِنْ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
            'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلُ خَيْرًا أَوْ لِيَصْمُتُ',
            'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمَ الْآخِرَ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ'
        ],
        optionsAr: [
            'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
            'مَنْ كَانَ يُؤْمِنْ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
            'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلُ خَيْرًا أَوْ لِيَصْمُتُ',
            'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمَ الْآخِرَ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ'
        ],
        correctAnswer: 'مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        explanation: 'Falyaqul (Lam Amr Jazm), Khairan (Maf\'ul Bih)',
        xpReward: 20
    },
    {
        id: 'har_15_09',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'ومن كان يؤمن بالله واليوم الآخر فليكرم جاره',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ',
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمُ جَارَهُ',
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارُهُ',
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارِهِ'
        ],
        optionsAr: [
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ',
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمُ جَارَهُ',
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارُهُ',
            'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارِهِ'
        ],
        correctAnswer: 'وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ',
        explanation: 'Falyukrim (Lam Amr Jazm), Jarahu (Maf\'ul Bih)',
        xpReward: 20
    },
    {
        id: 'har_15_10',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الكلام هو اللفظ المركب المفيد بالوضع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
            'الْكَلَامَ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
            'الْكَلَامُ هُوَ اللَّفْظَ الْمُرَكَّبَ الْمُفِيدَ بِالْوَضْعِ',
            'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعُ'
        ],
        optionsAr: [
            'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
            'الْكَلَامَ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
            'الْكَلَامُ هُوَ اللَّفْظَ الْمُرَكَّبَ الْمُفِيدَ بِالْوَضْعِ',
            'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعُ'
        ],
        correctAnswer: 'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
        explanation: 'Definisi Kalam (Full) - Semua Sifat/Na\'at mengikuti Man\'ut (Marfu)',
        xpReward: 20
    },
    {
        id: 'har_15_11',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأقسامه ثلاثة: اسم وفعل وحرف جاء لمعنى',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ وَفِعْلٌ وَحَرْفٌ جَاءَ لِمَعْنًى',
            'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٍ وَفِعْلٍ وَحَرْفٍ جَاءَ لِمَعْنًى',
            'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمًا وَفِعْلًا وَحَرْفًا جَاءَ لِمَعْنًى',
            'وَأَقْسَامَهُ ثَلَاثَةٌ: اسْمٌ وَفِعْلٌ وَحَرْفٌ جَاءَ لِمَعْنًى'
        ],
        optionsAr: [
            'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ وَفِعْلٌ وَحَرْفٌ جَاءَ لِمَعْنًى',
            'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٍ وَفِعْلٍ وَحَرْفٍ جَاءَ لِمَعْنًى',
            'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمًا وَفِعْلًا وَحَرْفًا جَاءَ لِمَعْنًى',
            'وَأَقْسَامَهُ ثَلَاثَةٌ: اسْمٌ وَفِعْلٌ وَحَرْفٌ جَاءَ لِمَعْنًى'
        ],
        correctAnswer: 'وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ وَفِعْلٌ وَحَرْفٌ جَاءَ لِمَعْنًى',
        explanation: 'Aqsamuhu (Mubtada), Ismun (Badal dari Tsalatsah)',
        xpReward: 20
    },
    {
        id: 'har_15_12',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فالاسم يعرف بالخفض والتنوين ودخول (أل)',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَالْاسْمُ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)',
            'فَالْاسْمَ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)',
            'فَالْاسْمُ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينُ وَدُخُولُ (أَلْ)',
            'فَالْاسْمُ يُعْرَفَ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)'
        ],
        optionsAr: [
            'فَالْاسْمُ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)',
            'فَالْاسْمَ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)',
            'فَالْاسْمُ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينُ وَدُخُولُ (أَلْ)',
            'فَالْاسْمُ يُعْرَفَ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)'
        ],
        correctAnswer: 'فَالْاسْمُ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ (أَلْ)',
        explanation: 'Attanwini (Ma\'thuf), Dukhuli (Ma\'thuf)',
        xpReward: 20
    },
    {
        id: 'har_15_13',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'والفعل يعرف بقد والسين وسوف',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفَ',
            'وَالْفِعْلَ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفَ',
            'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينُ وَسَوْفَ',
            'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفُ'
        ],
        optionsAr: [
            'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفَ',
            'وَالْفِعْلَ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفَ',
            'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينُ وَسَوْفَ',
            'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفُ'
        ],
        correctAnswer: 'وَالْفِعْلُ يُعْرَفُ بِقَدْ وَالسِّينِ وَسَوْفَ',
        explanation: 'Tanda Fi\'il: Sin, Saufa (Semua Majrur oleh Ba)',
        xpReward: 20
    },
    {
        id: 'har_15_14',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'والحرف ما لا يصلح معه دليل الاسم والفعل',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الْاسْمِ وَالْفِعْلِ',
            'وَالْحَرْفَ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الْاسْمِ وَالْفِعْلِ',
            'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلَ الْاسْمِ وَالْفِعْلِ',
            'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلِ الْاسْمِ وَالْفِعْلِ'
        ],
        optionsAr: [
            'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الْاسْمِ وَالْفِعْلِ',
            'وَالْحَرْفَ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الْاسْمِ وَالْفِعْلِ',
            'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلَ الْاسْمِ وَالْفِعْلِ',
            'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلِ الْاسْمِ وَالْفِعْلِ'
        ],
        correctAnswer: 'وَالْحَرْفُ مَا لَا يَصْلُحُ مَعَهُ دَلِيلُ الْاسْمِ وَالْفِعْلِ',
        explanation: 'Dalilu (Fa\'il dari Yashluhu)',
        xpReward: 20
    },
    {
        id: 'har_15_15',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الإعراب هو تغيير أواخر الكلم لاختلاف العوامل',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
            'الْإِعْرَابَ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
            'الْإِعْرَابُ هُوَ تَغْيِيرَ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
            'الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرُ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ'
        ],
        optionsAr: [
            'الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
            'الْإِعْرَابَ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
            'الْإِعْرَابُ هُوَ تَغْيِيرَ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
            'الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرُ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ'
        ],
        correctAnswer: 'الْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ',
        explanation: 'Definisi I\'rab (Singkat)',
        xpReward: 20
    },
    {
        id: 'har_15_16',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أقسامه أربعة: رفع ونصب وخفض وجزم',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ وَنَصْبٌ وَخَفْضٌ وَجَزْمٌ',
            'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعٍ وَنَصْبٍ وَخَفْضٍ وَجَزْمٍ',
            'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعًا وَنَصْبًا وَخَفْضًا وَجَزْمًا',
            'أَقْسَامُهُ أَرْبَعَةُ: رَفْعٌ وَنَصْبٌ وَخَفْضٌ وَجَزْمٌ'
        ],
        optionsAr: [
            'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ وَنَصْبٌ وَخَفْضٌ وَجَزْمٌ',
            'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعٍ وَنَصْبٍ وَخَفْضٍ وَجَزْمٍ',
            'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعًا وَنَصْبًا وَخَفْضًا وَجَزْمًا',
            'أَقْسَامُهُ أَرْبَعَةُ: رَفْعٌ وَنَصْبٌ وَخَفْضٌ وَجَزْمٌ'
        ],
        correctAnswer: 'أَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ وَنَصْبٌ وَخَفْضٌ وَجَزْمٌ',
        explanation: 'Raf\'un (Badal dari Arba\'ah Rafo\')',
        xpReward: 20
    },
    {
        id: 'har_15_17',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فللأسماء: الرفع والنصب والخفض ولا جزم فيها',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَلِلْأَسْمَاءِ: الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ وَلَا جَزْمَ فِيهَا',
            'فَلِلْأَسْمَاءِ: الرَّفْعَ وَالنَّصْبَ وَالْخَفْضَ وَلَا جَزْمَ فِيهَا',
            'فَلِلْأَسْمَاءِ: الرَّفْعِ وَالنَّصْبِ وَالْخَفْضِ وَلَا جَزْمَ فِيهَا',
            'فَلِلْأَسْمَاءِ: الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ وَلَا جَزْمٌ فِيهَا'
        ],
        optionsAr: [
            'فَلِلْأَسْمَاءِ: الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ وَلَا جَزْمَ فِيهَا',
            'فَلِلْأَسْمَاءِ: الرَّفْعَ وَالنَّصْبَ وَالْخَفْضَ وَلَا جَزْمَ فِيهَا',
            'فَلِلْأَسْمَاءِ: الرَّفْعِ وَالنَّصْبِ وَالْخَفْضِ وَلَا جَزْمَ فِيهَا',
            'فَلِلْأَسْمَاءِ: الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ وَلَا جَزْمٌ فِيهَا'
        ],
        correctAnswer: 'فَلِلْأَسْمَاءِ: الرَّفْعُ وَالنَّصْبُ وَالْخَفْضُ وَلَا جَزْمَ فِيهَا',
        explanation: 'Ar-Raf\'u (Mubtada Muakkhar)',
        xpReward: 20
    },
    {
        id: 'har_15_18',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وللأفعال: الرفع والنصب والجزم ولا خفض فيها',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَلِلْأَفْعَالِ: الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ وَلَا خَفْضَ فِيهَا',
            'وَلِلْأَفْعَالِ: الرَّفْعَ وَالنَّصْبَ وَالْجَزْمَ وَلَا خَفْضَ فِيهَا',
            'وَلِلْأَفْعَالِ: الرَّفْعِ وَالنَّصْبِ وَالْجَزْمِ وَلَا خَفْضَ فِيهَا',
            'وَلِلْأَفْعَالِ: الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ وَلَا خَفْضٌ فِيهَا'
        ],
        optionsAr: [
            'وَلِلْأَفْعَالِ: الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ وَلَا خَفْضَ فِيهَا',
            'وَلِلْأَفْعَالِ: الرَّفْعَ وَالنَّصْبَ وَالْجَزْمَ وَلَا خَفْضَ فِيهَا',
            'وَلِلْأَفْعَالِ: الرَّفْعِ وَالنَّصْبِ وَالْجَزْمِ وَلَا خَفْضَ فِيهَا',
            'وَلِلْأَفْعَالِ: الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ وَلَا خَفْضٌ فِيهَا'
        ],
        correctAnswer: 'وَلِلْأَفْعَالِ: الرَّفْعُ وَالنَّصْبُ وَالْجَزْمُ وَلَا خَفْضَ فِيهَا',
        explanation: 'Ar-Raf\'u (Mubtada Muakkhar)',
        xpReward: 20
    },
    {
        id: 'har_15_19',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'علامات الرفع أربع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'عَلَامَاتُ الرَّفْعِ أَرْبَعٌ',
            'عَلَامَاتُ الرَّفْعِ أَرْبَعٍ',
            'عَلَامَاتَ الرَّفْعِ أَرْبَعٌ',
            'عَلَامَاتِ الرَّفْعِ أَرْبَعٌ'
        ],
        optionsAr: [
            'عَلَامَاتُ الرَّفْعِ أَرْبَعٌ',
            'عَلَامَاتُ الرَّفْعِ أَرْبَعٍ',
            'عَلَامَاتَ الرَّفْعِ أَرْبَعٌ',
            'عَلَامَاتِ الرَّفْعِ أَرْبَعٌ'
        ],
        correctAnswer: 'عَلَامَاتُ الرَّفْعِ أَرْبَعٌ',
        explanation: 'Alamatu (Mubtada), Arba\'un (Khabar)',
        xpReward: 20
    },
    {
        id: 'har_15_20',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الضمة والواو والألف والنون',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الضَّمَّةُ وَالْوَاوُ وَالْأَلِفُ وَالنُّونُ',
            'الضَّمَّةَ وَالْوَاوَ وَالْأَلِفَ وَالنُّونَ',
            'الضَّمَّةِ وَالْوَاوِ وَالْأَلِفِ وَالنُّونِ',
            'الضَّمَّةُ وَالْوَاوَ وَالْأَلِفُ وَالنُّونُ'
        ],
        optionsAr: [
            'الضَّمَّةُ وَالْوَاوُ وَالْأَلِفُ وَالنُّونُ',
            'الضَّمَّةَ وَالْوَاوَ وَالْأَلِفَ وَالنُّونَ',
            'الضَّمَّةِ وَالْوَاوِ وَالْأَلِفِ وَالنُّونِ',
            'الضَّمَّةُ وَالْوَاوَ وَالْأَلِفُ وَالنُّونُ'
        ],
        correctAnswer: 'الضَّمَّةُ وَالْوَاوُ وَالْأَلِفُ وَالنُّونُ',
        explanation: 'Badal dari Arba\'u (Marfu)',
        xpReward: 20
    },
    {
        id: 'har_15_21',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فأما الضمة فتكون علامة للرفع في الاسم المفرد',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَأَمَّا الضَّمَّةُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي الْاسْمِ الْمُفْرَدِ',
            'فَأَمَّا الضَّمَّةَ فَتَكُونُ عَلَامَةٌ لِلرَّفْعَ فِي الْاسْمَ الْمُفْرَدَ',
            'فَأَمَّا الضَّمَّةِ فَتَكُونُ عَلَامَةٍ لِلرَّفْعُ فِي الْاسْمُ الْمُفْرَدُ',
            'فَأَمَّا الضَّمَّةِ فَتَكُونُ عَلَامَةَ لِلرَّفْعُ فِي الْاسْمِ الْمُفْرَدِ'
        ],
        optionsAr: [
            'فَأَمَّا الضَّمَّةُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي الْاسْمِ الْمُفْرَدِ',
            'فَأَمَّا الضَّمَّةَ فَتَكُونُ عَلَامَةٌ لِلرَّفْعَ فِي الْاسْمَ الْمُفْرَدَ',
            'فَأَمَّا الضَّمَّةِ فَتَكُونُ عَلَامَةٍ لِلرَّفْعُ فِي الْاسْمُ الْمُفْرَدُ',
            'فَأَمَّا الضَّمَّةِ فَتَكُونُ عَلَامَةَ لِلرَّفْعُ فِي الْاسْمِ الْمُفْرَدِ'
        ],
        correctAnswer: 'فَأَمَّا الضَّمَّةُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي الْاسْمِ الْمُفْرَدِ',
        explanation: 'Al-Mufrad (Majrur/Na\'at)',
        xpReward: 20
    },
    {
        id: 'har_15_22',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وجمع التكسير وجمع المؤنث السالم والفعل المضارع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعِ',
            'وَجَمْعُ التَّكْسِيرِ وَجَمْعُ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعِ',
            'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلَ الْمُضَارِعَ',
            'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعُ'
        ],
        optionsAr: [
            'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعِ',
            'وَجَمْعُ التَّكْسِيرِ وَجَمْعُ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعِ',
            'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلَ الْمُضَارِعَ',
            'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعُ'
        ],
        correctAnswer: 'وَجَمْعِ التَّكْسِيرِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ وَالْفِعْلِ الْمُضَارِعِ',
        explanation: 'Semua majrur karena athof ke Ismil Mufrad',
        xpReward: 20
    },
    {
        id: 'har_15_23',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الواو فتكون علامة للرفع في موضعين',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْوَاوُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي مَوْضِعَيْنِ',
            'وَأَمَّا الْوَاوَ فَتَكُونُ عَلَامَةٌ لِلرَّفْعَ فِي مَوْضِعَيْنِ',
            'وَأَمَّا الْوَاوِ فَتَكُونُ عَلَامَةٍ لِلرَّفْعُ فِي مَوْضِعَيْنِ',
            'وَأَمَّا الْوَاوُ فَتَكُونُ عَلَامَةُ لِلرَّفْعِ فِي مَوْضِعَيْنِ'
        ],
        optionsAr: [
            'وَأَمَّا الْوَاوُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي مَوْضِعَيْنِ',
            'وَأَمَّا الْوَاوَ فَتَكُونُ عَلَامَةٌ لِلرَّفْعَ فِي مَوْضِعَيْنِ',
            'وَأَمَّا الْوَاوِ فَتَكُونُ عَلَامَةٍ لِلرَّفْعُ فِي مَوْضِعَيْنِ',
            'وَأَمَّا الْوَاوُ فَتَكُونُ عَلَامَةُ لِلرَّفْعِ فِي مَوْضِعَيْنِ'
        ],
        correctAnswer: 'وَأَمَّا الْوَاوُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ فِي مَوْضِعَيْنِ',
        explanation: 'Mawdhi\'aini (Majrur dengan Ya)',
        xpReward: 20
    },
    {
        id: 'har_15_24',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'في جمع المذكر السالم وفي الأسماء الخمسة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فِي جَمْعِ الْمُذَكَّرِ السَّالِمِ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
            'فِي جَمْعَ الْمُذَكَّرَ السَّالِمَ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
            'فِي جَمْعُ الْمُذَكَّرُ السَّالِمُ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
            'فِي جَمْعِ الْمُذَكَّرِ السَّالِمَ وَفِي الْأَسْمَاءِ الْخَمْسَةَ'
        ],
        optionsAr: [
            'فِي جَمْعِ الْمُذَكَّرِ السَّالِمِ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
            'فِي جَمْعَ الْمُذَكَّرَ السَّالِمَ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
            'فِي جَمْعُ الْمُذَكَّرُ السَّالِمُ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
            'فِي جَمْعِ الْمُذَكَّرِ السَّالِمَ وَفِي الْأَسْمَاءِ الْخَمْسَةَ'
        ],
        correctAnswer: 'فِي جَمْعِ الْمُذَكَّرِ السَّالِمِ وَفِي الْأَسْمَاءِ الْخَمْسَةِ',
        explanation: 'Asmau Khamsah (Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_25',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الألف فتكون علامة للرفع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ',
            'وَأَمَّا الْأَلِفَ فَتَكُونُ عَلَامَةٌ لِلرَّفْعِ',
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةَ لِلرَّفْعِ',
            'وَأَمَّا الْأَلِفِ فَتَكُونُ عَلَامَةٍ لِلرَّفْعِ'
        ],
        optionsAr: [
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ',
            'وَأَمَّا الْأَلِفَ فَتَكُونُ عَلَامَةٌ لِلرَّفْعِ',
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةَ لِلرَّفْعِ',
            'وَأَمَّا الْأَلِفِ فَتَكُونُ عَلَامَةٍ لِلرَّفْعِ'
        ],
        correctAnswer: 'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلرَّفْعِ',
        explanation: 'Alifu (Mubtada), Alamatan (Khabar Kana)',
        xpReward: 20
    },
    {
        id: 'har_15_26',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'في تثنية الأسماء خاصة وأما النون',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فِي تَثْنِيَةِ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونُ',
            'فِي تَثْنِيَةَ الْأَسْمَاءَ خَاصَّةً وَأَمَّا النُّونَ',
            'فِي تَثْنِيَةِ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونِ',
            'فِي تَثْنِيَةُ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونُ'
        ],
        optionsAr: [
            'فِي تَثْنِيَةِ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونُ',
            'فِي تَثْنِيَةَ الْأَسْمَاءَ خَاصَّةً وَأَمَّا النُّونَ',
            'فِي تَثْنِيَةِ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونِ',
            'فِي تَثْنِيَةُ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونُ'
        ],
        correctAnswer: 'فِي تَثْنِيَةِ الْأَسْمَاءِ خَاصَّةً وَأَمَّا النُّونُ',
        explanation: 'Tatsniyati (Majrur), An-Nunu (Mubtada)',
        xpReward: 20
    },
    {
        id: 'har_15_27',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'في الفعل المضارع إذا اتصل به ضمير تثنية أو جمع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرُ تَثْنِيَةٍ أَوْ جَمْعٍ',
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرَ تَثْنِيَةٍ أَوْ جَمْعٍ',
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرُ تَثْنِيَةً أَوْ جَمْعً',
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرِ تَثْنِيَةٍ أَوْ جَمْعٍ'
        ],
        optionsAr: [
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرُ تَثْنِيَةٍ أَوْ جَمْعٍ',
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرَ تَثْنِيَةٍ أَوْ جَمْعٍ',
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرُ تَثْنِيَةً أَوْ جَمْعً',
            'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرِ تَثْنِيَةٍ أَوْ جَمْعٍ'
        ],
        correctAnswer: 'فِي الْفِعْلِ الْمُضَارِعِ إِذَا اتَّصَلَ بِهِ ضَمِيرُ تَثْنِيَةٍ أَوْ جَمْعٍ',
        explanation: 'Dhamiru (Fa\'il of Ittashala), Jam\'in (Athof ke Tatsniyah)',
        xpReward: 20
    },
    {
        id: 'har_15_28',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'أو المؤنثة المخاطبة وللنصب خمس علامات',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسُ عَلَامَاتٍ',
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسَ عَلَامَاتٍ',
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبُ خَمْسِ عَلَامَاتُ',
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسُ عَلَامَاتٌ'
        ],
        optionsAr: [
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسُ عَلَامَاتٍ',
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسَ عَلَامَاتٍ',
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبُ خَمْسِ عَلَامَاتُ',
            'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسُ عَلَامَاتٌ'
        ],
        correctAnswer: 'أَوْ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ وَلِلنَّصْبِ خَمْسُ عَلَامَاتٍ',
        explanation: 'Khamsu (Mubtada), Alamat (Mudhaf ilaih)',
        xpReward: 20
    },
    {
        id: 'har_15_29',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'الفتحة والألف والكسرة والياء وحذف النون',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الْفَتْحَةُ وَالْأَلِفُ وَالْكَسْرَةُ وَالْيَاءُ وَحَذْفُ النُّونِ',
            'الْفَتْحَةَ وَالْأَلِفَ وَالْكَسْرَةَ وَالْيَاءَ وَحَذْفَ النُّونِ',
            'الْفَتْحَةِ وَالْأَلِفِ وَالْكَسْرَةِ وَالْيَاءِ وَحَذْفِ النُّونِ',
            'الْفَتْحَةُ وَالْأَلِفُ وَالْكَسْرَةُ وَالْيَاءُ وَحَذْفُ النُّونُ'
        ],
        optionsAr: [
            'الْفَتْحَةُ وَالْأَلِفُ وَالْكَسْرَةُ وَالْيَاءُ وَحَذْفُ النُّونِ',
            'الْفَتْحَةَ وَالْأَلِفَ وَالْكَسْرَةَ وَالْيَاءَ وَحَذْفَ النُّونِ',
            'الْفَتْحَةِ وَالْأَلِفِ وَالْكَسْرَةِ وَالْيَاءِ وَحَذْفِ النُّونِ',
            'الْفَتْحَةُ وَالْأَلِفُ وَالْكَسْرَةُ وَالْيَاءُ وَحَذْفُ النُّونُ'
        ],
        correctAnswer: 'الْفَتْحَةُ وَالْأَلِفُ وَالْكَسْرَةُ وَالْيَاءُ وَحَذْفُ النُّونِ',
        explanation: 'Semua Marfu (Badal dari Khamsu)',
        xpReward: 20
    },
    {
        id: 'har_15_30',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فأما الفتحة فتكون علامة للنصب في ثلاثة مواضع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْفَتْحَةَ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعِ'
        ],
        optionsAr: [
            'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْفَتْحَةَ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعِ'
        ],
        correctAnswer: 'فَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي ثَلَاثَةِ مَوَاضِعَ',
        explanation: 'Mawadhi\'a (Isim Ghair Munsharif Majrur Fathah)',
        xpReward: 20
    },
    {
        id: 'har_15_31',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'في المفرد وجمع التكسير والمضارع إذا اتصل به ناصب',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فِي الْمُفْرَدِ وَجَمْعِ التَّكْسِيرِ وَالْمُضَارِعِ إِذَا اتَّصَلَ بِهِ نَاصِبٌ',
            'فِي الْمُفْرَدِ وَجَمْعُ التَّكْسِيرِ وَالْمُضَارِعُ إِذَا اتَّصَلَ بِهِ نَاصِبٌ',
            'فِي الْمُفْرَدَ وَجَمْعَ التَّكْسِيرِ وَالْمُضَارِعَ إِذَا اتَّصَلَ بِهِ نَاصِبَ',
            'فِي الْمُفْرَدِ وَجَمْعِ التَّكْسِيرِ وَالْمُضَارِعِ إِذَا اتَّصَلَ بِهِ نَاصِبٍ'
        ],
        optionsAr: [
            'فِي الْمُفْرَدِ وَجَمْعِ التَّكْسِيرِ وَالْمُضَارِعِ إِذَا اتَّصَلَ بِهِ نَاصِبٌ',
            'فِي الْمُفْرَدِ وَجَمْعُ التَّكْسِيرِ وَالْمُضَارِعُ إِذَا اتَّصَلَ بِهِ نَاصِبٌ',
            'فِي الْمُفْرَدَ وَجَمْعَ التَّكْسِيرِ وَالْمُضَارِعَ إِذَا اتَّصَلَ بِهِ نَاصِبَ',
            'فِي الْمُفْرَدِ وَجَمْعِ التَّكْسِيرِ وَالْمُضَارِعِ إِذَا اتَّصَلَ بِهِ نَاصِبٍ'
        ],
        correctAnswer: 'فِي الْمُفْرَدِ وَجَمْعِ التَّكْسِيرِ وَالْمُضَارِعِ إِذَا اتَّصَلَ بِهِ نَاصِبٌ',
        explanation: 'Nasibun (Fa\'il), Al-Mudhari (Athof ke Al-Ism)',
        xpReward: 20
    },
    {
        id: 'har_15_32',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الألف فتكون علامة للنصب في الأسماء الخمسة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
            'وَأَمَّا الْأَلِفَ فَتَكُونُ عَلَامَةٌ لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةَ'
        ],
        optionsAr: [
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
            'وَأَمَّا الْأَلِفَ فَتَكُونُ عَلَامَةٌ لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
            'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
            'وَأَمَّا الْالأَلِفُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةَ'
        ],
        correctAnswer: 'وَأَمَّا الْأَلِفُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَسْمَاءِ الْخَمْسَةِ',
        explanation: 'Al-Asmai (Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_33',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'نحو رأيت أباك وأخاك',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'نَحْوُ: رَأَيْتُ أَبَاكَ وَأَخَاكَ',
            'نَحْوُ: رَأَيْتُ أَبُوكَ وَأَخُوكَ',
            'نَحْوُ: رَأَيْتُ أَبِيكَ وَأَخِيكَ',
            'نَحْوُ: رَأَيْتَ أَبَاكَ وَأَخَاكَ'
        ],
        optionsAr: [
            'نَحْوُ: رَأَيْتُ أَبَاكَ وَأَخَاكَ',
            'نَحْوُ: رَأَيْتُ أَبُوكَ وَأَخُوكَ',
            'نَحْوُ: رَأَيْتُ أَبِيكَ وَأَخِيكَ',
            'نَحْوُ: رَأَيْتَ أَبَاكَ وَأَخَاكَ'
        ],
        correctAnswer: 'نَحْوُ: رَأَيْتُ أَبَاكَ وَأَخَاكَ',
        explanation: 'Abaka (Maf\'ul Bih Manshub Alif)',
        xpReward: 20
    },
    {
        id: 'har_15_34',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الكسرة فتكون علامة للنصب في جمع المؤنث السالم',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'وَأَمَّا الْكَسْرَةَ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعَ الْمُؤَنَّثَ السَّالِمَ'
        ],
        optionsAr: [
            'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'وَأَمَّا الْكَسْرَةَ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعَ الْمُؤَنَّثَ السَّالِمَ'
        ],
        correctAnswer: 'وَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي جَمْعِ الْمُؤَنَّثِ السَّالِمِ',
        explanation: 'Al-Kasratu (Mubtada), Jam\'i (Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_35',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الياء فتكون علامة للنصب في التثنية والجمع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
            'وَأَمَّا الْيَاءَ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
            'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
            'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعُ'
        ],
        optionsAr: [
            'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
            'وَأَمَّا الْيَاءَ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
            'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةَ لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
            'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعُ'
        ],
        correctAnswer: 'وَأَمَّا الْيَاءُ فَتَكُونُ عَلَامَةً لِلنَّصْبِ فِي التَّثْنِيَةِ وَالْجَمْعِ',
        explanation: 'At-Tatsniyati (Majrur), Al-Jam\'i (Athof)',
        xpReward: 20
    },
    {
        id: 'har_15_36',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما حذف النون فيكون علامة للنصب في الأفعال الخمسة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَأَمَّا حَذْفَ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةَ لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةَ'
        ],
        optionsAr: [
            'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَأَمَّا حَذْفَ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةَ لِلنَّصْبِ فِي الْالأَفْعَالِ الْخَمْسَةِ',
            'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةَ'
        ],
        correctAnswer: 'وَأَمَّا حَذْفُ النُّونِ فَيَكُونُ عَلَامَةً لِلنَّصْبِ فِي الْأَفْعَالِ الْخَمْسَةِ',
        explanation: 'Hadzfu (Mubtada), Al-Af\'ali (Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_37',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وللخفض ثلاث علامات الكسرة والياء والفتحة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ الْكَسْرَةُ وَالْيَاءُ وَالْفَتْحَةُ',
            'وَلِلْخَفْضِ ثَلَاثَ عَلَامَاتٍ الْكَسْرَةَ وَالْيَاءَ وَالْفَتْحَةَ',
            'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ الْكَسْرَةِ وَالْيَاءِ وَالْفَتْحَةِ',
            'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٌ الْكَسْرَةُ وَالْيَاءُ وَالْفَتْحَةُ'
        ],
        optionsAr: [
            'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ الْكَسْرَةُ وَالْيَاءُ وَالْفَتْحَةُ',
            'وَلِلْخَفْضِ ثَلَاثَ عَلَامَاتٍ الْكَسْرَةَ وَالْيَاءَ وَالْفَتْحَةَ',
            'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ الْكَسْرَةِ وَالْيَاءِ وَالْفَتْحَةِ',
            'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٌ الْكَسْرَةُ وَالْيَاءُ وَالْفَتْحَةُ'
        ],
        correctAnswer: 'وَلِلْخَفْضِ ثَلَاثُ عَلَامَاتٍ الْكَسْرَةُ وَالْيَاءُ وَالْفَتْحَةُ',
        explanation: 'Tsalatsu (Mubtada Muakkhar), Al-Kasratu (Badal Marfu)',
        xpReward: 20
    },
    {
        id: 'har_15_38',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فأما الكسرة فتكون علامة للخفض في ثلاثة مواضع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْكَسْرَةَ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةَ لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعِ'
        ],
        optionsAr: [
            'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْكَسْرَةَ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةَ لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
            'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعِ'
        ],
        correctAnswer: 'فَأَمَّا الْكَسْرَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي ثَلَاثَةِ مَوَاضِعَ',
        explanation: 'Mawadhi\'a (Isim Ghair Munsharif Majrur Fathah)',
        xpReward: 20
    },
    {
        id: 'har_15_39',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'في المفرد المنصرف وجمع التكسير المنصرف وجمع المؤنث السالم',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فِي الْمُفْرَدِ الْمُنْصَرِفِ وَجَمْعِ التَّكْسِيرِ الْمُنْصَرِفِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'فِي الْمُفْرَدَ الْمُنْصَرِفَ وَجَمْعَ التَّكْسِيرِ الْمُنْصَرِفَ وَجَمْعَ الْمُؤَنَّثِ السَّالِمِ',
            'فِي الْمُفْرَدِ الْمُنْصَرِفُ وَجَمْعِ التَّكْسِيرِ الْمُنْصَرِفُ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'فِي الْمُفْرَدِ الْمُنْصَرِفِ وَجَمْعُ التَّكْسِيرِ الْمُنْصَرِفِ وَجَمْعُ الْمُؤَنَّثِ السَّالِمِ'
        ],
        optionsAr: [
            'فِي الْمُفْرَدِ الْمُنْصَرِفِ وَجَمْعِ التَّكْسِيرِ الْمُنْصَرِفِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'فِي الْمُفْرَدَ الْمُنْصَرِفَ وَجَمْعَ التَّكْسِيرِ الْمُنْصَرِفَ وَجَمْعَ الْمُؤَنَّثِ السَّالِمِ',
            'فِي الْمُفْرَدِ الْمُنْصَرِفُ وَجَمْعِ التَّكْسِيرِ الْمُنْصَرِفُ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ',
            'فِي الْمُفْرَدِ الْمُنْصَرِفِ وَجَمْعُ التَّكْسِيرِ الْمُنْصَرِفِ وَجَمْعُ الْمُؤَنَّثِ السَّالِمِ'
        ],
        correctAnswer: 'فِي الْمُفْرَدِ الْمُنْصَرِفِ وَجَمْعِ التَّكْسِيرِ الْمُنْصَرِفِ وَجَمْعِ الْمُؤَنَّثِ السَّالِمِ',
        explanation: 'Semua Majrur (Badal/Athof)',
        xpReward: 20
    },
    {
        id: 'har_15_40',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الفتحة فتكون علامة للخفض في الاسم الذي لا ينصرف',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
            'وَأَمَّا الْفَتْحَةَ فَتَكُونُ عَلَامَةٌ لِلْخَفْضَ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
            'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةَ لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
            'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفَ'
        ],
        optionsAr: [
            'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
            'وَأَمَّا الْفَتْحَةَ فَتَكُونُ عَلَامَةٌ لِلْخَفْضَ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
            'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةَ لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
            'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفَ'
        ],
        correctAnswer: 'وَأَمَّا الْفَتْحَةُ فَتَكُونُ عَلَامَةً لِلْخَفْضِ فِي الْاسْمِ الَّذِي لَا يَنْصَرِفُ',
        explanation: 'Yansharifu (Fi\'il Mudhari Marfu)',
        xpReward: 20
    },
    {
        id: 'har_15_41',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وللجزم علامتان السكون والحذف',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونُ وَالْحَذْفُ',
            'وَلِلْجَزْمَ عَلَامَتَانِ: السُّكُونُ وَالْحَذْفُ',
            'وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونَ وَالْحَذْفَ',
            'وَلِلْجَزْمِ عَلَامَتَيْنِ: السُّكُونُ وَالْحَذْفُ'
        ],
        optionsAr: [
            'وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونُ وَالْحَذْفُ',
            'وَلِلْجَزْمَ عَلَامَتَانِ: السُّكُونُ وَالْحَذْفُ',
            'وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونَ وَالْحَذْفَ',
            'وَلِلْجَزْمِ عَلَامَتَيْنِ: السُّكُونُ وَالْحَذْفُ'
        ],
        correctAnswer: 'وَلِلْجَزْمِ عَلَامَتَانِ: السُّكُونُ وَالْحَذْفُ',
        explanation: 'Alamatani (Mubtada Muakhar Marfu Alif)',
        xpReward: 20
    },
    {
        id: 'har_15_42',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فأما السكون فيكون علامة للجزم في الفعل المضارع الصحيح الآخر',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَأَمَّا السُّكُونُ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
            'فَأَمَّا السُّكُونُ فَعَلَامَةً لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
            'فَأَمَّا السُّكُونُ فَعَلَامَةَ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
            'فَأَمَّا السُّكُونِ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ'
        ],
        optionsAr: [
            'فَأَمَّا السُّكُونُ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
            'فَأَمَّا السُّكُونُ فَعَلَامَةً لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
            'فَأَمَّا السُّكُونُ فَعَلَامَةَ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
            'فَأَمَّا السُّكُونِ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ'
        ],
        correctAnswer: 'فَأَمَّا السُّكُونُ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الصَّحِيحِ',
        explanation: 'As-Sahih (Na\'at Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_43',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وأما الحذف فيكون علامة للجزم في الفعل المضارع المعتل الآخر',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَأَمَّا الْحَذْفُ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
            'وَأَمَّا الْحَذْفَ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
            'وَأَمَّا الْحَذْفُ فَعَلَامَةَ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
            'وَأَمَّا الْحَذْفُ فَعَلَامَةُ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ'
        ],
        optionsAr: [
            'وَأَمَّا الْحَذْفُ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
            'وَأَمَّا الْحَذْفَ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
            'وَأَمَّا الْحَذْفُ فَعَلَامَةَ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
            'وَأَمَّا الْحَذْفُ فَعَلَامَةُ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ'
        ],
        correctAnswer: 'وَأَمَّا الْحَذْفُ فَعَلَامَةٌ لِلْجَزْمِ فِي الْمُضَارِعِ الْمُعْتَلِّ',
        explanation: 'Al-Mu\'talli (Na\'at Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_44',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وفي الأفعال الخمسة التي رفعها بثبات النون',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَفِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَفِي الْأَفْعَالَ الْخَمْسَةِ',
            'وَفِي الْأَفْعَالِ الْخَمْسَةَ',
            'وَفِي الْأَفْعَالِ الْخَمْسَةُ'
        ],
        optionsAr: [
            'وَفِي الْأَفْعَالِ الْخَمْسَةِ',
            'وَفِي الْأَفْعَالَ الْخَمْسَةِ',
            'وَفِي الْأَفْعَالِ الْخَمْسَةَ',
            'وَفِي الْأَفْعَالِ الْخَمْسَةُ'
        ],
        correctAnswer: 'وَفِي الْأَفْعَالِ الْخَمْسَةِ',
        explanation: 'Khamsahti (Majrur)',
        xpReward: 20
    },
    {
        id: 'har_15_45',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'المعربات قسمان قسم يعرب بالحركات وقسم يعرب بالحروف',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'الْمُعْرَبَاتُ قِسْمَانِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ',
            'الْمُعْرَبَاتَ قِسْمَانِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ',
            'الْمُعْرَبَاتُ قِسْمَانِ: بِالْحَرَكَاتَ وَبِالْحُرُوفَ',
            'الْمُعْرَبَاتِ قِسْمَيْنِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ'
        ],
        optionsAr: [
            'الْمُعْرَبَاتُ قِسْمَانِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ',
            'الْمُعْرَبَاتَ قِسْمَانِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ',
            'الْمُعْرَبَاتُ قِسْمَانِ: بِالْحَرَكَاتَ وَبِالْحُرُوفَ',
            'الْمُعْرَبَاتِ قِسْمَيْنِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ'
        ],
        correctAnswer: 'الْمُعْرَبَاتُ قِسْمَانِ: بِالْحَرَكَاتِ وَبِالْحُرُوفِ',
        explanation: 'Al-Mu\'rabatu (Mubtada), Qismani (Khabar)',
        xpReward: 20
    },
    {
        id: 'har_15_46',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'فالذي يعرب بالحركات أربعة أنواع',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'فَبِالْحَرَكَاتِ: الْمُفْرَدُ، جَمْعُ التَّكْسِيرِ، الْمُؤَنَّثُ السَّالِمُ، وَالْمُضَارِعُ',
            'فَبِالْحَرَكَاتِ: الْمُفْرَدَ، جَمْعَ التَّكْسِيرِ، الْمُؤَنَّثَ السَّالِمَ، وَالْمُضَارِعَ',
            'فَبِالْحَرَكَاتِ: الْمُفْرَدِ، جَمْعِ التَّكْسِيرِ، الْمُؤَنَّثِ السَّالِمِ، وَالْمُضَارِعِ',
            'فَبِالْحَرَكَاتِ: الْمُفْرَدُ، جَمْعُ التَّكْسِيرِ، الْمُؤَنَّثُ السَّالِمُ، وَالْمُضَارِعَ'
        ],
        optionsAr: [
            'فَبِالْحَرَكَاتِ: الْمُفْرَدُ، جَمْعُ التَّكْسِيرِ، الْمُؤَنَّثُ السَّالِمُ، وَالْمُضَارِعُ',
            'فَبِالْحَرَكَاتِ: الْمُفْرَدَ، جَمْعَ التَّكْسِيرِ، الْمُؤَنَّثَ السَّالِمَ، وَالْمُضَارِعَ',
            'فَبِالْحَرَكَاتِ: الْمُفْرَدِ، جَمْعِ التَّكْسِيرِ، الْمُؤَنَّثِ السَّالِمِ، وَالْمُضَارِعِ',
            'فَبِالْحَرَكَاتِ: الْمُفْرَدُ، جَمْعُ التَّكْسِيرِ، الْمُؤَنَّثُ السَّالِمُ، وَالْمُضَارِعَ'
        ],
        correctAnswer: 'فَبِالْحَرَكَاتِ: الْمُفْرَدُ، جَمْعُ التَّكْسِيرِ، الْمُؤَنَّثُ السَّالِمُ، وَالْمُضَارِعُ',
        explanation: 'Arba\'atu (Khabar), Al-Ismu etc (Badal from Arba\'atu)',
        xpReward: 20
    },
    {
        id: 'har_15_47',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وكلها ترفع بالضمة وتنصب بالفتحة وتخفض بالكسرة وتجزم بالسكون',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'كُلُّهَا: تُرْفَعُ بِالضَّمَّةِ، تُنْصَبُ بِالْفَتْحَةِ، تُخْفَضُ بِالْكَسْرَةِ، تُجْزَمُ بِالسُّكُونِ',
            'كُلُّهَا: تُرْفَعَ بِالضَّمَّةُ، تُنْصَبَ بِالْفَتْحَةُ، تُخْفَضَ بِالْكَسْرَةُ، تُجْزَمَ بِالسُّكُونِ',
            'كُلُّهَا: تُرْفَعُ بِالضَّمَّةُ، تُنْصَبُ بِالْفَتْحَةُ، تُخْفَضُ بِالْكَسْرَةُ، تُجْزَمُ بِالسُّكُونِ',
            'كُلُّهَا: تُرْفَعِ بِالضَّمَّةِ، تُنْصَبِ بِالْفَتْحَةِ، تُخْفَضِ بِالْكَسْرَةِ، تُجْزَمِ بِالسُّكُونِ'
        ],
        optionsAr: [
            'كُلُّهَا: تُرْفَعُ بِالضَّمَّةِ، تُنْصَبُ بِالْفَتْحَةِ، تُخْفَضُ بِالْكَسْرَةِ، تُجْزَمُ بِالسُّكُونِ',
            'كُلُّهَا: تُرْفَعَ بِالضَّمَّةُ، تُنْصَبَ بِالْفَتْحَةُ، تُخْفَضَ بِالْكَسْرَةُ، تُجْزَمَ بِالسُّكُونِ',
            'كُلُّهَا: تُرْفَعُ بِالضَّمَّةُ، تُنْصَبُ بِالْفَتْحَةُ، تُخْفَضُ بِالْكَسْرَةُ، تُجْزَمُ بِالسُّكُونِ',
            'كُلُّهَا: تُرْفَعِ بِالضَّمَّةِ، تُنْصَبِ بِالْفَتْحَةِ، تُخْفَضِ بِالْكَسْرَةِ، تُجْزَمِ بِالسُّكُونِ'
        ],
        correctAnswer: 'كُلُّهَا: تُرْفَعُ بِالضَّمَّةِ، تُنْصَبُ بِالْفَتْحَةِ، تُخْفَضُ بِالْكَسْرَةِ، تُجْزَمُ بِالسُّكُونِ',
        explanation: 'Fi\'il Mudhari Mabni Majhul (Turfa\'u, etc)',
        xpReward: 20
    },
    {
        id: 'har_15_48',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'وخرج عن ذلك ثلاثة أشياء جمع المؤنث السالم ينصب بالكسرة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثُ السَّالِمُ يُنْصَبُ بِالْكَسْرَةِ',
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثَ السَّالِمَ يُنْصَبُ بِالْكَسْرَةِ',
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثِ السَّالِمِ يُنْصَبُ بِالْكَسْرَةِ',
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثُ السَّالِمُ يُنْصَبُ بِالْكَسْرَةَ'
        ],
        optionsAr: [
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثُ السَّالِمُ يُنْصَبُ بِالْكَسْرَةِ',
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثَ السَّالِمَ يُنْصَبُ بِالْكَسْرَةِ',
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثِ السَّالِمِ يُنْصَبُ بِالْكَسْرَةِ',
            'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثُ السَّالِمُ يُنْصَبُ بِالْكَسْرَةَ'
        ],
        correctAnswer: 'وَخَرَجَ عَنْ ذَلِكَ: الْمُؤَنَّثُ السَّالِمُ يُنْصَبُ بِالْكَسْرَةِ',
        explanation: 'Tsalatsatu (Fa\'il), Jam\'u (Badal)',
        xpReward: 20
    },
    {
        id: 'har_15_49',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'والاسم الذي لا ينصرف يخفض بالفتحة',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضُ بِالْفَتْحَةِ',
            'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضُ بِالْفَتْحَةَ',
            'وَالَّذِي لَا يَنْصَرِفَ يُخْفَضُ بِالْفَتْحَةِ',
            'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضَ بِالْفَتْحَةَ'
        ],
        optionsAr: [
            'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضُ بِالْفَتْحَةِ',
            'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضُ بِالْفَتْحَةَ',
            'وَالَّذِي لَا يَنْصَرِفَ يُخْفَضُ بِالْفَتْحَةِ',
            'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضَ بِالْفَتْحَةَ'
        ],
        correctAnswer: 'وَالَّذِي لَا يَنْصَرِفُ يُخْفَضُ بِالْفَتْحَةِ',
        explanation: 'Al-Ismu (Badal/Istinaf)',
        xpReward: 20
    },
    {
        id: 'har_15_50',
        chapterId: 15,
        type: 'multiple_choice',
        difficulty: 'hard',
        questionAr: 'والفعل المضارع المعتل الآخر يجزم بحذف آخره',
        questionId: 'Pilih harakat yang benar:',
        options: [
            'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفِ آخِرِهِ',
            'وَالْمُضَارِعَ الْمُعْتَلَّ يُجْزَمُ بِحَذْفِ آخِرِهِ',
            'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفِ آخِرُهُ',
            'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفُ آخِرِهِ'
        ],
        optionsAr: [
            'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفِ آخِرِهِ',
            'وَالْمُضَارِعَ الْمُعْتَلَّ يُجْزَمُ بِحَذْفِ آخِرِهِ',
            'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفِ آخِرُهُ',
            'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفُ آخِرِهِ'
        ],
        correctAnswer: 'وَالْمُضَارِعُ الْمُعْتَلُّ يُجْزَمُ بِحَذْفِ آخِرِهِ',
        explanation: 'Badal dari Tsalatsatu, Yujzamu (Majhul)',
        xpReward: 20
    },
];

// Combined export for Chapters 12-14 only (Guardian of Echoes has separate pool)
export const harakatQuestions: Question[] = [
    ...harakatQuestionsChapter12,
    ...harakatQuestionsChapter13,
    ...harakatQuestionsChapter14,
];
