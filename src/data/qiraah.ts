// Qira'ah — bacaan bertingkat + soal pemahaman (Fase 5 Bagian D2)
//
// Satu teks per chapter (ch 0-14). Tangga harakat TETAP: ch 0-3 BERHARAKAT
// penuh, gundul mulai ch 4. Komponen TIDAK BOLEH menambah/menghilangkan
// harakat — tampilkan teks apa adanya.
//
// PENTING untuk audio (subagent D3): tiap teks punya id stabil dan tiap
// baris punya indeks stabil. D3 memetakan file audio
// public/audio/qiraah_<id>_line<indeks>.mp3 ke baris-baris ini.
// JANGAN ubah id/indeks setelah file ini dibuat.

export interface QiraahQuestion {
    id: string; // unik, mis. 'qr_00_q1'
    question: string; // Bahasa Indonesia, dijawab dari ISI teks
    options: string[]; // 4 jawaban Bahasa Indonesia
    correctAnswer: string; // harus ada di options
    explanation: string; // Bahasa Indonesia
}

export interface QiraahText {
    id: string; // stabil, mis. 'qr_00'
    chapterId: number;
    title: string; // Indonesia
    titleAr: string; // Arab singkat
    lines: string[]; // 3-6 baris Arab; berharakat ch 0-3, gundul ch 4+
    meanings: string[]; // arti Indonesia, sejajar dengan lines
    questions: QiraahQuestion[]; // 3 soal pemahaman
}

export const qiraahTexts: QiraahText[] = [
    // Chapter 0: Gerbang Hikmah — tiga jenis kata
    {
        id: 'qr_00',
        chapterId: 0,
        title: 'Tiga Jenis Kata',
        titleAr: 'أَقْسَامُ الْكَلِمَةِ',
        lines: [
            'الْكَلِمَةُ ثَلَاثَةُ أَنْوَاعٍ: اِسْمٌ وَفِعْلٌ وَحَرْفٌ.',
            'الِاسْمُ كَلِمَةٌ تَدُلُّ عَلَى مَعْنًى وَلَا تَدُلُّ عَلَى زَمَانٍ، مِثْلُ: كِتَابٌ وَمُحَمَّدٌ.',
            'الْفِعْلُ كَلِمَةٌ تَدُلُّ عَلَى مَعْنًى وَزَمَانٍ، مِثْلُ: كَتَبَ وَيَكْتُبُ.',
            'الْحَرْفُ كَلِمَةٌ لَا تَدُلُّ عَلَى مَعْنًى إِلَّا مَعَ غَيْرِهَا، مِثْلُ: فِي وَمِنْ.',
        ],
        meanings: [
            'Kata ada tiga jenis: isim, fi\'il, dan huruf.',
            'Isim adalah kata yang menunjukkan makna dan tidak menunjukkan waktu, contohnya: buku dan Muhammad.',
            'Fi\'il adalah kata yang menunjukkan makna dan waktu, contohnya: telah menulis dan sedang menulis.',
            'Huruf adalah kata yang tidak menunjukkan makna kecuali bersama kata lain, contohnya: di dalam dan dari.',
        ],
        questions: [
            {
                id: 'qr_00_q1',
                question: 'Berapa jenis kata dalam bahasa Arab menurut teks?',
                options: ['Dua jenis', 'Tiga jenis', 'Empat jenis', 'Lima jenis'],
                correctAnswer: 'Tiga jenis',
                explanation: 'Baris pertama teks menyebut kata ada tiga jenis: isim, fi\'il, dan huruf.',
            },
            {
                id: 'qr_00_q2',
                question: 'Apa perbedaan isim dan fi\'il menurut teks?',
                options: [
                    'Isim menunjukkan waktu, fi\'il tidak',
                    'Isim tidak menunjukkan waktu, fi\'il menunjukkan waktu',
                    'Keduanya menunjukkan waktu',
                    'Keduanya tidak menunjukkan waktu',
                ],
                correctAnswer: 'Isim tidak menunjukkan waktu, fi\'il menunjukkan waktu',
                explanation: 'Isim tidak menunjukkan waktu (tadullu \'ala ma\'nan wa la tadullu \'ala zamanin), sedangkan fi\'il menunjukkan makna dan waktu.',
            },
            {
                id: 'qr_00_q3',
                question: 'Manakah contoh huruf menurut teks?',
                options: ['كِتَابٌ', 'مُحَمَّدٌ', 'كَتَبَ', 'فِي'],
                correctAnswer: 'فِي',
                explanation: 'فِي dan مِنْ disebut sebagai contoh huruf; كِتَابٌ dan مُحَمَّدٌ contoh isim, sedangkan كَتَبَ contoh fi\'il.',
            },
        ],
    },

    // Chapter 1: Dhamir Valley — banyak dhamir
    {
        id: 'qr_01',
        chapterId: 1,
        title: 'Kata Ganti dalam Percakapan',
        titleAr: 'الضَّمَائِرُ فِي الْحِوَارِ',
        lines: [
            'أَنَا طَالِبٌ، وَأَنْتَ مُعَلِّمٌ، وَهُوَ طَبِيبٌ.',
            'نَحْنُ طُلَّابٌ فِي الْمَدْرَسَةِ، وَأَنْتُمْ مُعَلِّمُونَ.',
            'هِيَ طَالِبَةٌ مُجْتَهِدَةٌ، وَهُنَّ طَالِبَاتٌ نَشِيطَاتٌ.',
            'كِتَابِي جَدِيدٌ، وَكِتَابُكَ قَدِيمٌ، وَكِتَابُهُ عَلَى الطَّاوِلَةِ.',
            'هَذَا بَيْتُنَا، وَذَلِكَ بَيْتُهُمْ.',
        ],
        meanings: [
            'Saya seorang siswa, kamu seorang guru, dan dia seorang dokter.',
            'Kami para siswa di sekolah, dan kalian para guru.',
            'Dia seorang siswi yang rajin, dan mereka para siswi yang aktif.',
            'Bukuku baru, bukumu lama, dan bukunya (dia laki-laki) di atas meja.',
            'Ini rumah kami, dan itu rumah mereka.',
        ],
        questions: [
            {
                id: 'qr_01_q1',
                question: 'Siapa yang menjadi guru dalam teks?',
                options: ['أَنَا (saya)', 'أَنْتَ (kamu)', 'هُوَ (dia laki-laki)', 'هِيَ (dia perempuan)'],
                correctAnswer: 'أَنْتَ (kamu)',
                explanation: 'Baris pertama: أَنْتَ مُعَلِّمٌ — "kamu" adalah guru.',
            },
            {
                id: 'qr_01_q2',
                question: 'Di mana para siswa berada menurut teks?',
                options: ['Di rumah', 'Di pasar', 'Di sekolah', 'Di masjid'],
                correctAnswer: 'Di sekolah',
                explanation: 'Baris kedua: نَحْنُ طُلَّابٌ فِي الْمَدْرَسَةِ — kami para siswa di sekolah.',
            },
            {
                id: 'qr_01_q3',
                question: 'Buku siapa yang ada di atas meja?',
                options: ['Bukuku', 'Bukumu', 'Bukunya (dia laki-laki)', 'Buku kami'],
                correctAnswer: 'Bukunya (dia laki-laki)',
                explanation: 'Baris keempat: وَكِتَابُهُ عَلَى الطَّاوِلَةِ — kitabuhu (bukunya, dia laki-laki) ada di atas meja.',
            },
        ],
    },

    // Chapter 2: Lughawi Fields — variasi tashrif (madhi / mudhari')
    {
        id: 'qr_02',
        chapterId: 2,
        title: 'Sehari di Madrasah',
        titleAr: 'يَوْمٌ فِي الْمَدْرَسَةِ',
        lines: [
            'كَتَبَ الطَّالِبُ الدَّرْسَ فِي الصَّبَاحِ.',
            'كَتَبَتِ الطَّالِبَةُ الدَّرْسَ أَيْضًا.',
            'يَكْتُبُ الطُّلَّابُ الدُّرُوسَ فِي الْفَصْلِ.',
            'كَتَبْنَا الدَّرْسَ، وَكَتَبْتُمُ الْوَاجِبَ.',
            'سَيَكْتُبُ الْمُعَلِّمُ الدَّرْسَ عَلَى السَّبُّورَةِ غَدًا.',
        ],
        meanings: [
            'Siswa itu menulis pelajaran di pagi hari.',
            'Siswi itu juga menulis pelajaran.',
            'Para siswa sedang menulis pelajaran-pelajaran di kelas.',
            'Kami menulis pelajaran, dan kalian menulis tugas.',
            'Guru akan menulis pelajaran di papan tulis besok.',
        ],
        questions: [
            {
                id: 'qr_02_q1',
                question: 'Siapa yang menulis pelajaran di pagi hari?',
                options: ['Siswi itu', 'Siswa itu', 'Para siswa', 'Guru itu'],
                correctAnswer: 'Siswa itu',
                explanation: 'Baris pertama: كَتَبَ الطَّالِبُ الدَّرْسَ فِي الصَّبَاحِ — siswa itu menulis pelajaran di pagi hari.',
            },
            {
                id: 'qr_02_q2',
                question: 'Apa yang ditulis para siswa di kelas?',
                options: ['Tugas', 'Pelajaran-pelajaran', 'Surat', 'Buku'],
                correctAnswer: 'Pelajaran-pelajaran',
                explanation: 'Baris ketiga: يَكْتُبُ الطُّلَّابُ الدُّرُوسَ فِي الْفَصْلِ — para siswa sedang menulis pelajaran-pelajaran di kelas.',
            },
            {
                id: 'qr_02_q3',
                question: 'Apa yang akan dilakukan guru besok?',
                options: ['Membaca pelajaran', 'Menulis pelajaran di papan tulis', 'Menghapus papan tulis', 'Pulang ke rumah'],
                correctAnswer: 'Menulis pelajaran di papan tulis',
                explanation: 'Baris kelima: سَيَكْتُبُ الْمُعَلِّمُ الدَّرْسَ عَلَى السَّبُّورَةِ غَدًا — guru akan menulis pelajaran di papan tulis besok.',
            },
        ],
    },

    // Chapter 3: Istilahi Forge — variasi tashrif (katib, maktub, maktab, maktabah)
    {
        id: 'qr_03',
        chapterId: 3,
        title: 'Penulis dan Tulisannya',
        titleAr: 'الْكَاتِبُ وَكِتَابَتُهُ',
        lines: [
            'الْكَاتِبُ يَكْتُبُ كِتَابَةً جَمِيلَةً.',
            'الْكِتَابُ مَكْتُوبٌ بِخَطٍّ وَاضِحٍ.',
            'مَكْتَبُ الْمُعَلِّمِ كَبِيرٌ وَنَظِيفٌ.',
            'الْمَكْتَبَةُ مَكَانُ الْقِرَاءَةِ وَالْكِتَابَةِ.',
            'اِكْتُبْ دَرْسَكَ بِخَطٍّ جَمِيلٍ يَا طَالِبُ!',
        ],
        meanings: [
            'Penulis itu sedang menulis tulisan yang indah.',
            'Buku itu ditulis dengan tulisan tangan yang jelas.',
            'Meja guru itu besar dan bersih.',
            'Perpustakaan adalah tempat membaca dan menulis.',
            'Tulislah pelajaranmu dengan tulisan yang indah, wahai siswa!',
        ],
        questions: [
            {
                id: 'qr_03_q1',
                question: 'Apa yang dilakukan penulis menurut teks?',
                options: ['Membaca buku', 'Menulis tulisan yang indah', 'Membersihkan meja', 'Pergi ke perpustakaan'],
                correctAnswer: 'Menulis tulisan yang indah',
                explanation: 'Baris pertama: الْكَاتِبُ يَكْتُبُ كِتَابَةً جَمِيلَةً — penulis itu sedang menulis tulisan yang indah.',
            },
            {
                id: 'qr_03_q2',
                question: 'Bagaimana meja guru digambarkan dalam teks?',
                options: ['Kecil dan kotor', 'Besar dan bersih', 'Baru dan mahal', 'Tinggi dan sempit'],
                correctAnswer: 'Besar dan bersih',
                explanation: 'Baris ketiga: مَكْتَبُ الْمُعَلِّمِ كَبِيرٌ وَنَظِيفٌ — meja guru itu besar dan bersih.',
            },
            {
                id: 'qr_03_q3',
                question: 'Perpustakaan adalah tempat apa menurut teks?',
                options: ['Tempat bermain dan tidur', 'Tempat membaca dan menulis', 'Tempat makan dan minum', 'Tempat belajar berhitung'],
                correctAnswer: 'Tempat membaca dan menulis',
                explanation: 'Baris keempat: الْمَكْتَبَةُ مَكَانُ الْقِرَاءَةِ وَالْكِتَابَةِ — perpustakaan adalah tempat membaca dan menulis.',
            },
        ],
    },

    // Chapter 4: Village of Kalam — isim / fi'il / huruf (gundul)
    {
        id: 'qr_04',
        chapterId: 4,
        title: 'Kalimat yang Tersusun',
        titleAr: 'الكلام المركب',
        lines: [
            'جاء المعلم إلى المدرسة في الصباح.',
            'قرأ الطالب الكتاب في المكتبة.',
            'المعلم مخلص والطالب مجتهد.',
            'الكتاب على الطاولة والقلم في الحقيبة.',
        ],
        meanings: [
            'Guru itu datang ke sekolah di pagi hari.',
            'Siswa itu membaca buku di perpustakaan.',
            'Guru itu tulus dan siswa itu rajin.',
            'Buku itu di atas meja dan pena itu di dalam tas.',
        ],
        questions: [
            {
                id: 'qr_04_q1',
                question: 'Ke mana guru itu datang di pagi hari?',
                options: ['Ke pasar', 'Ke sekolah', 'Ke rumah', 'Ke masjid'],
                correctAnswer: 'Ke sekolah',
                explanation: 'Baris pertama: جاء المعلم إلى المدرسة في الصباح — guru itu datang ke sekolah di pagi hari.',
            },
            {
                id: 'qr_04_q2',
                question: 'Di mana siswa itu membaca buku?',
                options: ['Di kelas', 'Di rumah', 'Di perpustakaan', 'Di taman'],
                correctAnswer: 'Di perpustakaan',
                explanation: 'Baris kedua: قرأ الطالب الكتاب في المكتبة — siswa itu membaca buku di perpustakaan.',
            },
            {
                id: 'qr_04_q3',
                question: 'Di mana pena itu berada?',
                options: ['Di atas meja', 'Di dalam tas', 'Di atas buku', 'Di tangan guru'],
                correctAnswer: 'Di dalam tas',
                explanation: 'Baris keempat: والقلم في الحقيبة — dan pena itu di dalam tas.',
            },
        ],
    },

    // Chapter 5: Forest of I'rab — variasi akhir kata
    {
        id: 'qr_05',
        chapterId: 5,
        title: 'Akhir Kata yang Berubah',
        titleAr: 'تغير أواخر الكلمات',
        lines: [
            'جاء محمد إلى المدرسة.',
            'رأيت محمدا في الفصل.',
            'سلمت على محمد.',
            'كتاب محمد جديد وقلم محمد قديم.',
            'محمد طالب مجتهد يحب العلم.',
        ],
        meanings: [
            'Muhammad datang ke sekolah.',
            'Aku melihat Muhammad di kelas.',
            'Aku memberi salam kepada Muhammad.',
            'Buku Muhammad baru dan pena Muhammad lama.',
            'Muhammad adalah siswa rajin yang mencintai ilmu.',
        ],
        questions: [
            {
                id: 'qr_05_q1',
                question: 'Apa yang dilakukan "aku" terhadap Muhammad di kelas?',
                options: ['Memberi salam', 'Melihatnya', 'Memanggilnya', 'Menemaninya'],
                correctAnswer: 'Melihatnya',
                explanation: 'Baris kedua: رأيت محمدا في الفصل — aku melihat Muhammad di kelas.',
            },
            {
                id: 'qr_05_q2',
                question: 'Kepada siapa "aku" memberi salam?',
                options: ['Kepada guru', 'Kepada Muhammad', 'Kepada siswa', 'Kepada teman'],
                correctAnswer: 'Kepada Muhammad',
                explanation: 'Baris ketiga: سلمت على محمد — aku memberi salam kepada Muhammad.',
            },
            {
                id: 'qr_05_q3',
                question: 'Bagaimana Muhammad digambarkan di baris terakhir?',
                options: ['Siswa malas yang suka bermain', 'Siswa rajin yang mencintai ilmu', 'Guru yang tulus', 'Anak yang pendiam'],
                correctAnswer: 'Siswa rajin yang mencintai ilmu',
                explanation: 'Baris kelima: محمد طالب مجتهد يحب العلم — Muhammad adalah siswa rajin yang mencintai ilmu.',
            },
        ],
    },

    // Chapter 6: Plains of Ismiyah — jumlah ismiyah (mubtada' + khabar)
    {
        id: 'qr_06',
        chapterId: 6,
        title: 'Sekolah Kami',
        titleAr: 'مدرستنا',
        lines: [
            'المدرسة كبيرة ونظيفة.',
            'المعلم مخلص والطلاب مجتهدون.',
            'المكتبة واسعة والكتب كثيرة.',
            'الفصل هادئ والدرس سهل.',
            'العلم نور والجهل ظلام.',
        ],
        meanings: [
            'Sekolah itu besar dan bersih.',
            'Guru itu tulus dan para siswa rajin.',
            'Perpustakaan itu luas dan buku-buku banyak.',
            'Kelas itu tenang dan pelajaran itu mudah.',
            'Ilmu adalah cahaya dan kebodohan adalah kegelapan.',
        ],
        questions: [
            {
                id: 'qr_06_q1',
                question: 'Bagaimana sekolah digambarkan dalam teks?',
                options: ['Kecil dan kotor', 'Besar dan bersih', 'Baru dan mahal', 'Sempit dan ramai'],
                correctAnswer: 'Besar dan bersih',
                explanation: 'Baris pertama: المدرسة كبيرة ونظيفة — sekolah itu besar dan bersih.',
            },
            {
                id: 'qr_06_q2',
                question: 'Apa yang dikatakan tentang perpustakaan?',
                options: ['Sempit dan sepi', 'Luas dan buku-bukunya banyak', 'Kecil dan gelap', 'Baru dan indah'],
                correctAnswer: 'Luas dan buku-bukunya banyak',
                explanation: 'Baris ketiga: المكتبة واسعة والكتب كثيرة — perpustakaan itu luas dan buku-buku banyak.',
            },
            {
                id: 'qr_06_q3',
                question: 'Ilmu dibandingkan dengan apa dalam teks?',
                options: ['Matahari', 'Cahaya', 'Air', 'Emas'],
                correctAnswer: 'Cahaya',
                explanation: 'Baris kelima: العلم نور — ilmu adalah cahaya.',
            },
        ],
    },

    // Chapter 7: Fortress of Fi'liyah — fi'liyah + fa'il
    {
        id: 'qr_07',
        chapterId: 7,
        title: 'Siapa Pelakunya?',
        titleAr: 'من الفاعل؟',
        lines: [
            'كتب الطالب الدرس في دفتره.',
            'قرأت الطالبة القصة في المساء.',
            'ذهب المعلم إلى المسجد بعد الدرس.',
            'فتح الولد الباب وخرج إلى الحديقة.',
            'شربت البنت الماء بعد اللعب.',
        ],
        meanings: [
            'Siswa itu menulis pelajaran di bukunya.',
            'Siswi itu membaca cerita di sore hari.',
            'Guru itu pergi ke masjid setelah pelajaran.',
            'Anak laki-laki itu membuka pintu dan keluar ke taman.',
            'Anak perempuan itu minum air setelah bermain.',
        ],
        questions: [
            {
                id: 'qr_07_q1',
                question: 'Siapa yang menulis pelajaran di bukunya?',
                options: ['Siswi itu', 'Siswa itu', 'Guru itu', 'Anak laki-laki itu'],
                correctAnswer: 'Siswa itu',
                explanation: 'Baris pertama: كتب الطالب الدرس في دفتره — siswa itu (fa\'ilnya) menulis pelajaran di bukunya.',
            },
            {
                id: 'qr_07_q2',
                question: 'Ke mana guru pergi setelah pelajaran?',
                options: ['Ke rumah', 'Ke pasar', 'Ke masjid', 'Ke taman'],
                correctAnswer: 'Ke masjid',
                explanation: 'Baris ketiga: ذهب المعلم إلى المسجد بعد الدرس — guru itu pergi ke masjid setelah pelajaran.',
            },
            {
                id: 'qr_07_q3',
                question: 'Apa yang dilakukan anak perempuan setelah bermain?',
                options: ['Membuka pintu', 'Membaca cerita', 'Minum air', 'Pergi ke masjid'],
                correctAnswer: 'Minum air',
                explanation: 'Baris kelima: شربت البنت الماء بعد اللعب — anak perempuan itu minum air setelah bermain.',
            },
        ],
    },

    // Chapter 8: Bridge of Al-Af'al — madhi / mudhari' / amr
    {
        id: 'qr_08',
        chapterId: 8,
        title: 'Kemarin, Hari Ini, dan Besok',
        titleAr: 'أمس واليوم وغدا',
        lines: [
            'كتب أحمد الدرس أمس.',
            'يكتب أحمد الدرس الآن.',
            'سيكتب أحمد الدرس غدا إن شاء الله.',
            'اكتب درسك يا أحمد ولا تلعب قبل الدرس.',
            'قرأ المعلم القصة ويقرأ الطلاب معه كل يوم.',
        ],
        meanings: [
            'Ahmad menulis pelajaran kemarin.',
            'Ahmad sedang menulis pelajaran sekarang.',
            'Ahmad akan menulis pelajaran besok, insya Allah.',
            'Tulislah pelajaranmu, wahai Ahmad, dan jangan bermain sebelum pelajaran.',
            'Guru membaca cerita dan para siswa membacanya bersamanya setiap hari.',
        ],
        questions: [
            {
                id: 'qr_08_q1',
                question: 'Kapan Ahmad menulis pelajaran (fi\'il madhi)?',
                options: ['Sekarang', 'Besok', 'Kemarin', 'Setiap hari'],
                correctAnswer: 'Kemarin',
                explanation: 'Baris pertama: كتب أحمد الدرس أمس — Ahmad menulis pelajaran kemarin (madhi).',
            },
            {
                id: 'qr_08_q2',
                question: 'Apa perintah kepada Ahmad di baris keempat?',
                options: ['Bermainlah sebelum pelajaran', 'Tulislah pelajaranmu dan jangan bermain', 'Pulanglah ke rumah', 'Bacalah cerita'],
                correctAnswer: 'Tulislah pelajaranmu dan jangan bermain',
                explanation: 'Baris keempat: اكتب درسك يا أحمد ولا تلعب قبل الدرس — tulislah pelajaranmu dan jangan bermain sebelum pelajaran (amr dan nahy).',
            },
            {
                id: 'qr_08_q3',
                question: 'Apa yang dilakukan para siswa setiap hari?',
                options: ['Menulis pelajaran', 'Membaca bersama guru', 'Bermain di taman', 'Pergi ke masjid'],
                correctAnswer: 'Membaca bersama guru',
                explanation: 'Baris kelima: ويقرأ الطلاب معه كل يوم — dan para siswa membacanya bersamanya setiap hari.',
            },
        ],
    },

    // Chapter 9: Mountains of Marfu'at — marfu'at
    {
        id: 'qr_09',
        chapterId: 9,
        title: 'Para Pelaku dan Penggantinya',
        titleAr: 'المرفوعات',
        lines: [
            'نجح الطالب المجتهد في الامتحان.',
            'المعلم حاضر والدرس مفهوم.',
            'كان الجو جميلا في الصباح.',
            'إن العلم نافع.',
            'جاء الطالبان إلى المدرسة مبكرين.',
        ],
        meanings: [
            'Siswa yang rajin itu lulus ujian.',
            'Guru itu hadir dan pelajaran itu dipahami.',
            'Cuaca itu indah di pagi hari.',
            'Sesungguhnya ilmu itu bermanfaat.',
            'Dua siswa itu datang ke sekolah pagi-pagi.',
        ],
        questions: [
            {
                id: 'qr_09_q1',
                question: 'Siapa yang lulus ujian?',
                options: ['Siswa yang malas', 'Siswa yang rajin', 'Guru itu', 'Dua siswa itu'],
                correctAnswer: 'Siswa yang rajin',
                explanation: 'Baris pertama: نجح الطالب المجتهد في الامتحان — siswa yang rajin itu lulus ujian.',
            },
            {
                id: 'qr_09_q2',
                question: 'Bagaimana cuaca di pagi hari?',
                options: ['Panas', 'Dingin', 'Indah', 'Berawan'],
                correctAnswer: 'Indah',
                explanation: 'Baris ketiga: كان الجو جميلا في الصباح — cuaca itu indah di pagi hari.',
            },
            {
                id: 'qr_09_q3',
                question: 'Kapan dua siswa itu datang ke sekolah?',
                options: ['Siang hari', 'Sore hari', 'Pagi-pagi', 'Malam hari'],
                correctAnswer: 'Pagi-pagi',
                explanation: 'Baris kelima: جاء الطالبان إلى المدرسة مبكرين — dua siswa itu datang ke sekolah pagi-pagi.',
            },
        ],
    },

    // Chapter 10: Valley of Mansubat — mansubat
    {
        id: 'qr_10',
        chapterId: 10,
        title: 'Yang Dibaca Nashab',
        titleAr: 'المنصوبات',
        lines: [
            'قرأت كتابا مفيدا في المكتبة.',
            'ذهبت إلى المدرسة صباحا.',
            'رأيت المعلم واقفا أمام الباب.',
            'كتبت الدرس بقلم جديد.',
            'إن الصدق منجاة والكذب مهلكة.',
        ],
        meanings: [
            'Aku membaca sebuah buku yang bermanfaat di perpustakaan.',
            'Aku pergi ke sekolah di pagi hari.',
            'Aku melihat guru sedang berdiri di depan pintu.',
            'Aku menulis pelajaran dengan pena baru.',
            'Sesungguhnya kejujuran itu keselamatan dan kebohongan itu kebinasaan.',
        ],
        questions: [
            {
                id: 'qr_10_q1',
                question: 'Apa yang dibaca "aku" di perpustakaan?',
                options: ['Koran', 'Sebuah buku yang bermanfaat', 'Sebuah cerita', 'Sebuah majalah'],
                correctAnswer: 'Sebuah buku yang bermanfaat',
                explanation: 'Baris pertama: قرأت كتابا مفيدا في المكتبة — aku membaca sebuah buku yang bermanfaat di perpustakaan.',
            },
            {
                id: 'qr_10_q2',
                question: 'Kapan "aku" pergi ke sekolah?',
                options: ['Di sore hari', 'Di malam hari', 'Di pagi hari', 'Di siang hari'],
                correctAnswer: 'Di pagi hari',
                explanation: 'Baris kedua: ذهبت إلى المدرسة صباحا — aku pergi ke sekolah di pagi hari (صباحا = zharf zaman manshub).',
            },
            {
                id: 'qr_10_q3',
                question: 'Bagaimana guru terlihat saat dilihat "aku"?',
                options: ['Duduk di kursi', 'Sedang berdiri di depan pintu', 'Berjalan di taman', 'Tidur di kelas'],
                correctAnswer: 'Sedang berdiri di depan pintu',
                explanation: 'Baris ketiga: رأيت المعلم واقفا أمام الباب — aku melihat guru sedang berdiri (واقفا = hal manshub) di depan pintu.',
            },
        ],
    },

    // Chapter 11: Caves of Makhfudzat — makhfudzat
    {
        id: 'qr_11',
        chapterId: 11,
        title: 'Yang Dibaca Jar',
        titleAr: 'المخفوضات',
        lines: [
            'ذهب الطالب إلى المدرسة مع أخيه.',
            'كتاب المعلم على مكتب المدير.',
            'سلمت على المعلم في الفصل.',
            'خرجت من البيت إلى المسجد.',
            'العلم نور في قلب المؤمن.',
        ],
        meanings: [
            'Siswa itu pergi ke sekolah bersama saudaranya.',
            'Buku guru itu di atas meja kepala sekolah.',
            'Aku memberi salam kepada guru di kelas.',
            'Aku keluar dari rumah menuju masjid.',
            'Ilmu adalah cahaya di hati orang beriman.',
        ],
        questions: [
            {
                id: 'qr_11_q1',
                question: 'Dengan siapa siswa itu pergi ke sekolah?',
                options: ['Dengan gurunya', 'Dengan saudaranya', 'Dengan temannya', 'Dengan ayahnya'],
                correctAnswer: 'Dengan saudaranya',
                explanation: 'Baris pertama: ذهب الطالب إلى المدرسة مع أخيه — siswa itu pergi ke sekolah bersama saudaranya (أخيه = mudhaf ilayh majrur).',
            },
            {
                id: 'qr_11_q2',
                question: 'Di mana buku guru itu berada?',
                options: ['Di dalam tas', 'Di atas meja kepala sekolah', 'Di perpustakaan', 'Di atas kursi'],
                correctAnswer: 'Di atas meja kepala sekolah',
                explanation: 'Baris kedua: كتاب المعلم على مكتب المدير — buku guru itu di atas meja kepala sekolah.',
            },
            {
                id: 'qr_11_q3',
                question: 'Dari mana "aku" keluar dan ke mana tujuannya?',
                options: ['Dari rumah menuju masjid', 'Dari sekolah menuju rumah', 'Dari masjid menuju pasar', 'Dari rumah menuju sekolah'],
                correctAnswer: 'Dari rumah menuju masjid',
                explanation: 'Baris keempat: خرجت من البيت إلى المسجد — aku keluar dari rumah (من البيت) menuju masjid (إلى المسجد).',
            },
        ],
    },

    // Chapter 12: Kalimat Sederhana — bacaan sederhana
    {
        id: 'qr_12',
        chapterId: 12,
        title: 'Pagi di Rumah',
        titleAr: 'الصباح في البيت',
        lines: [
            'استيقظ خالد من النوم مبكرا وغسل وجهه.',
            'صلى خالد الفجر مع أبيه في المسجد.',
            'رجع خالد إلى البيت وأكل الفطور مع أمه.',
            'ذهب خالد إلى المدرسة وهو نشيط وسعيد.',
        ],
        meanings: [
            'Khalid bangun dari tidur pagi-pagi dan mencuci mukanya.',
            'Khalid salat Subuh bersama ayahnya di masjid.',
            'Khalid pulang ke rumah dan sarapan bersama ibunya.',
            'Khalid pergi ke sekolah dalam keadaan semangat dan gembira.',
        ],
        questions: [
            {
                id: 'qr_12_q1',
                question: 'Apa yang dilakukan Khalid setelah bangun?',
                options: ['Langsung sarapan', 'Mencuci muka', 'Pergi ke sekolah', 'Membaca buku'],
                correctAnswer: 'Mencuci muka',
                explanation: 'Baris pertama: استيقظ خالد من النوم مبكرا وغسل وجهه — Khalid bangun pagi-pagi dan mencuci mukanya.',
            },
            {
                id: 'qr_12_q2',
                question: 'Dengan siapa Khalid salat Subuh?',
                options: ['Dengan ibunya', 'Dengan temannya', 'Dengan ayahnya', 'Sendirian'],
                correctAnswer: 'Dengan ayahnya',
                explanation: 'Baris kedua: صلى خالد الفجر مع أبيه في المسجد — Khalid salat Subuh bersama ayahnya di masjid.',
            },
            {
                id: 'qr_12_q3',
                question: 'Bagaimana perasaan Khalid saat pergi ke sekolah?',
                options: ['Lelah dan mengantuk', 'Semangat dan gembira', 'Sedih dan takut', 'Malas dan bosan'],
                correctAnswer: 'Semangat dan gembira',
                explanation: 'Baris keempat: ذهب خالد إلى المدرسة وهو نشيط وسعيد — Khalid pergi ke sekolah dalam keadaan semangat (نشيط) dan gembira (سعيد).',
            },
        ],
    },

    // Chapter 13: Kalimat Kompleks — kalimat kompleks dengan amil
    {
        id: 'qr_13',
        chapterId: 13,
        title: 'Hari yang Sibuk',
        titleAr: 'يوم مشغول',
        lines: [
            'عندما وصل المعلم إلى الفصل وقف الطلاب احتراما له.',
            'بدأ المعلم الدرس بشرح القاعدة ثم كتب الأمثلة على السبورة.',
            'سأل الطالب سؤالا صعبا فأجاب المعلم إجابة واضحة.',
            'لأن العلم نور يهدي صاحبه إلى الخير.',
            'من جد وجد ومن زرع حصد.',
        ],
        meanings: [
            'Ketika guru sampai di kelas, para siswa berdiri sebagai bentuk hormat kepadanya.',
            'Guru memulai pelajaran dengan menjelaskan kaidah, kemudian menulis contoh-contoh di papan tulis.',
            'Seorang siswa mengajukan pertanyaan sulit, lalu guru menjawabnya dengan jawaban yang jelas.',
            'Karena ilmu adalah cahaya yang membimbing pemiliknya kepada kebaikan.',
            'Barang siapa bersungguh-sungguh, ia akan berhasil; dan barang siapa menanam, ia akan memanen.',
        ],
        questions: [
            {
                id: 'qr_13_q1',
                question: 'Apa yang dilakukan para siswa ketika guru sampai di kelas?',
                options: ['Duduk diam', 'Berdiri sebagai bentuk hormat', 'Keluar kelas', 'Membuka buku'],
                correctAnswer: 'Berdiri sebagai bentuk hormat',
                explanation: 'Baris pertama: عندما وصل المعلم إلى الفصل وقف الطلاب احتراما له — ketika guru sampai di kelas, para siswa berdiri sebagai bentuk hormat kepadanya.',
            },
            {
                id: 'qr_13_q2',
                question: 'Apa yang dilakukan guru setelah menjelaskan kaidah?',
                options: ['Pulang ke rumah', 'Menulis contoh-contoh di papan tulis', 'Memberi ujian', 'Membaca cerita'],
                correctAnswer: 'Menulis contoh-contoh di papan tulis',
                explanation: 'Baris kedua: ثم كتب الأمثلة على السبورة — kemudian (guru) menulis contoh-contoh di papan tulis.',
            },
            {
                id: 'qr_13_q3',
                question: 'Ilmu digambarkan sebagai apa dalam teks?',
                options: ['Harta yang mahal', 'Cahaya yang membimbing kepada kebaikan', 'Pohon yang berbuah', 'Jalan yang panjang'],
                correctAnswer: 'Cahaya yang membimbing kepada kebaikan',
                explanation: 'Baris keempat: لأن العلم نور يهدي صاحبه إلى الخير — karena ilmu adalah cahaya yang membimbing pemiliknya kepada kebaikan.',
            },
        ],
    },

    // Chapter 14: Multi-Kalimat — paragraf pendek multi-kalimat
    {
        id: 'qr_14',
        chapterId: 14,
        title: 'Perjalanan Menuntut Ilmu',
        titleAr: 'رحلة طلب العلم',
        lines: [
            'كان أحمد طالبا مجتهدا يحب العلم وأهله.',
            'يذهب كل يوم إلى المدرسة قبل شروق الشمس ويرجع بعد العصر.',
            'في المدرسة يتعلم النحو والصرف والفقه ويحفظ القرآن.',
            'إذا أشكل عليه شيء سأل معلمه ولم يستح من السؤال.',
            'وفي البيت يراجع دروسه ويكتب واجباته ثم ينام مبكرا.',
            'هكذا يكون طالب العلم: مجتهدا صابرا محبا للخير.',
        ],
        meanings: [
            'Ahmad adalah siswa yang rajin, mencintai ilmu dan para pemiliknya.',
            'Setiap hari ia pergi ke sekolah sebelum matahari terbit dan pulang setelah Asar.',
            'Di sekolah ia belajar nahwu, sharaf, dan fikih, serta menghafal Al-Qur\'an.',
            'Jika ada sesuatu yang sulit baginya, ia bertanya kepada gurunya dan tidak malu bertanya.',
            'Dan di rumah ia mengulang pelajarannya, menulis tugas-tugasnya, lalu tidur lebih awal.',
            'Demikianlah seharusnya penuntut ilmu: rajin, sabar, dan mencintai kebaikan.',
        ],
        questions: [
            {
                id: 'qr_14_q1',
                question: 'Pelajaran apa saja yang dipelajari Ahmad di sekolah?',
                options: ['Matematika, fisika, dan kimia', 'Nahwu, sharaf, dan fikih', 'Sejarah, geografi, dan bahasa', 'Olahraga, seni, dan musik'],
                correctAnswer: 'Nahwu, sharaf, dan fikih',
                explanation: 'Baris ketiga: في المدرسة يتعلم النحو والصرف والفقه — di sekolah ia belajar nahwu, sharaf, dan fikih.',
            },
            {
                id: 'qr_14_q2',
                question: 'Apa yang dilakukan Ahmad jika ada yang sulit baginya?',
                options: ['Diam saja', 'Bertanya kepada gurunya tanpa malu', 'Menyerah dan pulang', 'Menunggu teman menjelaskan'],
                correctAnswer: 'Bertanya kepada gurunya tanpa malu',
                explanation: 'Baris keempat: إذا أشكل عليه شيء سأل معلمه ولم يستح من السؤال — jika ada sesuatu yang sulit, ia bertanya kepada gurunya dan tidak malu bertanya.',
            },
            {
                id: 'qr_14_q3',
                question: 'Bagaimana penuntut ilmu seharusnya menurut penutup teks?',
                options: ['Pintar, kaya, dan terkenal', 'Rajin, sabar, dan mencintai kebaikan', 'Cepat, kuat, dan berani', 'Tenang, pendiam, dan penyendiri'],
                correctAnswer: 'Rajin, sabar, dan mencintai kebaikan',
                explanation: 'Baris keenam: هكذا يكون طالب العلم: مجتهدا صابرا محبا للخير — demikianlah penuntut ilmu: rajin, sabar, dan mencintai kebaikan.',
            },
        ],
    },
];

export const getQiraahByChapter = (chapterId: number): QiraahText | undefined =>
    qiraahTexts.find((t) => t.chapterId === chapterId);
