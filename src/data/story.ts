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
                    { id: 'd7', speaker: 'Master Kalam', text: 'Aku Kalam. Penjaga ilmu yang terlupakan. Kau tampak bingung, anak muda. Tapi aku merasakan bakat dalam dirimu.', emotion: 'thinking' },
                    { id: 'd8', speaker: 'Master Kalam', text: 'Dunia sedang membisu. "Al-Samt" telah mencuri makna dari setiap kata. Kita harus merebutnya kembali.', emotion: 'neutral' },
                    { id: 'd9', speaker: 'Master Kalam', text: 'Lihat batu itu. Itu bukan sekadar batu. Dalam bahasa Arab, itu adalah ISIM (Kata Benda). Mari kita mulai pelajaran pertama.', emotion: 'happy' }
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
                    { id: 'd12', speaker: 'Master Kalam', text: 'Oh, satu hal lagi. Kau punya "Tas" (Inventory) di pojok kanan atas map. Gunakan item penyembuh di sana jika terluka.', emotion: 'neutral' },
                    { id: 'd13', speaker: 'Master Kalam', text: 'Dan jika kau butuh lebih banyak item, kunjungi "Toko" (Shop). Gunakan Gold yang kau dapat dari kemenangan.', emotion: 'happy' }
                ],
                nextStepId: 'step_05'
            },
            {
                id: 'step_05',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd14', speaker: 'Master Kalam', text: 'Ingat: Jangan biarkan HP-mu habis. Beli Potion sebelum melawan musuh kuat!', emotion: 'angry' },
                    { id: 'd15', speaker: 'Seeker', text: 'Dimengerti, Master. Siapkan Gold, Beli Item, Gunakan saat sekarat.', emotion: 'happy' }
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
                    { id: 'd11', speaker: 'Master Kalam', text: 'Tapi bahasa adalah kehidupan! Tanpa kata, kita tidak ada. Perjalanan kita masih panjang. Kita harus melintasi Lembah Dhamir selanjutnya.', emotion: 'happy' }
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
                    { id: 'd4', speaker: 'Master Kalam', text: 'Dengar baik-baik. HUWA artinya Dia (Laki-laki). HIYA artinya Dia (Perempuan). Jangan tertukar, atau kau akan semakin membingungkan mereka.', emotion: 'thinking' }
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
                    { id: 'd5', speaker: 'Villager', text: 'Ah! Aku ingat sekarang! Aku adalah... HUWA! Seorang Guru!', emotion: 'happy' },
                    { id: 'd6', speaker: 'Master Kalam', text: 'Kerja bagus, Seeker. Satu jiwa terselamatkan. Tapi masih banyak lagi yang butuh bantuanmu. Selamatkan mereka lagi!', emotion: 'happy' }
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
                    { id: 'd2', speaker: 'Seeker', text: 'Maksudnya, jika pelakunya berbeda, bentuk katanya berubah?', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Tepat sekali. "Dia menulis" (Kataba) berbeda dengan "Mereka menulis" (Katabuu). Kita sebut ini Tashrif Lughawi.', emotion: 'happy' }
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

    // === CHAPTER 3: ISTILAHI FORGE ===
    {
        id: 'ch3_01',
        chapterId: 3,
        title: 'Pandai Besi Wazan',
        description: 'Tempa kata dasarmu menjadi 10 bentuk kekuatan.',
        prerequisiteMissionId: 'ch2_01',
        rewards: { xp: 60, gold: 50, proficiencyBonus: 40 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Selamat datang di Istilahi Forge. Di sini, satu kata bisa menjadi sepuluh senjata berbeda.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Seeker', text: 'Sepuluh? Banyak sekali.', emotion: 'shocked' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Fa\'ala, Yaf\'ulu, Fa\'lan... Hafalkan polanya (Wazan), dan kau bisa membentuk kata apa saja.', emotion: 'neutral' }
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
                    { id: 'd7', speaker: 'Master Kalam', text: 'Luar biasa! Fase Sorof (Morfologi) telah kau kuasai sepenuhnya. Kau kini bisa memanipulasi bentuk kata sesuka hatimu.', emotion: 'happy' },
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
                    { id: 'd2', speaker: 'Master Kalam', text: 'Kalam (Kalimat) hanya tersusun dari 3 hal: Isim (Nama), Fi\'il (Kerja), dan Harf (Partikel).', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Seeker', text: 'Hanya tiga? Terdengar sederhana.', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Sederhana, tapi kombinasinya tak terbatas. Buktikan kau bisa membedakannya.', emotion: 'angry' }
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
                    { id: 'd5', speaker: 'Master Kalam', text: 'Bagus. Pondasimu kuat. Sekarang kita masuk ke hutan yang aturan mainnya berubah-ubah.', emotion: 'neutral' }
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
        prerequisiteMissionId: 'ch4_01',
        rewards: { xp: 70, gold: 60, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Lihat ekor monster-monster itu? Bergerak-gerak kan? Itu I\'rab.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Dhommah (u), Fathah (a), Kasrah (i), Sukun (mati). Mereka berubah tergantung jabatannya.', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Seeker', text: 'Jadi aku harus memperhatikan bagian belakang mereka?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Selalu. Jangan lengah!', emotion: 'angry' }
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

    // === CHAPTER 6: PLAINS OF ISMIYAH ===
    {
        id: 'ch6_01',
        chapterId: 6,
        title: 'Kabar dari Mubtada',
        description: 'Setiap permulaan (Mubtada) pasti butuh kabar (Khobar).',
        prerequisiteMissionId: 'ch5_01',
        rewards: { xp: 80, gold: 75, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Kita di dataran luas Ismiyah. Kalimat yang dimulai dengan Isim (Kata Benda).', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Rumusnya mutlak: Mubtada di awal, Khobar menjelaskannya. Keduanya harus Rafa (u).', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Villager', text: 'Zaidun... Zaidun...', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Seeker', text: 'Dia menunggu Khobar?', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Beri dia kabar! Katakan "Qaaimun" (Berdiri)!', emotion: 'happy' }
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
                    { id: 'd7', speaker: 'Master Kalam', text: 'Satu misteri terpecahkan. Lanjut ke benteng!', emotion: 'neutral' }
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
        prerequisiteMissionId: 'ch6_01',
        rewards: { xp: 90, gold: 85, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Ini wilayah para pejuang. Kalimat Fi\'liyah dimulai dengan Kata Kerja.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Ingat hukum besi ini: Setelah Fi\'il, PASTI ada Fa\'il (Pelaku). Dan Fa\'il itu harus Rafa (u).', emotion: 'angry' },
                    { id: 'd3', speaker: 'Seeker', text: 'Bagaimana jika pelakunya sembunyi?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Maka dia bersembunyi dalam kata kerja itu (Mustatir). Cari dia!', emotion: 'happy' }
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

    // === CHAPTER 8: BRIDGE OF AL-AF'AL ===
    {
        id: 'ch8_01',
        chapterId: 8,
        title: 'Jembatan Waktu',
        description: 'Tiga waktu kata kerja: Masa Lalu, Masa Kini, dan Perintah.',
        prerequisiteMissionId: 'ch7_01',
        rewards: { xp: 100, gold: 100, proficiencyBonus: 50 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Di jembatan ini, waktu terbagi tiga.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Madhi (Masa Lalu) itu Keras (Mabni). Tak bisa diubah.', emotion: 'angry' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Mudhari (Masa Kini) itu Fleksibel (Mu\'rab). Bisa berubah.', emotion: 'happy' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Amr (Perintah) itu Tegas (Mabni Sukun). "Kerjakan!"', emotion: 'neutral' }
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
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kau sudah menguasai waktu. Kita mendaki gunung sekarang!', emotion: 'happy' }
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
        prerequisiteMissionId: 'ch8_01',
        rewards: { xp: 110, gold: 110, proficiencyBonus: 60 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Ini adalah Jibalul Marfu\'at. Gunung-gunung yang Tinggi (Rafa).', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Di sini hanya ada elit: Fa\'il (Pelaku), Mubtada, Khobar. Mereka semua dimuliakan dengan Dhommah.', emotion: 'happy' },
                    { id: 'd3', speaker: 'Seeker', text: 'Siapa yang paling tinggi?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Semua sama mulianya. Tugasmu adalah mengenali mereka di tengah keramaian kalimat.', emotion: 'neutral' }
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

    // === CHAPTER 10: VALLEY OF MANSUBAT ===
    {
        id: 'ch10_01',
        chapterId: 10,
        title: 'Lembah Objektif',
        description: 'Turun ke lembah objek (Nashab) yang penuh detail.',
        prerequisiteMissionId: 'ch9_01',
        rewards: { xp: 120, gold: 125, proficiencyBonus: 60 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Lembah Manshubat. Tempat para Objek (Maf\'ul) dan Keterangan.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Tandanya adalah Fathah (a). Keterangan waktu, tempat, keadaan... semuanya ada di sini.', emotion: 'happy' },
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
                    { id: 'd6', speaker: 'Master Kalam', text: 'Bertahanlah. Kita menuju gua yang gelap.', emotion: 'neutral' }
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
        prerequisiteMissionId: 'ch10_01',
        rewards: { xp: 130, gold: 150, proficiencyBonus: 70 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Gua Makhfudzat. Tempat yang direndahkan (Jar/Kasrah).', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Hanya ada dua alasan kata masuk sini: 1. Didahului Huruf Jar. 2. Menjadi Mudhaf Ilaih (Sandaran).', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Seeker', text: 'Sandaran?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Rumah Allah (Baitullah). Allah disandari oleh Rumah. Maka Allah harus Kasrah/Jar.', emotion: 'happy' }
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
                    { id: 'd13', speaker: 'Master Kalam', text: 'Tentu saja. I\'rab tidak terjadi begitu saja. Ada "Amil" (Penyebab) yang memerintahkannya. Dan Raja dari segala Amil ada di balik gerbang ini.', emotion: 'neutral' },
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
                    { id: 'd2', speaker: 'Master Kalam', text: 'Selama ini kau belajar "Sorof" (Bentuk) dan "Nahwu" (Struktur). Itu ibarat membangun tubuh yang sempurna... tapi masih tanpa nyawa.', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Sekarang, saatnya meniupkan ruh ke dalamnya dengan "Qira\'ah" (Bacaan). Jangan takut suaramu gemetar. Setiap bacaan yang benar akan memecahkan batu kebisuan ini.', emotion: 'happy' },
                    { id: 'd4', speaker: 'Seeker', text: 'Aku merasakan tekanannya... bagaimana jika aku salah melafalkan?', emotion: 'thinking' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Kesalahan adalah bagian dari belajar. Lidahmu mungkin terpeleset, tapi niatmu untuk memahami akan meluruskannya. Uji suaramu sekarang!', emotion: 'happy' }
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

    // === CHAPTER 13: KALIMAT KOMPLEKS ===
    {
        id: 'ch13_01',
        chapterId: 13,
        title: 'Labirin Para Penguasa',
        description: 'Hadapi para "Amil" yang memaksakan kehendak pada kata.',
        prerequisiteMissionId: 'ch12_01',
        rewards: { xp: 150, gold: 250, proficiencyBonus: 150 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Hati-hati melangkah. Ini adalah Labirin Amil. Di sini, tidak ada kata yang benar-benar bebas.', emotion: 'neutral' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Setiap kata di sini tunduk pada "Penguasa" (Amil) yang mendahuluinya. Inna, Kana, Huruf Jar... mereka adalah raja-raja kecil yang bisa mengubah nasib rakyatnya.', emotion: 'thinking' },
                    { id: 'd3', speaker: 'Seeker', text: 'Jadi aku harus tunduk pada aturan mereka?', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Master Kalam', text: 'Bukan tunduk, tapi memahami. Jika kau tahu siapa rajanya, kau tahu kunci untuk membuka pintunya. Inna me-nashab-kan, Huruf Jar men-jar-kan. Kuasai rajanya, kuasai kalimatnya!', emotion: 'happy' },
                    { id: 'd5', speaker: 'Seeker', text: 'Aku mengerti. Aku tidak akan membiarkan mereka membingungkanku!', emotion: 'happy' }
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
                    { id: 'd6', speaker: 'Master Kalam', text: 'Luar biasa. Kau menavigasi labirin ini seperti seorang ahli. Pintu menuju Taman Paragraf telah terbuka.', emotion: 'happy' }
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
        prerequisiteMissionId: 'ch13_01',
        rewards: { xp: 200, gold: 300, proficiencyBonus: 175 },
        steps: [
            {
                id: 's1',
                type: 'dialogue',
                dialogueFrames: [
                    { id: 'd1', speaker: 'Master Kalam', text: 'Tarik napas dalam-dalam... Indah sekali, bukan? Ini adalah Taman Paragraf.', emotion: 'happy' },
                    { id: 'd2', speaker: 'Master Kalam', text: 'Di sini, kalimat tidak lagi berdiri sendiri seperti pohon tunggal. Mereka adalah akar yang saling membelit, membentuk hutan makna.', emotion: 'neutral' },
                    { id: 'd3', speaker: 'Master Kalam', text: 'Jangan hanya melihat satu bunga (kata). Lihatlah kebunnya (konteks). Harakat sebuah kata terkadang ditentukan oleh cerita yang sedang dibangun di kalimat sebelumnya.', emotion: 'thinking' },
                    { id: 'd4', speaker: 'Seeker', text: 'Ini terasa jauh lebih luas... dan lebih dalam.', emotion: 'shocked' },
                    { id: 'd5', speaker: 'Master Kalam', text: 'Tepat. Dan kau sudah memiliki semua alat untuk menjelajahinya. Percayalah pada intuisimu yang sudah terlatih. Biarkan makna mengalir.', emotion: 'happy' }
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
                    { id: 'd9', speaker: 'Seeker', text: 'Terima kasih, Master. Perjalanan ini mengajarkanku bahwa Bahasa Arab bukan sekadar aturan, tapi kunci untuk memahami dunia.', emotion: 'happy' },
                    { id: 'd10', speaker: 'System', text: 'SELAMAT! Anda telah menamatkan Path of Kalam. Perjalanan pencarian ilmu tidak pernah berakhir.', emotion: 'happy' }
                ]
            }
        ]
    }
];

