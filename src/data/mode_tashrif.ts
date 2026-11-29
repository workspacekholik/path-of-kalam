// Mode battle "Rantai Tashrif" — Chapter 2-3 (berharakat penuh).
// Satu item = satu bentuk tashrif yang diminta dari kata kerja dasar.
import { TashrifChainItem } from './types';

export const tashrifChainItems: TashrifChainItem[] = [
    {
        id: 'rt_001', chapterId: 2, baseVerb: 'كَتَبَ', meaning: 'menulis', targetDhamir: 'هُمْ', targetForm: 'mudhari\'',
        options: ['يَكْتُبُونَ', 'يَكْتُبْنَ', 'تَكْتُبُونَ', 'يَكْتُبَانِ'],
        correctAnswer: 'يَكْتُبُونَ',
        explanation: 'Hum memakai awalan Ya + akhiran Wawu-Nun: yaktubuna.',
    },
    {
        id: 'rt_002', chapterId: 2, baseVerb: 'جَلَسَ', meaning: 'duduk', targetDhamir: 'أَنْتِ', targetForm: 'madhi',
        options: ['جَلَسْتِ', 'جَلَسْتَ', 'جَلَسْتُمْ', 'جَلَسْتُنَّ'],
        correctAnswer: 'جَلَسْتِ',
        explanation: 'Anti memakai akhiran Ta kasrah (-ti).',
    },
    {
        id: 'rt_003', chapterId: 2, baseVerb: 'ذَهَبَ', meaning: 'pergi', targetDhamir: 'هُمَا', targetForm: 'mudhari\'',
        options: ['يَذْهَبَانِ', 'تَذْهَبَانِ', 'يَذْهَبُونَ', 'يَذْهَبْنَ'],
        correctAnswer: 'يَذْهَبَانِ',
        explanation: 'Huma (lk) memakai awalan Ya + akhiran Alif-Nun.',
    },
    {
        id: 'rt_004', chapterId: 2, baseVerb: 'نَصَرَ', meaning: 'menolong', targetDhamir: 'أَنْتَ', targetForm: 'amr',
        options: ['اُنْصُرْ', 'اِنْصُرْ', 'اُنْصُرَا', 'اُنْصُرُوا'],
        correctAnswer: 'اُنْصُرْ',
        explanation: 'Amr dari yanshuru: hamzah washal dhammah, ain dhammah, sukun di akhir: unshur.',
    },
    {
        id: 'rt_005', chapterId: 2, baseVerb: 'قَالَ', meaning: 'berkata', targetDhamir: 'هُنَّ', targetForm: 'madhi',
        options: ['قُلْنَ', 'قَالَتْ', 'قَالُوا', 'قُلْتُمْ'],
        correctAnswer: 'قُلْنَ',
        explanation: 'Ajwaf: huruf illat dibuang sebelum akhiran sukun, qulna untuk Hunna.',
    },
    {
        id: 'rt_006', chapterId: 2, baseVerb: 'سَارَ', meaning: 'berjalan', targetDhamir: 'نَحْنُ', targetForm: 'mudhari\'',
        options: ['نَسِيرُ', 'يَسِيرُ', 'تَسِيرُ', 'نَسِيرُونَ'],
        correctAnswer: 'نَسِيرُ',
        explanation: 'Ajwaf Ya: sara-yasiru, Nahnu memakai awalan Nun: nasiru.',
    },
    {
        id: 'rt_007', chapterId: 2, baseVerb: 'أَكَلَ', meaning: 'makan', targetDhamir: 'أَنْتُمْ', targetForm: 'madhi',
        options: ['أَكَلْتُمْ', 'أَكَلْتَ', 'أَكَلْتُنَّ', 'أَكَلُوا'],
        correctAnswer: 'أَكَلْتُمْ',
        explanation: 'Antum memakai akhiran -tum.',
    },
    {
        id: 'rt_008', chapterId: 2, baseVerb: 'فَتَحَ', meaning: 'membuka', targetDhamir: 'هِيَ', targetForm: 'mudhari\'',
        options: ['تَفْتَحُ', 'يَفْتَحُ', 'تَفْتَحِينَ', 'تَفْتَحْنَ'],
        correctAnswer: 'تَفْتَحُ',
        explanation: 'Hiya memakai awalan Ta tanpa akhiran tambahan.',
    },
    {
        id: 'rt_009', chapterId: 2, baseVerb: 'رَمَى', meaning: 'melempar', targetDhamir: 'هُوَ', targetForm: 'madhi',
        options: ['رَمَى', 'رَمَا', 'رَمَيْتُ', 'رَمَتْ'],
        correctAnswer: 'رَمَى',
        explanation: 'Naqish: bentuk dasar Huwa adalah rama dengan alif layyinah.',
    },
    {
        id: 'rt_010', chapterId: 2, baseVerb: 'وَعَدَ', meaning: 'berjanji', targetDhamir: 'أَنَا', targetForm: 'mudhari\'',
        options: ['أَعِدُ', 'أَوْعِدُ', 'أَعِدُونَ', 'تَعِدُ'],
        correctAnswer: 'أَعِدُ',
        explanation: 'Mitsal: Wawu dibuang pada mudhari, Ana memakai awalan Hamzah: a\'idu.',
    },
    {
        id: 'rt_011', chapterId: 3, baseVerb: 'كَتَبَ', meaning: 'menulis', targetForm: 'mashdar',
        options: ['كِتَابَةٌ', 'كَاتِبٌ', 'مَكْتُوبٌ', 'مَكْتَبٌ'],
        correctAnswer: 'كِتَابَةٌ',
        explanation: 'Masdar kataba adalah kitabah (pola fi\'alah).',
    },
    {
        id: 'rt_012', chapterId: 3, baseVerb: 'ضَرَبَ', meaning: 'memukul', targetForm: 'isim fa\'il',
        options: ['ضَارِبٌ', 'مَضْرُوبٌ', 'ضَرْبٌ', 'مَضْرَبٌ'],
        correctAnswer: 'ضَارِبٌ',
        explanation: 'Isim fa\'il pola fa\'il: dharib (yang memukul).',
    },
    {
        id: 'rt_013', chapterId: 3, baseVerb: 'فَتَحَ', meaning: 'membuka', targetForm: 'isim maf\'ul',
        options: ['مَفْتُوحٌ', 'فَاتِحٌ', 'فَتْحٌ', 'مِفْتَاحٌ'],
        correctAnswer: 'مَفْتُوحٌ',
        explanation: 'Isim maf\'ul pola maf\'ul: maftuh (yang dibuka).',
    },
    {
        id: 'rt_014', chapterId: 3, baseVerb: 'عَلِمَ', meaning: 'mengetahui', targetForm: 'isim fa\'il',
        options: ['عَالِمٌ', 'مَعْلُومٌ', 'عِلْمٌ', 'مُعَلِّمٌ'],
        correctAnswer: 'عَالِمٌ',
        explanation: 'Isim fa\'il pola fa\'il: \'alim (yang mengetahui).',
    },
    {
        id: 'rt_015', chapterId: 3, baseVerb: 'سَجَدَ', meaning: 'sujud', targetForm: 'isim makan',
        options: ['مَسْجِدٌ', 'سَاجِدٌ', 'سُجُودٌ', 'سَجَّادٌ'],
        correctAnswer: 'مَسْجِدٌ',
        explanation: 'Isim makan pola maf\'il: masjid (tempat sujud).',
    },
    {
        id: 'rt_016', chapterId: 3, baseVerb: 'فَتَحَ', meaning: 'membuka', targetForm: 'isim alat',
        options: ['مِفْتَاحٌ', 'فَاتِحٌ', 'مَفْتُوحٌ', 'فَتْحٌ'],
        correctAnswer: 'مِفْتَاحٌ',
        explanation: 'Isim alat pola mif\'al: miftah (kunci, alat pembuka).',
    },
    {
        id: 'rt_017', chapterId: 3, baseVerb: 'دَخَلَ', meaning: 'masuk', targetForm: 'mashdar',
        options: ['دُخُولٌ', 'دَاخِلٌ', 'مَدْخُولٌ', 'مَدْخَلٌ'],
        correctAnswer: 'دُخُولٌ',
        explanation: 'Masdar dakhala adalah dukhul (pola fu\'ul).',
    },
    {
        id: 'rt_018', chapterId: 3, baseVerb: 'قَامَ', meaning: 'berdiri', targetForm: 'isim fa\'il',
        options: ['قَائِمٌ', 'مَقُومٌ', 'قِيَامٌ', 'مَقَامٌ'],
        correctAnswer: 'قَائِمٌ',
        explanation: 'Ajwaf: isim fa\'il qama adalah qa\'im (wawu berubah hamzah).',
    },
    {
        id: 'rt_019', chapterId: 3, baseVerb: 'بَاعَ', meaning: 'menjual', targetForm: 'isim maf\'ul',
        options: ['مَبِيعٌ', 'بَائِعٌ', 'بَيْعٌ', 'مَبَاعٌ'],
        correctAnswer: 'مَبِيعٌ',
        explanation: 'Ajwaf Ya: isim maf\'ul ba\'a adalah mabi\' (yang dijual).',
    },
    {
        id: 'rt_020', chapterId: 3, baseVerb: 'اِسْتَغْفَرَ', meaning: 'memohon ampun', targetForm: 'mashdar',
        options: ['اِسْتِغْفَارٌ', 'مُسْتَغْفِرٌ', 'مُسْتَغْفَرٌ', 'غُفْرَانٌ'],
        correctAnswer: 'اِسْتِغْفَارٌ',
        explanation: 'Masdar istaf\'ala adalah istif\'al: istighfar.',
    },
];

export function getTashrifChainItems(chapterId: number): TashrifChainItem[] {
    return tashrifChainItems.filter((item) => item.chapterId === chapterId);
}
