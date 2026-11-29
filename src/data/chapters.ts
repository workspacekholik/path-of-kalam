// Chapter data structure based on GDD curriculum
export interface Chapter {
    id: number;
    name: string;
    nameAr: string;
    description: string;
    phase: 'sorof' | 'nahwu';
    enemies: string[];
    requiredLevel: number;
}

export const chapters: Chapter[] = [
    // Phase 0: Tutorial
    {
        id: 0, // Tutorial Chapter
        name: 'Gerbang Hikmah',
        nameAr: 'بَوَّابَةُ الْحِكْمَةِ',
        description: 'Langkah awal sang pencari ilmu. Pelajari dasar-dasar bertahan hidup.',
        phase: 'sorof', // Categorize under Sorof for now, or maybe 'tutorial' if we add a type? reusing sorof is fine for phase grouping
        enemies: ['unknown_shadow'],
        requiredLevel: 1,
    },
    // Phase 1: Foundation of Form (Sorof)
    {
        id: 1,
        name: 'Dhamir Valley',
        nameAr: 'وادي الضمائر',
        description: 'Menguasai kata ganti (هُوَ، هُمَا، هُمْ...) sebagai "Identitas" sang pahlawan.',
        phase: 'sorof',
        enemies: ['dhamir_ghost', 'pronoun_phantom'],
        requiredLevel: 1,
    },
    {
        id: 2,
        name: 'Lughawi Fields',
        nameAr: 'حقول اللغوي',
        description: 'Menkonjugasikan kata kerja berdasarkan subjek (الماضي / المضارع).',
        phase: 'sorof',
        enemies: ['tasrif_slime', 'verb_shifter'],
        requiredLevel: 3,
    },
    {
        id: 3,
        name: 'Istilahi Forge',
        nameAr: 'مصنع الاصطلاحي',
        description: 'Mengubah kata dasar menjadi 10+ bentuk standar (الأوزان).',
        phase: 'sorof',
        enemies: ['root_golem', 'wazan_warrior'],
        requiredLevel: 5,
    },

    // Phase 2: Structure of Speech (Nahwu - Jurumiyah)
    {
        id: 4,
        name: 'Village of Kalam',
        nameAr: 'قرية الكلام',
        description: 'Pengenalan jenis kata (الاسم، الفعل، الحرف).',
        phase: 'nahwu',
        enemies: ['kalam_crawler', 'speech_specter'],
        requiredLevel: 7,
    },
    {
        id: 5,
        name: 'Forest of I\'rab',
        nameAr: 'غابة الإعراب',
        description: 'Mempelajari 4 jenis perubahan akhir kata (الرفع، النصب، الخفض، الجزم).',
        phase: 'nahwu',
        enemies: ['irab_imp', 'harakat_horror'],
        requiredLevel: 9,
    },
    {
        id: 6,
        name: 'Plains of Ismiyah',
        nameAr: 'سهول الإسمية',
        description: 'Menguasai Kalimat Nominal (المبتدأ والخبر).',
        phase: 'nahwu',
        enemies: ['mubtada_mimic', 'khobar_knight'],
        requiredLevel: 11,
    },
    {
        id: 7,
        name: 'Fortress of Fi\'liyah',
        nameAr: 'قلعة الفعلية',
        description: 'Menguasai Kalimat Verbal (الفعل والفاعل).',
        phase: 'nahwu',
        enemies: ['fiil_fiend', 'fail_phantom'],
        requiredLevel: 13,
    },
    {
        id: 8,
        name: 'Bridge of Al-Af\'al',
        nameAr: 'جسر الأفعال',
        description: 'Memahami 3 kondisi kata kerja (الماضي، المضارع، الأمر).',
        phase: 'nahwu',
        enemies: ['madhi_mage', 'mudhari_monster', 'amr_assassin'],
        requiredLevel: 15,
    },
    {
        id: 9,
        name: 'Mountains of Marfu\'at',
        nameAr: 'جبال المرفوعات',
        description: '7 jabatan kata benda yang dibaca Rafa (المرفوعات).',
        phase: 'nahwu',
        enemies: ['fail_guardian', 'naibul_nightmare'],
        requiredLevel: 17,
    },
    {
        id: 10,
        name: 'Valley of Mansubat',
        nameAr: 'وادي المنصوبات',
        description: '15 jabatan kata benda yang dibaca Nashab (المنصوبات).',
        phase: 'nahwu',
        enemies: ['mafool_monster', 'hal_hunter'],
        requiredLevel: 19,
    },
    {
        id: 11,
        name: 'Caves of Makhfudzat',
        nameAr: 'كهوف المخفوضات',
        description: '3 jabatan kata benda yang dibaca Jar (المخفوضات).',
        phase: 'nahwu',
        enemies: ['jar_jinn', 'idhafa_elemental'],
        requiredLevel: 21,
    },
    {
        id: 12,
        name: 'Kalimat Sederhana',
        nameAr: 'الجُمْلَةُ البَسِيطَة',
        description: 'Latihan I\'rab dasar: Jumlah Ismiyah dan Fi\'liyah sederhana.',
        phase: 'nahwu',
        enemies: ['harakat_ghost', 'syakal_slime'],
        requiredLevel: 23,
    },
    {
        id: 13,
        name: 'Kalimat Kompleks',
        nameAr: 'الجُمْلَةُ المُرَكَّبَة',
        description: 'Kalimat lebih panjang dengan amil, huruf jar, dan struktur kompleks.',
        phase: 'nahwu',
        enemies: ['amil_mage', 'huruf_horror'],
        requiredLevel: 25,
    },
    {
        id: 14,
        name: 'Multi-Kalimat',
        nameAr: 'الجُمَل المُتَعَدِّدَة',
        description: 'Paragraf pendek dengan beberapa kalimat yang saling terkait.',
        phase: 'nahwu',
        enemies: ['paragraph_phantom', 'irab_overlord'],
        requiredLevel: 27,
    },
    // Chapter 15 removed - content moved to Guardian of Echoes boss battle
];
