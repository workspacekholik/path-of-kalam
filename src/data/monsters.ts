
export interface Monster {
    id: string;
    name: string;
    nameAr: string;
    image: string;
    hueRotate: number; // 0-360 degrees for color variation
    scale?: number;
}

export const monsters: Record<string, Monster> = {
    // PHASE 0: TUTORIAL
    'unknown_shadow': {
        id: 'unknown_shadow',
        name: 'Unknown Shadow',
        nameAr: 'ظِلٌّ مَجْهُول',
        image: '/characters/monster_shadow.png', // Assuming this asset exists or using placeholder
        hueRotate: 0,
        scale: 0.9
    },

    // PHASE 1: SOROF (Basic Forms)
    'dhamir_ghost': {
        id: 'dhamir_ghost',
        name: 'Dhamir Ghost',
        nameAr: 'شَبَحُ الضَّمَائِر',
        image: '/characters/monster_ghost.png',
        hueRotate: 0,
    },
    'pronoun_phantom': {
        id: 'pronoun_phantom',
        name: 'Pronoun Phantom',
        nameAr: 'طَيْفُ الضَّمِير',
        image: '/characters/monster_ghost.png',
        hueRotate: 280, // Pink/Purple
    },
    'tasrif_slime': {
        id: 'tasrif_slime',
        name: 'Tasrif Slime',
        nameAr: 'هُلَامُ التَّصْرِيف',
        image: '/characters/monster_slime.png',
        hueRotate: 0,
        scale: 0.9
    },
    'verb_shifter': {
        id: 'verb_shifter',
        name: 'Verb Shifter',
        nameAr: 'مُتَحَوِّلُ الْأَفْعَال',
        image: '/characters/monster_slime.png',
        hueRotate: 200, // Blue Slime
    },
    'root_golem': {
        id: 'root_golem',
        name: 'Root Golem',
        nameAr: 'عِمْلَاقُ الْجَذْر',
        image: '/characters/monster_golem.png', // Keep basic golem for Root
        hueRotate: 30,
    },
    'wazan_warrior': {
        id: 'wazan_warrior',
        name: 'Wazan Warrior',
        nameAr: 'مُحَارِبُ الْوَزْن',
        image: '/characters/monster_warrior.png',
        hueRotate: 0,
    },

    // PHASE 2: NAHWU (Sentence Structure)
    'kalam_crawler': {
        id: 'kalam_crawler',
        name: 'Kalam Crawler',
        nameAr: 'زَاحِفُ الْكَلَام',
        image: '/characters/monster_crawler.png',
        hueRotate: 0,
    },
    'speech_specter': {
        id: 'speech_specter',
        name: 'Speech Specter',
        nameAr: 'طَيْفُ الْكَلَام',
        image: '/characters/monster_specter.png',
        hueRotate: 0,
    },
    'irab_imp': {
        id: 'irab_imp',
        name: 'I\'rab Imp',
        nameAr: 'عِفْرِيتُ الْإِعْرَاب',
        image: '/characters/monster_imp.png',
        hueRotate: 300, // Magenta
        scale: 0.8
    },
    'harakat_horror': {
        id: 'harakat_horror',
        name: 'Harakat Horror',
        nameAr: 'رُعْبُ الْحَرَكَات',
        image: '/characters/monster_imp.png',
        hueRotate: 0, // Red Imp
    },
    'mubtada_mimic': {
        id: 'mubtada_mimic',
        name: 'Mubtada Mimic',
        nameAr: 'مُحَاكِي الْمُبْتَدَأ',
        image: '/characters/monster_mimic.png',
        hueRotate: 0,
    },
    'khobar_knight': {
        id: 'khobar_knight',
        name: 'Khobar Knight',
        nameAr: 'فَارِسُ الْخَبَر',
        image: '/characters/monster_knight.png',
        hueRotate: 0,
    },
    'fiil_fiend': {
        id: 'fiil_fiend',
        name: 'Fi\'il Fiend',
        nameAr: 'شَيْطَانُ الْفِعْل',
        image: '/characters/monster_fiend.png',
        hueRotate: 0,
    },
    'fail_phantom': {
        id: 'fail_phantom',
        name: 'Fa\'il Phantom',
        nameAr: 'طَيْفُ الْفَاعِل',
        image: '/characters/monster_ghost.png',
        hueRotate: 190, // Cyan Ghost
    },
    'madhi_mage': {
        id: 'madhi_mage',
        name: 'Madhi Mage',
        nameAr: 'سَاحِرُ الْمَاضِي',
        image: '/characters/monster_mage.png',
        hueRotate: 0,
    },
    'mudhari_monster': {
        id: 'mudhari_monster',
        name: 'Mudhari Monster',
        nameAr: 'وَحْشُ الْمُضَارِع',
        image: '/characters/monster_fiend.png',
        hueRotate: 100, // Green Fiend
    },
    'amr_assassin': {
        id: 'amr_assassin',
        name: 'Amr Assassin',
        nameAr: 'قَاتِلُ الْأَمْر',
        image: '/characters/monster_assassin.png',
        hueRotate: 0,
    },
    'fail_guardian': {
        id: 'fail_guardian',
        name: 'Fa\'il Guardian',
        nameAr: 'حَارِسُ الْفَاعِل',
        image: '/characters/monster_guardian.png',
        hueRotate: 0,
    },
    'naibul_nightmare': {
        id: 'naibul_nightmare',
        name: 'Na\'ibul Nightmare',
        nameAr: 'كَابُوسُ نَائِبِ الْفَاعِل',
        image: '/characters/monster_ghost.png',
        hueRotate: 20, // Dark Orange Ghost
    },
    'mafool_monster': {
        id: 'mafool_monster',
        name: 'Maf\'ool Monster',
        nameAr: 'وَحْشُ الْمَفْعُول',
        image: '/characters/monster_slime.png',
        hueRotate: 150, // Teal Slime
    },
    'hal_hunter': {
        id: 'hal_hunter',
        name: 'Hal Hunter',
        nameAr: 'صَيَّادُ الْحَال',
        image: '/characters/monster_assassin.png',
        hueRotate: 200, // Blue Assassin
    },
    'jar_jinn': {
        id: 'jar_jinn',
        name: 'Jar Jinn',
        nameAr: 'جِنُّ الْجَرّ',
        image: '/characters/monster_jinn.png',
        hueRotate: 0,
    },
    'idhafa_elemental': {
        id: 'idhafa_elemental',
        name: 'Idhafa Elemental',
        nameAr: 'عُنْصُرُ الْإِضَافَة',
        image: '/characters/monster_elemental.png',
        hueRotate: 0,
    },
    'amil_archon': {
        id: 'amil_archon',
        name: 'Amil Archon',
        nameAr: 'أَرْكُونُ الْعَوَامِل',
        image: '/characters/boss_amil.png', // Re-use boss sprite for Archon but maybe shift hue
        hueRotate: 320, // Magenta
        scale: 1.0
    },
    'lafzi_legion': {
        id: 'lafzi_legion',
        name: 'Lafzi Legion',
        nameAr: 'فَيْلَقُ اللَّفْظِي',
        image: '/characters/monster_warrior.png',
        hueRotate: 10, // Deep Red Warrior
    }
};

export const getMonsterById = (id: string): Monster | null => {
    return monsters[id] || null;
};
