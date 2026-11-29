export type StoryStepType = 'dialogue' | 'quiz' | 'battle' | 'boss' | 'reading' | 'harakat';

export interface DialogueFrame {
    id: string;
    speaker: 'Seeker' | 'Master Kalam' | 'Unknown' | 'Villager' | 'System' | 'Boss';
    text: string;
    emotion?: 'neutral' | 'happy' | 'angry' | 'shocked' | 'thinking';
    visual?: string; // Path to background or char image
}

export interface StoryStep {
    id: string;
    type: StoryStepType;
    dialogueFrames?: DialogueFrame[]; // For dialogue type
    quizType?: 'identify' | 'construct' | 'reading'; // For quiz type
    quizCount?: number;
    battleEnemyId?: string; // For battle type
    nextStepId?: string;
}

export interface Mission {
    id: string;
    chapterId: number; // 0 for Tutorial
    title: string;
    description: string;
    steps: StoryStep[];
    rewards: {
        xp: number;
        gold: number;
        items?: string[];
        proficiencyBonus?: number;
    };
    prerequisiteMissionId?: string;
}

// Shown when the next chapter stays locked because the player's level is
// too low (unlockChapter refuses). Tells them to grind earlier chapters.
export const GRIND_DIALOGUE_STEP: StoryStep = {
    id: 'grind_msg',
    type: 'dialogue',
    dialogueFrames: [
        {
            id: 'g1',
            speaker: 'Master Kalam',
            text: 'Kerja bagus! Tapi perjalanan di depan semakin berat.',
            emotion: 'thinking'
        },
        {
            id: 'g2',
            speaker: 'Master Kalam',
            text: 'Levelmu belum cukup untuk Chapter berikutnya. Latih dirimu dengan mengulang babak sebelumnya!',
            emotion: 'neutral'
        },
        {
            id: 'g3',
            speaker: 'System',
            text: 'Tip: Mainkan ulang Chapter sebelumnya (Arcade Mode) untuk mendapatkan XP.',
            emotion: 'neutral'
        }
    ]
};

export const storyMissions: Mission[] = [
    // === PHASE 0: TUTORIAL ===
    {
        id: 'tut_01',
        chapterId: 0,
        title: 'Gerbang Hikmah',
        description: 'Bangun dari tidur panjang dan temukan takdirmu.',
        rewards: { xp: 25, gold: 0, proficiencyBonus: 100 },
        steps: [
            {
                id: 'step_01',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Unknown', text: '...Bangunlah...', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Unknown', text: 'Dunia ini membutuhkan suaramu kembali.', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Seeker', text: '(Membuka mata) Di mana ini? Reruntuhan perpustakaan...', emotion: 'shocked' },
                    { id: 'd4', speaker: 'System', text: 'Di depanmu ada sebuah Kitab Tua yang melayang. Sentuhlah.', emotion: 'neutral' }
                ],
                nextStepId: 'step_02'
            },
            {
                id: 'step_02',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Ah, akhirnya! Seseorang yang bisa melihatku.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Buku yang bisa bicara?!', emotion: 'shocked' },
                    { id: 'd7', speaker: 'Seeker', text: 'Aku... bahkan tak berani mengucapkan satu kata. Bagaimana kalau aku salah?', emotion: 'thinking' },
                    { id: 'd8', speaker: 'Master Kalam', text: 'Kalau begitu, ucapkan satu kata saja. Yang salah pun tetap kata.', emotion: 'neutral' },
                    { id: 'd9', speaker: 'Master Kalam', text: 'Aku Kalam. Penjaga ilmu yang terlupakan. Kau tampak bingung, anak muda. Tapi aku merasakan bakat dalam dirimu.', emotion: 'thinking' },
                    { id: 'd10', speaker: 'Master Kalam', text: 'Dunia sedang membisu. "Al-Samt" telah mencuri makna dari setiap kata. Kita harus merebutnya kembali.', emotion: 'neutral' },
                    { id: 'd11', speaker: 'Master Kalam', text: 'Lihat batu itu. Itu bukan sekadar batu. Dalam bahasa Arab, itu adalah ISIM (Kata Benda). Mari kita mulai pelajaran pertama.', emotion: 'happy' }
                ],
                nextStepId: 'step_03'
            },
            {
                id: 'step_03',
                type: 'quiz', // Simple identifying quiz
                quizType: 'identify',
                quizCount: 3,
                nextStepId: 'step_04'
            },
            {
                id: 'step_04',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd10', speaker: 'Master Kalam', text: 'Bagus! Kau cepat belajar. Ambil Kitab ini. Di dalamnya tersimpan rahasia Dhamir yang akan membantumu dalam perjalanan.', emotion: 'happy' },
                    { id: 'd11', speaker: 'System', text: 'Mendapatkan Item: Kitab Dhamir (Baca di Peta)', emotion: 'neutral' },
                    { id: 'd12', speaker: 'Seeker', text: 'Kitab ini... terasa hangat. Seperti ia mengenalku.', emotion: 'thinking' }
                ],
                nextStepId: 'step_05'
            },
            {
                id: 'step_05',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd14', speaker: 'Master Kalam', text: 'Ingat: sebelum melawan musuh kuat, baca dulu Kitabnya. Ilmu yang kau pelajari adalah senjatamu yang sebenarnya!', emotion: 'angry' },
                    { id: 'd15', speaker: 'Seeker', text: 'Dimengerti, Master. Baca Kitab dulu, baru berhadapan dengan musuh kuat.', emotion: 'happy' }
                ]
            }
        ]
    },

    // === PHASE 0: TUTORIAL BOSS ===
    {
        id: 'tut_02', // Renamed from ch1_02
        chapterId: 0, // Tutorial Chapter
        title: 'Bayangan Ganda',
        description: 'Kalahkan Penjaga Lembah yang mencoba menghapusmu.',
        prerequisiteMissionId: 'tut_01',
        rewards: { xp: 50, gold: 50, proficiencyBonus: 70, items: ['kitab_1'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'KAU... TIDAK... NYATA...', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Dia menyerupaiku!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Itu Al-Lahnu! Dia ingin menghapus eksistensimu. Tunjukkan padanya siapa kita sebenarnya!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'doppelganger', // Refers to boss ID
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Eeergh... Ba... Bagaimana mungkin? Aku adalah cerminmu...', emotion: 'angry' },
                    { id: 'd5', speaker: 'Seeker', text: 'Kau hanya pantulan kosong. Kau tidak memiliki "Isim" (Nama) sendiri.', emotion: 'angry' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Hantam dia! Sekali lagi!', emotion: 'angry' },
                    { id: 'd7', speaker: 'System', text: '*Doppelganger hancur menjadi serpihan huruf yang berterbangan*', emotion: 'neutral' },
                    { id: 'd8', speaker: 'Master Kalam', text: 'Kerja bagus, muridku! Kau telah membuktikan keberadaanmu (Wujud). Lembah ini aman dari pengaruh Al-Samt.', emotion: 'happy' },
                    { id: 'd9', speaker: 'Seeker', text: 'Al-Samt... Siapa sebenarnya mereka, Master?', emotion: 'thinking' },
                    { id: 'd10', speaker: 'Master Kalam', text: 'Mereka adalah entitas yang membenci makna. Bagi mereka, kata-kata adalah kekacauan. Mereka ingin dunia ini bisu, tertib dalam keheningan abadi.', emotion: 'neutral' },
                    { id: 'd11', speaker: 'Master Kalam', text: 'Tapi bahasa adalah kehidupan! Tanpa kata, kita tidak ada. Lembah Dhamir menanti di depan.', emotion: 'happy' }
                ]
            }
        ]
    },

    // === PHASE 1: CHAPTER 1 (DHAMIR) ===
    {
        id: 'ch1_01',
        chapterId: 1,
        title: 'Lembah Cermin',
        description: 'Identitas yang hilang. Pelajari Huwa, Huma, Hum.',
        prerequisiteMissionId: 'tut_02',
        rewards: { xp: 40, gold: 25, proficiencyBonus: 30 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Selamat datang di Lembah Dhamir. Lihatlah penduduk di sini.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Villager', text: 'Si... Siapa aku? Apakah aku... Dia? Kamu?', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Kasihan. Mereka kehilangan Kata Ganti (Dhamir). Tanpa itu, mereka lupa siapa diri mereka.', emotion: 'angry' },
                    { id: 'd4', speaker: 'Seeker', text: 'Dia bahkan tidak tahu harus memanggil dirinya apa. "Dia"... atau "Kamu"?', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Coba sebut "Huwa" — Dia, laki-laki. Lihat apa yang terjadi.', emotion: 'neutral' },
                    { id: 'd6', speaker: 'Villager', text: 'Huwa... Aku... Huwa!', emotion: 'happy' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Satu kata itu mengembalikannya. Kalau perempuan, katanya "Hiya".', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Specific Dhamir questions
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Villager', text: 'Ah! Kami ingat sekarang! Kami adalah... HUWA! Para Guru!', emotion: 'happy' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Kerja bagus, Seeker. Satu jiwa terselamatkan. Tapi masih banyak lagi yang butuh bantuanmu. Selamatkan mereka lagi!', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 1 BOSS: LEGIUN CERMIN ===
    {
        id: 'ch1_02',
        chapterId: 1,
        title: 'Bayangan yang Membelah',
        description: 'Hadapi Legiun Cermin dan beri nama setiap bayangannya.',
        prerequisiteMissionId: 'ch1_01',
        rewards: { xp: 60, gold: 60, proficiencyBonus: 100, items: ['badge_dhamir'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'KAMI ADALAH SEMUA ORANG! KAMI ADALAH... SIAPA?', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Mereka terus membelah diri! Satu jadi dua, dua jadi empat!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Itu Legiun Cermin! Jangan serang bayangannya — sebut namanya! Yang itu "Huwa"!', emotion: 'angry' },
                    { id: 'd4', speaker: 'Boss', text: 'HUWA... HUMA... HUM... KAMI TAK PUNYA NAMA!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_dhamir',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Boss', text: 'Huwa... Huma... Hum... Kami... akhirnya punya nama...', emotion: 'thinking' },
                    { id: 'd6', speaker: 'System', text: '*Bayangan-bayangan itu menyatu kembali menjadi satu cermin jernih*', emotion: 'neutral' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Kau memberi mereka identitas! Itulah kekuatan Dhamir.', emotion: 'happy' },
                    { id: 'd8', speaker: 'Seeker', text: 'Jadi kata ganti bukan sekadar hafalan...', emotion: 'thinking' },
                    { id: 'd9', speaker: 'Master Kalam', text: 'Tepat. Tanpa Dhamir, kita tak tahu siapa bicara pada siapa. Di depan sana, Ladang Kata menanti — di sana kata kerja berubah bentuk mengikuti pelakunya!', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 2: LUGHAWI FIELDS ===
    {
        id: 'ch2_01',
        chapterId: 2,
        title: 'Ladang Kata',
        description: 'Tanaman di sini berubah bentuk sesuai musim... dan subjek.',
        prerequisiteMissionId: 'ch1_02',
        rewards: { xp: 50, gold: 40, proficiencyBonus: 30 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Di sini, kata kerja tumbuh subur. Tapi hati-hati, mereka sensitif terhadap siapa yang melakukannya.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Seeker', text: 'Tunggu — barusan kudengar "Kataba" dari sini, dan "Katabuu" dari ladang sebelah!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Itu dia. Pelakunya beda, bentuknya ikut beda. Namanya Tashrif Lughawi.', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'construct',
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Master Kalam', text: 'Kau mulai paham iramanya. Lanjutkan perjalananmu.', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 2 BOSS: RAJA KONJUGASI ===
    {
        id: 'ch2_02',
        chapterId: 2,
        title: 'Raja yang Berganti Wajah',
        description: 'Kunci pola Raja Konjugasi sebelum dia berubah lagi.',
        prerequisiteMissionId: 'ch2_01',
        rewards: { xp: 80, gold: 80, proficiencyBonus: 100, items: ['badge_lughawi'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'AKU MENULIS! ATAU MEREKA YANG MENULIS? AKU... KAMI... KAMU?', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Bentuknya berubah-ubah! Baru saja dia berkata "Kataba", sekarang "Katabuu"!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Itu Raja Konjugasi! Wajahnya berubah mengikuti siapa yang bicara. Ana, Nahnu, Anta, Hum — tiap orang, satu bentuk!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_lughawi',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Kataba... Katabuu... Katabna... Polaku... terkunci...', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau mengunci tashrifnya! Sekarang dia hanya punya satu bentuk — bentuk yang kau perintahkan.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Tashrif Lughawi ternyata seperti ini rasanya.', emotion: 'happy' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Bagus. Tapi ini baru perubahan mengikuti subjek. Di Istilahi Forge, satu kata bisa menjadi sepuluh bentuk berbeda!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 3: ISTILAHI FORGE ===
    {
        id: 'ch3_01',
        chapterId: 3,
        title: 'Pandai Besi Wazan',
        description: 'Tempa kata dasarmu menjadi 10 bentuk kekuatan.',
        prerequisiteMissionId: 'ch2_02',
        rewards: { xp: 60, gold: 50, proficiencyBonus: 40 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Selamat datang di Istilahi Forge. Di sini, satu kata bisa menjadi sepuluh senjata berbeda.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Seeker', text: 'Sepuluh? Banyak sekali.', emotion: 'shocked' },
                    { id: 'd3', speaker: 'System', text: '*Palu menghantam besi panas — satu kata dasar terbelah menjadi sepuluh bentuk*', emotion: 'neutral' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Fa\'ala, Yaf\'ulu, Fa\'lan... Satu akar, sepuluh bentuk. Itulah Wazan.', emotion: 'neutral' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify',
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Master Kalam', text: 'Hati-hati! Sepertinya penguasa tempat ini tidak suka ada tamu.', emotion: 'shocked' }
                ]
            }
        ]
    },
    {
        id: 'ch3_02',
        chapterId: 3,
        title: 'Ujian Perubahan',
        description: 'Hadapi Sang Pengubah Bentuk, Al-Wazan.',
        prerequisiteMissionId: 'ch3_01',
        rewards: { xp: 100, gold: 100, proficiencyBonus: 100, items: ['scroll_wazan'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'SIAPA YANG BERANI MENGUBAH BENTUK TANPA IZINKU?', emotion: 'angry' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Itu Al-Wazan! Dia akan mengujimu dengan perubahan cepat. Fokus!', emotion: 'neutral' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_sorof',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd3', speaker: 'Boss', text: 'Grrr... Pola... Polaku... Hancur...', emotion: 'shocked' },
                    { id: 'd4', speaker: 'System', text: '*Al-Wazan terjatuh, tubuhnya yang cair mulai memadat menjadi bentuk asli*', emotion: 'neutral' },
                    { id: 'd5', speaker: 'Seeker', text: 'Dia tidak bisa berubah lagi?', emotion: 'thinking' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Kau telah mengunci strukturnya. Dia kini hanyalah kata dasar yang tunduk padamu.', emotion: 'happy' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Luar biasa! Fase Sorof selesai — kau kini bisa membentuk kata sesuka hatimu.', emotion: 'happy' },
                    { id: 'd8', speaker: 'Seeker', text: 'Apakah ini akhirnya? Aku merasa sudah cukup kuat.', emotion: 'happy' },
                    { id: 'd9', speaker: 'Master Kalam', text: 'Belum, anak muda. Membentuk kata hanyalah persiapan. Tantangan sesungguhnya adalah menyusunnya menjadi "Kalam" (Kalimat).', emotion: 'neutral' },
                    { id: 'd10', speaker: 'Master Kalam', text: 'Di depan sana, hukum Rimba I\'rab menanti. Dimana akhir kata bisa berubah hanya karena posisinya bergeser sedikit saja. Bersiaplah!', emotion: 'angry' }
                ]
            }
        ]
    },

    // === PHASE 2: NAHWU (SYNTAX) ===

    // === CHAPTER 4: VILLAGE OF KALAM ===
    {
        id: 'ch4_01',
        chapterId: 4,
        title: 'Tiga Pilar Kalam',
        description: 'Untuk menyusun kalimat, kau butuh tiga jenis batu bata.',
        prerequisiteMissionId: 'ch3_02',
        rewards: { xp: 60, gold: 50, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Selamat datang di Dunia Nahwu. Di sini kita tidak lagi bicara soal membentuk kata, tapi menyusunnya.', emotion: 'happy' },
                    { id: 'd2', speaker: 'Villager', text: 'Batu ini namanya "baitun". Yang ini "kataba" — ia bergerak! Dan yang ini "fii" — ia hanya menunjuk!', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Seeker', text: 'Jadi yang satu nama, satu kerja, satu... penunjuk?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Tepat. Isim, Fi\'il, Harf. Hanya tiga bata untuk semua kalimat.', emotion: 'neutral' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Sederhana, tapi kombinasinya tak terbatas. Buktikan kau bisa membedakannya.', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Sort Isim, Fi'il, Harf
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Bagus. Pondasimu kuat. Sekarang kita masuk ke hutan yang aturan mainnya berubah-ubah.', emotion: 'neutral' },
                    { id: 'd6', speaker: 'Unknown', text: '...Kau menyusun kalimat... Aku menunggu satu kata yang salah tempat...', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 4 BOSS: TIGA PILAR RAKSASA ===
    {
        id: 'ch4_02',
        chapterId: 4,
        title: 'Ujian Tiga Pilar',
        description: 'Runtuhkan Tiga Pilar Raksasa dengan mengenali jenis kata.',
        prerequisiteMissionId: 'ch4_01',
        rewards: { xp: 110, gold: 110, proficiencyBonus: 100, items: ['badge_kalam'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'TIGA PILAR! TIGA BADAN! TAK ADA YANG LEWAT TANPA IZIN KAMI!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Raksasa berkepala tiga?! Atau... tiga badan dalam satu tubuh?', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Bukan tiga kepala — tiga pilar! Sebut jenis tiap kata yang dia lempar, dan pertahanannya runtuh!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_kalam',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Isim... Fi\'il... Harf... Pilar kami... runtuh...', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Hebat! Kau membedakan ketiganya tanpa ragu.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Jadi semua kalimat hanya tersusun dari tiga jenis kata ini?', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Benar. Dan sekarang kau masuk Hutan I\'rab — di sana, akhir kata berubah-ubah mengikuti jabatannya!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 5: FOREST OF I'RAB ===
    {
        id: 'ch5_01',
        chapterId: 5,
        title: 'Hukum Rimba I\'rab',
        description: 'Akhir kata berubah bukan karena magic, tapi karena posisi.',
        prerequisiteMissionId: 'ch4_02',
        rewards: { xp: 70, gold: 60, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Lihat ekor monster-monster itu? Bergerak-gerak kan? Itu I\'rab.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Seeker', text: 'Ekornya berubah! Tadi "u", sekarang "a"...', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Dhommah, Fathah, Kasrah, Sukun. Ujung kata berubah karena jabatannya berubah.', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Seeker', text: 'Jadi aku harus memperhatikan bagian belakang mereka?', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Selalu. Jangan lengah!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Identify Harakat status
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau selamat dari hutan ini. Tapi ingat, perubahan ini akan terus menghantuimu sampai akhir perjalanan.', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 5 BOSS: SANG PENGUBAH UJUNG ===
    {
        id: 'ch5_02',
        chapterId: 5,
        title: 'Ekor yang Menipu',
        description: 'Kunci harakat akhir Sang Pengubah Ujung.',
        prerequisiteMissionId: 'ch5_01',
        rewards: { xp: 120, gold: 120, proficiencyBonus: 100, items: ['badge_irab'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'DHOMMAH! FATHAH! KASRAH! SUKUN! TEBAK AKHIRKU, JIKA KAU BISA!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Akhir katanya berubah terus! Baru saja ber-dhommah, sekarang ber-fathah!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Baca ujungnya! Rafa, Nashab, Jar, Jazm — ujung kata itu memberitahu jabatannya!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_irab',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Ujungku... terkunci... Tak bisa berubah lagi...', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau menguncinya! Sekarang akhir katanya tunduk pada aturan.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Jadi I\'rab itu bukan hafalan, tapi membaca posisi kata?', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Tepat sekali! Di Dataran Ismiyah, kau akan bertemu pasangan yang tak terpisahkan: Mubtada dan Khobar!', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 6: PLAINS OF ISMIYAH ===
    {
        id: 'ch6_01',
        chapterId: 6,
        title: 'Kabar dari Mubtada',
        description: 'Setiap permulaan (Mubtada) pasti butuh kabar (Khobar).',
        prerequisiteMissionId: 'ch5_02',
        rewards: { xp: 80, gold: 75, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Kita di dataran luas Ismiyah. Dengar...', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Villager', text: 'Zaidun... Zaidun...', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Seeker', text: 'Dia menunggu Khobar?', emotion: 'shocked' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Tepat. Mubtada tanpa Khobar itu kalimat yang menggantung. Beri dia kabar — "Qaaimun"!', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'construct', // Match Mubtada to Khobar
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd6', speaker: 'Villager', text: 'Zaidun Qaaimun (Zaid Berdiri)! Terima kasih!', emotion: 'happy' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Mubtada dan Khobar — keduanya Rafa. Begitu kabar datang, kalimatnya utuh. Lanjut ke benteng!', emotion: 'neutral' },
                    { id: 'd8', speaker: 'Unknown', text: '...Mubtada tanpa Khobar... seperti kau tanpa suara... Menggantung... selamanya...', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 6 BOSS: KEMBAR MUBTADA-KHOBAR ===
    {
        id: 'ch6_02',
        chapterId: 6,
        title: 'Pasangan yang Tak Terpisah',
        description: 'Satukan Mubtada dan Khobar, dan kembar itu akan tunduk.',
        prerequisiteMissionId: 'ch6_01',
        rewards: { xp: 130, gold: 130, proficiencyBonus: 100, items: ['badge_ismiyah'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'KAMI BERDUA! TAK BISA DIPISAH! TAK BISA DIKALAHKAN SENDIRI-SENDIRI!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Mereka menempel terus! Yang satu diam, yang satu bicara...', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Mubtada menunggu kabar, Khobar memberi kabar. Serang keduanya sekaligus — jangan satu-satu!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_ismiyah',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Zaidun... Qaaimun... Kami... akhirnya lengkap...', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Lihat! Begitu kau memberi Khobar pada Mubtada, kalimatnya menjadi utuh. Keduanya Rafa — itulah yang mengikat mereka.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Jadi kalimat Ismiyah itu seperti pertanyaan yang butuh jawaban?', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Indah sekali perumpamaanmu! Sekarang ke Benteng Fi\'liyah — di sana, setiap perbuatan pasti punya pelaku!', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 7: FORTRESS OF FI'LIYAH ===
    {
        id: 'ch7_01',
        chapterId: 7,
        title: 'Benteng Aksi',
        description: 'Tidak ada perbuatan (Fi\'il) tanpa pelaku (Fa\'il).',
        prerequisiteMissionId: 'ch6_02',
        rewards: { xp: 90, gold: 85, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Ini wilayah para pejuang. Kalimat Fi\'liyah dimulai dengan Kata Kerja.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Villager', text: '"Kataba!"... tapi siapa yang menulis? Tak ada yang menjawab!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Seeker', text: 'Perbuatannya ada, pelakunya tidak kelihatan?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Pasti ada. Setelah Fi\'il, selalu ada Fa\'il — kadang bersembunyi di dalam kata itu. Namanya Mustatir.', emotion: 'neutral' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Cari dia!', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Find the Fa'il
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Benteng berhasil ditembus. Kau semakin mahir membaca peta kalimat.', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 7 BOSS: PANGLIMA FI'IL ===
    {
        id: 'ch7_02',
        chapterId: 7,
        title: 'Pelaku yang Bersembunyi',
        description: 'Temukan Fa\'il yang bersembunyi di dalam kata kerja.',
        prerequisiteMissionId: 'ch7_01',
        rewards: { xp: 140, gold: 140, proficiencyBonus: 100, items: ['badge_filiyah'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'AKU BERPERANG! TAPI DI MANA PELAKUKU? CARI DIA JIKA KAU MAMPU!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Aku tidak melihat pelakunya! Dia bertarung sendirian?', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Dia bersembunyi di dalam kata kerja itu! Mustatir! Serang kata kerjanya — pelakunya pasti keluar!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_filiyah',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Fa\'ilku... ketahuan... Aku tak bisa bersembunyi lagi...', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau menemukannya! Bahkan yang bersembunyi pun tetap ada — Fa\'il itu Rafa, selalu.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Bahkan kalau tidak kelihatan?', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Bahkan kalau tidak kelihatan. Di Jembatan Waktu, kau akan belajar tiga wajah kata kerja!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 8: BRIDGE OF AL-AF'AL ===
    {
        id: 'ch8_01',
        chapterId: 8,
        title: 'Jembatan Waktu',
        description: 'Tiga waktu kata kerja: Masa Lalu, Masa Kini, dan Perintah.',
        prerequisiteMissionId: 'ch7_02',
        rewards: { xp: 100, gold: 100, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Di jembatan ini, waktu terbagi tiga.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Villager', text: '"Kataba" — sudah lewat. Tak bisa diubah lagi.', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Villager', text: '"Yaktubu" — masih berjalan. Bentuknya bisa berubah!', emotion: 'happy' },
                    { id: 'd4', speaker: 'Villager', text: '"Uktub!" — kerjakan! Sekarang!', emotion: 'angry' },
                    { id: 'd5', speaker: 'Seeker', text: 'Masa lalu, masa kini, perintah... tiga wajah satu kata kerja?', emotion: 'thinking' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Madhi yang keras, Mudhari yang lentur, Amr yang tegas. Itulah Jembatan Waktu.', emotion: 'neutral' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Match verb to time
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau sudah menguasai waktu. Kita mendaki gunung sekarang!', emotion: 'happy' },
                    { id: 'd6', speaker: 'Unknown', text: '...Waktu pun bisa kubekukan... dan kata-katamu membatu bersamanya...', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 8 BOSS: PENJAGA TIGA WAKTU ===
    {
        id: 'ch8_02',
        chapterId: 8,
        title: 'Tiga Wajah Waktu',
        description: 'Kenali Madhi, Mudhari, dan Amr dalam satu tubuh.',
        prerequisiteMissionId: 'ch8_01',
        rewards: { xp: 150, gold: 150, proficiencyBonus: 100, items: ['badge_afal'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'MASA LALU! MASA KINI! PERINTAH! AKU ADALAH KETIGANYA SEKALIGUS!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Tiga wajah dalam satu tubuh... Yang satu membatu, yang satu lentur...', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Lihat wajahnya! Yang membatu itu Madhi, yang lentur itu Mudhari, yang memerintah itu Amr. Kenali waktunya!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_afal',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Madhi... Mudhari... Amr... Waktuku... berhenti...', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau menguasai waktu! Sekarang kata kerja tunduk padamu.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Rasanya seperti memegang jam pasir raksasa.', emotion: 'happy' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Dan di Puncak Marfu\'at, tujuh jabatan mulia menantimu!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 9: MOUNTAINS OF MARFU'AT ===
    {
        id: 'ch9_01',
        chapterId: 9,
        title: 'Puncak Kemuliaan',
        description: 'Mendakilah menuju posisi-posisi tinggi (Rafa).',
        prerequisiteMissionId: 'ch8_02',
        rewards: { xp: 110, gold: 110, proficiencyBonus: 60 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Ini adalah Jibalul Marfu\'at. Gunung-gunung yang Tinggi (Rafa).', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Seeker', text: 'Gunung-gunung ini... puncaknya semua ber-dhommah?', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Fa\'il, Mubtada, Khobar — jabatan tinggi, semuanya Rafa.', emotion: 'happy' },
                    { id: 'd4', speaker: 'Seeker', text: 'Siapa yang paling tinggi?', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Semua sama mulianya. Tugasmu adalah mengenali mereka di tengah keramaian kalimat.', emotion: 'neutral' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Identify Marfu nouns
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Pemandangan dari atas indah bukan? Tapi kita harus turun ke lembah.', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 9 BOSS: RAKSASA TUJUH PANJI ===
    {
        id: 'ch9_02',
        chapterId: 9,
        title: 'Tujuh Panji Rafa',
        description: 'Jatuhkan ketujuh panji Raksasa Marfu\'at.',
        prerequisiteMissionId: 'ch9_01',
        rewards: { xp: 160, gold: 160, proficiencyBonus: 100, items: ['badge_marfu'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'TUJUH PANJI! TUJUH JABATAN! SEMUANYA RAFA! SEMUANYA MULIA!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Besar sekali... Tujuh panji berkibar di punggungnya!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Fa\'il, Mubtada, Khobar, Naibul Fa\'il... semuanya Rafa dengan Dhommah. Jatuhkan panjinya satu per satu!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_marfu',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Panjiku... jatuh satu per satu... Tapi kemuliaan... tetap...', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau mengenali semua jabatan Rafa! Gunung ini kini menjadi milikmu.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Ternyata Rafa bukan sekadar dhommah di akhir kata.', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Benar. Rafa adalah kehormatan sebuah jabatan. Sekarang turun ke Lembah Manshubat — lima belas jabatan menantimu di bawah sana!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 10: VALLEY OF MANSUBAT ===
    {
        id: 'ch10_01',
        chapterId: 10,
        title: 'Lembah Objektif',
        description: 'Turun ke lembah objek (Nashab) yang penuh detail.',
        prerequisiteMissionId: 'ch9_02',
        rewards: { xp: 120, gold: 125, proficiencyBonus: 60 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Lembah Manshubat. Tempat para Objek (Maf\'ul) dan Keterangan.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Villager', text: 'Di lembah ini semua berakhiran "a"! Waktu, tempat, keadaan — semua Fathah!', emotion: 'happy' },
                    { id: 'd3', speaker: 'Seeker', text: 'Ramai sekali di sini.', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Benar, karena sebuah kalimat butuh banyak detail. Jangan sampai tersesat!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Identify Mansub nouns
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Seeker', text: 'Aku mulai lelah dengan semua aturan ini...', emotion: 'shocked' },
                    { id: 'd6', speaker: 'Seeker', text: 'Rafa, Nashab, Jar... setiap kata punya jabatan, setiap jabatan punya tanda. Kapan aku bisa bicara tanpa menghitung dulu?', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Jujur saja — aku pun dulu begitu. Aturan ini berat karena ia menjaga makna. Tapi lihat: kau sampai sejauh ini bukan karena hafalanmu, melainkan karena kau peduli pada kata-katanya.', emotion: 'neutral' },
                    { id: 'd8', speaker: 'Seeker', text: 'Aku... aku ingin dunia ini bersuara lagi. Bukan karena kau menyuruhku — karena aku yang memilihnya.', emotion: 'happy' },
                    { id: 'd9', speaker: 'Master Kalam', text: 'Kalau begitu, lanjutkan. Gua di depan gelap, tapi kau tidak lagi berjalan buta.', emotion: 'neutral' },
                    { id: 'd10', speaker: 'Unknown', text: '...Lelah itu... milikku... Berhentilah... dan diamlah bersamaku...', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 10 BOSS: RATU LEMBAH NASHAB ===
    {
        id: 'ch10_02',
        chapterId: 10,
        title: 'Mahkota Lima Belas Permata',
        description: 'Hitung semua permata Nashab di mahkota sang Ratu.',
        prerequisiteMissionId: 'ch10_01',
        rewards: { xp: 180, gold: 180, proficiencyBonus: 100, items: ['badge_mansub'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'LIMA BELAS PERMATA! LIMA BELAS ALASAN UNTUK NASHAB! BERANI KAU MENGHITUNGNYA?', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Mahkotanya berkilau... semuanya Fathah!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Setiap permata itu Nashab — Fathah! Hitung semuanya, jangan sampai tertukar dengan Rafa!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_mansub',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Permataku... redup... Tapi lembah ini... tetap indah...', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Luar biasa! Lima belas jabatan Nashab kini kau kuasai.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Lembah ini ramai sekali, Master.', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Karena kalimat butuh detail. Dan di Gua Makhfudzat, hanya sedikit yang boleh masuk!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 11: CAVES OF MAKHFUDZAT ===
    {
        id: 'ch11_01',
        chapterId: 11,
        title: 'Gema Gua Jar',
        description: 'Hanya sedikit yang bisa masuk ke sini (Jar/Kasrah).',
        prerequisiteMissionId: 'ch10_02',
        rewards: { xp: 130, gold: 150, proficiencyBonus: 70 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Gua Makhfudzat. Tempat yang direndahkan (Jar/Kasrah).', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Villager', text: 'Hanya yang dibawa Huruf Jar yang boleh masuk gua ini! Dan yang disandari... "Baitullah" — lihat, "Allah"-nya ber-Kasrah!', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Seeker', text: 'Sandaran?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Rumah Allah. Allah disandari oleh Rumah — maka ia Jar. Dua jalan masuk gua ini: Huruf Jar, dan Mudhaf Ilaih.', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'quiz',
                quizType: 'identify', // Identify Majrur nouns
                quizCount: 5,
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd5', speaker: 'Master Kalam', text: 'Sshh... Ada sesuatu yang besar menjaga pintu keluar.', emotion: 'shocked' }
                ]
            }
        ]
    },
    {
        id: 'ch11_02',
        chapterId: 11,
        title: 'Penjaga Gerbang Nahwu',
        description: 'Kalahkan I\'rab Golem untuk membuktikan pemahamanmu.',
        prerequisiteMissionId: 'ch11_01',
        rewards: { xp: 200, gold: 200, proficiencyBonus: 100, items: ['badge_nahwu'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'System', text: '*Tanah bergetar hebat. Bebatuan menyatu membentuk raksasa setinggi bukit*', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Boss', text: 'AKU ADALAH HUKUM! AKU ADALAH KETERTIBAN! TAK ADA YANG BOLEH MELANGGAR ATURAN I\'RAB!', emotion: 'angry' },
                    { id: 'd3', speaker: 'Seeker', text: 'Besar sekali... Bagaimana cara melawannya?', emotion: 'shocked' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Dia adalah I\'rab Golem. Penjaga gerbang Nahwu. Kulitnya sekeras batu Sukun!', emotion: 'neutral' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Jangan serang sembarangan! Perhatikan harakat akhirnya! Jika kau salah memberi harakat, seranganmu hanya akan memantul!', emotion: 'angry' },
                    { id: 'd6', speaker: 'Boss', text: 'ROFA... NASHAB... JAR... JAZM... MUSNAHKAN PENGACAU!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_nahwu',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd7', speaker: 'Boss', text: 'Hukum... telah... ditegakkan...', emotion: 'thinking' },
                    { id: 'd8', speaker: 'System', text: '*Golem raksasa itu runtuh, menjadi gerbang batu yang terbuka lebar*', emotion: 'neutral' },
                    { id: 'd9', speaker: 'Master Kalam', text: 'Fantastis! Kau merubuhkannya dengan presisi I\'rab yang sempurna!', emotion: 'happy' },
                    { id: 'd10', speaker: 'Seeker', text: 'Hah... Hah... Itu tadi gila. Aturannya sangat ketat.', emotion: 'shocked' },
                    { id: 'd11', speaker: 'Master Kalam', text: 'Itulah Nahwu. Ketertiban dalam kekacauan. Tapi pertanyaannya... Siapa yang memerintah Golem itu?', emotion: 'thinking' },
                    { id: 'd12', speaker: 'Seeker', text: 'Maksud Master? Ada orang lain?', emotion: 'thinking' },
                    { id: 'd13', speaker: 'Master Kalam', text: 'Tentu saja. I\'rab tidak terjadi begitu saja — ada yang memerintahkannya. Namanya "Amil". Dan Raja dari segala Amil ada di balik gerbang ini.', emotion: 'neutral' },
                    { id: 'd14', speaker: 'Master Kalam', text: 'Dia adalah sumber dari Al-Samt di wilayah ini. Jika kita mengalahkannya, bahasa akan kembali bebas!', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 12: HALL OF RECITATION ===
    {
        id: 'ch12_01',
        chapterId: 12,
        title: 'Gema Wahyu',
        description: 'Kalam bukan sekadar tulisan, tapi bunyi yang menghidupkan jiwa.',
        prerequisiteMissionId: 'ch11_02',
        rewards: { xp: 100, gold: 200, proficiencyBonus: 80 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Kita telah tiba di Aula Gema. Lihat patung-patung ini? Mereka adalah mulut-mulut yang terkunci selama berabad-abad.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'System', text: '*Salah satu patung membuka mulutnya — tapi tak ada suara keluar, hanya gema kosong*', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Seeker', text: 'Mereka punya mulut, tapi tak bisa bicara?', emotion: 'shocked' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Bentuk dan struktur sudah kau kuasai — tubuh yang sempurna, tapi tanpa nyawa. Yang kurang hanya satu: Qira\'ah. Bacaan.', emotion: 'neutral' },
                    { id: 'd5', speaker: 'Seeker', text: 'Aku merasakan tekanannya... bagaimana jika aku salah melafalkan?', emotion: 'thinking' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Kesalahan adalah bagian dari belajar. Lidahmu mungkin terpeleset, tapi niatmu akan meluruskannya. Uji suaramu sekarang!', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'battle',
                battleEnemyId: 'harakat_ghost', // Chapter 12 enemy
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd6', speaker: 'Master Kalam', text: 'Indah sekali! Kau dengar itu? Dinding-dinding ini mulai bernyanyi menyambutmu. Kau sudah siap untuk tantangan yang lebih rumit.', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 12 BOSS: PADUAN SUARA GEMA ===
    {
        id: 'ch12_02',
        chapterId: 12,
        title: 'Nyanyian yang Terkunci',
        description: 'Bungkam Paduan Suara Gema dengan bacaan yang benar.',
        prerequisiteMissionId: 'ch12_01',
        rewards: { xp: 220, gold: 220, proficiencyBonus: 100, items: ['badge_basithah'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'KAMI BERNYANYI... TAPI TAK ADA YANG MENDENGAR... KARENA TAK ADA YANG MEMBACA DENGAN BENAR!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Patung-patung itu bernyanyi bersamaan! Suaranya memenuhi aula!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Dengar! Mereka bernyanyi tanpa suara yang benar. Baca kalimat ini dengan harakat yang tepat — atau gemanya menyerangmu kembali!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_basithah',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Bacaanmu... benar... Gema kami... akhirnya merdu...', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Indah! Kau meniupkan ruh ke dalam kalimat sederhana ini.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Membaca dengan benar ternyata seperti menyanyi.', emotion: 'happy' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Dan nyanyian yang lebih rumit menanti di Labirin Amil!', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 13: KALIMAT KOMPLEKS ===
    {
        id: 'ch13_01',
        chapterId: 13,
        title: 'Labirin Para Penguasa',
        description: 'Hadapi para "Amil" yang memaksakan kehendak pada kata.',
        prerequisiteMissionId: 'ch12_02',
        rewards: { xp: 150, gold: 250, proficiencyBonus: 150 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Hati-hati melangkah. Ini adalah Labirin Amil. Di sini, tidak ada kata yang benar-benar bebas.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'System', text: '*Dinding labirin bergerak — kata "Zaidun" di depanku berubah menjadi "Zaidan" saat melewati gerbang bertuliskan "Inna"*', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Seeker', text: 'Kata itu berubah sendiri! Siapa yang mengubahnya?', emotion: 'shocked' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Amil. Penguasa yang mendahului kata. Inna me-nashab-kan, Huruf Jar men-jar-kan — kenali rajanya, kenali kunci pintunya.', emotion: 'neutral' },
                    { id: 'd5', speaker: 'Seeker', text: 'Jadi aku harus tunduk pada aturan mereka?', emotion: 'thinking' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Bukan tunduk, tapi memahami. Kuasai rajanya, kuasai kalimatnya!', emotion: 'happy' },
                    { id: 'd7', speaker: 'Seeker', text: 'Aku mengerti. Aku tidak akan membiarkan mereka membingungkanku!', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'battle',
                battleEnemyId: 'amil_mage', // Chapter 13 enemy
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd6', speaker: 'Master Kalam', text: 'Luar biasa. Kau menavigasi labirin ini seperti seorang ahli. Pintu menuju Taman Paragraf telah terbuka.', emotion: 'happy' },
                    { id: 'd7', speaker: 'Unknown', text: '...Raja-raja kecil itu... bekerja untukku... Kau hanya menukar satu penjara dengan penjara lain...', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === CHAPTER 13 BOSS: RAJA LABIRIN AMIL ===
    {
        id: 'ch13_02',
        chapterId: 13,
        title: 'Raja-Raja Kecil',
        description: 'Taklukkan para Amil yang memerintah kata di labirin.',
        prerequisiteMissionId: 'ch13_01',
        rewards: { xp: 250, gold: 250, proficiencyBonus: 100, items: ['badge_murakkabah'] },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'INNA! KANA! HURUF JAR! KAMI PARA RAJA KECIL MEMERINTAH KATA! TUNDUKLAH!', emotion: 'angry' },
                    { id: 'd2', speaker: 'Seeker', text: 'Mereka memaksa kata berubah i\'rab! Kata yang tadinya Rafa jadi Nashab!', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Lihat! Kata yang tadinya Rafa jadi Nashab begitu mereka lewat! Kenali rajanya, dan kau tahu kuncinya!', emotion: 'angry' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'boss',
                battleEnemyId: 'boss_murakkabah',
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd4', speaker: 'Boss', text: 'Rajaku... dikalahkan... Tapi labirin ini... telah kau kuasai...', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Fantastis! Kau menaklukkan semua Amil di labirin ini.', emotion: 'happy' },
                    { id: 'd6', speaker: 'Seeker', text: 'Jadi setiap kata punya penguasa di depannya?', emotion: 'thinking' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Hampir semua. Dan di Taman Paragraf, kau akan merangkai semua yang kau pelajari menjadi kisah yang utuh!', emotion: 'happy' }
                ]
            }
        ]
    },

    // === CHAPTER 14: MULTI-KALIMAT ===
    {
        id: 'ch14_01',
        chapterId: 14,
        title: 'Taman Jalinan Makna',
        description: 'Rangkai kalimat menjadi kisah yang utuh.',
        prerequisiteMissionId: 'ch13_02',
        rewards: { xp: 200, gold: 300, proficiencyBonus: 175 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Tarik napas dalam-dalam... Indah sekali, bukan? Ini adalah Taman Paragraf.', emotion: 'happy' },
                    { id: 'd2', speaker: 'Seeker', text: 'Kalimat-kalimat di sini... saling berpegangan. Yang satu menjelaskan yang lain.', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Itulah taman ini. Satu kata bisa berubah harakatnya karena cerita di kalimat sebelumnya.', emotion: 'neutral' },
                    { id: 'd4', speaker: 'Seeker', text: 'Ini terasa jauh lebih luas... dan lebih dalam.', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Tepat. Dan kau sudah punya semua alatnya. Percayalah pada intuisimu — biarkan makna mengalir.', emotion: 'happy' }
                ],
                nextStepId: 's2'
            },
            {
                id: 's2',
                type: 'battle',
                battleEnemyId: 'paragraph_phantom', // Chapter 14 enemy
                nextStepId: 's3'
            },
            {
                id: 's3',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd6', speaker: 'Master Kalam', text: 'Sempurna. Kau telah menyatukan serpihan-serpihan makna menjadi satu kesatuan yang indah. Kini... hanya satu ujian yang tersisa.', emotion: 'neutral' }
                ]
            }
        ]
    },

    // === FINAL BOSS: GUARDIAN OF ECHOES ===
    {
        id: 'boss_final_echo',
        chapterId: 15, // Hidden Chapter for Final Boss
        title: 'Gema Keabadian',
        description: 'Hadapi Guardian of Echoes dan buktikan penguasaanmu atas Kalam.',
        rewards: { xp: 300, gold: 500, items: ['master_pen'], proficiencyBonus: 100 },
        prerequisiteMissionId: 'ch14_01',
        steps: [
            {
                id: 'boss_intro',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Boss', text: 'KAU... MAKHLUK FANA... BERANI MEMBAWA SUARA KE DALAM KESUNYIAN ABADI...', emotion: 'angry', visual: '/assets/monsters/boss_awamil.png' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Ini dia, Penjaga Gema! Dia adalah manifestasi dari ketakutan akan salah ucap yang membuat orang memilih diam.', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Dia akan mengujimu dengan naskah-naskah kuno (Kitab Gundul). Dia ingin kau ragu. Dia ingin kau diam!', emotion: 'angry' },
                    { id: 'd4', speaker: 'Seeker', text: 'Aku tidak takut salah. Karena setiap kesalahan adalah jalan memperbaiki diri menuju kebenaran. Bismillah!', emotion: 'happy' },
                    { id: 'd5', speaker: 'Boss', text: 'KETIDAKTAHUANMU... AKAN MENJADI KUBURANMU!', emotion: 'angry', visual: '/assets/monsters/boss_awamil.png' }
                ],
                nextStepId: 'boss_fight'
            },
            {
                id: 'boss_fight',
                type: 'boss',
                battleEnemyId: 'boss_awamil',
                nextStepId: 'boss_win'
            },
            {
                id: 'boss_win',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd6', speaker: 'Boss', text: 'CAHAYA INI... TERLALU TERANG... AKU... KEMBALI... MENJADI... MAKNA...', emotion: 'shocked', visual: '/assets/monsters/boss_awamil.png' },
                    { id: 'd7', speaker: 'Master Kalam', text: 'Kau berhasil! Kau tidak hanya mengalahkan musuh, tapi kau telah menaklukkan rasa takutmu sendiri.', emotion: 'happy' },
                    { id: 'd8', speaker: 'Master Kalam', text: 'Lihatlah sekelilingmu. Dunia tidak lagi bisu. Kata-kata bermekaran, kalimat mengalir menjadi sungai hikmah.', emotion: 'happy' },
                    { id: 'd9', speaker: 'Seeker', text: 'Terima kasih, Master. Dulu aku takut mengucapkan satu kata pun. Kini aku tahu — Bahasa Arab bukan sekadar aturan, tapi kunci untuk memahami dunia.', emotion: 'happy' },
                    { id: 'd10', speaker: 'System', text: 'SELAMAT! Anda telah menamatkan Path of Kalam. Perjalanan pencarian ilmu tidak pernah berakhir.', emotion: 'happy' }
                ]
            }
        ]
    }
];

