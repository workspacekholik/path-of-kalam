// Learning Materials Database
// Organized by Chapter ID

export interface StudyMaterial {
    chapterId: number;
    title: string;
    type: 'table' | 'text' | 'list';
    content: string | string[] | { [key: string]: string }[];
    description?: string;
}

export const studyMaterials: StudyMaterial[] = [
    // Chapter 1: Dhamir
    {
        chapterId: 1,
        title: 'Kitab Dhamir (Kata Ganti)',
        type: 'list', // Changed to list to support mixed content better, or keep table if just for the list. Let's use list for rich text.
        description: 'Pengenalan Isim Dhamir (اسم الضمير): Definisi dan Pembagiannya.',
        content: [
            '**1. Definisi Isim Dhamir:**',
            'Kata Ganti untuk orang pertama (Mutakallim), kedua (Mukhatab), atau ketiga (Ghaib).',
            '**Contoh:**',
            '- هُوَ (Dia laki-laki)',
            '- أَنَا (Saya)',
            '',
            '**2. Pembagian Dhamir:**',
            '**A. Dhamir Munfashil (الضمير المنفصل)**',
            '**Definisi:** Dhamir yang berdiri sendiri dari kata lain.',
            '**Contoh:** هُوَ، هِيَ، أَنْتَ، أَنَا.',
            '',
            '**B. Dhamir Muttashil (الضمير المتصل)**',
            '**Definisi:** Dhamir yang menempel pada kata lain.',
            '**Contoh:** كِتَابُـ**هُ** (Bukunya), قَلَمِـ**ي** (Penaku).',
        ]
    },

    // Chapter 2: Tashrif Lughawi
    {
        chapterId: 2,
        title: 'Kitab Tashrif Lughawi',
        type: 'list',
        description: 'Perubahan bentuk istilah berdasarkan Dhamir (14 Pelaku).',
        content: [
            '**1. Definisi Tashrif Lughawi (التصريف اللغوي):**',
            'Perubahan bentuk kata berdasarkan subjek/pelaku (الضمير).',
            '**Contoh:**',
            '- (هُوَ) -> فَعَلَ (Dia 1 Lk telah berbuat)',
            '- (هُمَا) -> فَعَلَا (Mereka 2 Lk telah berbuat)',
            '- (هُمْ) -> فَعَلُوا (Mereka banyak Lk telah berbuat)',
            '',
            '**2. Pola Perubahan (Fi\'il Madhi / الفعل الماضي):**',
            '**A. Ghaib (الغائب)**',
            '**Definisi:** Untuk orang yang dibicarakan.',
            '**Contoh:** كَتَبَ (هُوَ) - كَتَبَا (هُمَا) - كَتَبُوا (هُمْ).',
            '',
            '**B. Mukhatab (المخاطب)**',
            '**Definisi:** Untuk lawan bicara.',
            '**Contoh:** كَتَبْتَ (أَنْتَ) - كَتَبْتُمَا (أَنْتُمَا) - كَتَبْتُمْ (أَنْتُمْ).',
            '',
            '**C. Mutakallim (المتكلم)**',
            '**Definisi:** Untuk pembicara.',
            '**Contoh:** كَتَبْتُ (أَنَا) - كَتَبْنَا (نَحْنُ).',
        ]
    },

    // Chapter 3: Tashrif Istilahi
    {
        chapterId: 3,
        title: 'Kitab Tashrif Istilahi',
        type: 'list',
        description: 'Perubahan kata ke berbagai bentuk makna (Wazan / الأوزان).',
        content: [
            '**1. Definisi Tashrif Istilahi (التصريف الاصطلاحي):**',
            '**Definisi:** Perubahan satu kata dasar (Masdar / المصدر) ke berbagai bentuk untuk makna yang berbeda.',
            '**Contoh:**',
            '- نَصَرَ (Menolong) -> نَاصِرٌ (Penolong) -> مَنْصُورٌ (Ditolong).',
            '',
            '**2. 10 Bentuk Utama (Sighat / الصيغ):**',
            '**A. Fi\'il (الفعل)**',
            '**Definisi:** Menunjukkan perbuatan dan waktu.',
            '**Contoh:** Madhi (نَصَرَ - Telah), Mudhari (يَنْصُرُ - Sedang), Amr (اُنْصُرْ - Perintah).',
            '',
            '**B. Isim Fa\'il & Maf\'ul (اسم الفاعل واسم المفعول)**',
            '**Definisi:** Pelaku dan Objek.',
            '**Contoh:** Fa\'il (نَاصِرٌ - Penolong), Maf\'ul (مَنْصُوْرٌ - Yang ditolong).',
            '',
            '**C. Isim Zaman & Makan (اسم الزمان واسم المكان)**',
            '**Definisi:** Waktu dan Tempat kejadian.',
            '**Contoh:** مَنْصَرٌ (Waktu/Tempat menolong).',
            '',
            '**D. Isim Alat (اسم الآلة)**',
            '**Definisi:** Alat melakukan perbuatan.',
            '**Contoh:** مِنْصَرٌ (Alat menolong).',
        ]
    },

    // Chapter 4: Kalam
    {
        chapterId: 4,
        title: 'Bab Kalam (الكلام)',
        type: 'list',
        description: 'Definisi Kalam menurut Ulama Nahwu (Jurumiyah).',
        content: [
            '**1. Definisi Kalam (الكلام):**',
            'Kalam adalah ucapan yang tersusun, bermakna sempurna, dan berbahasa Arab.',
            '**Contoh:**',
            '- زَيْدٌ قَائِمٌ (Zaid berdiri)',
            '- اللهُ أَكْبَرُ (Allah Maha Besar)',
            '',
            '**2. Pembagian Kata (أقسام الكلمة):**',
            '**A. Isim (الاسم)**',
            '**Definisi:** Kata yang menunjukkan makna benda, sifat, atau nama.',
            '**Contoh:** كِتَابٌ (Buku), مُحَمَّدٌ (Muhammad).',
            '',
            '**B. Fi\'il (الفعل)**',
            '**Definisi:** Kata yang menunjukkan perbuatan terikat waktu.',
            '**Contoh:** كَتَبَ (Telah menulis), يَكْتُبُ (Sedang menulis).',
            '',
            '**C. Huruf (الحرف)**',
            '**Definisi:** Kata yang tidak memiliki makna kecuali bersambung dengan kata lain.',
            '**Contoh:** فِي (Di dalam), عَلَى (Di atas).',
        ]
    },

    // Chapter 5: I'rab
    {
        chapterId: 5,
        title: 'Bab I\'rab (الإعراب)',
        type: 'list',
        description: 'Perubahan akhir kata karena perbedaan Amil.',
        content: [
            '**1. Definisi I\'rab (الإعراب):**',
            'Perubahan akhir kata karena perbedaan faktor (amil) yang masuk, baik tampak (lafadz) atau dikira-kira (taqdir).',
            '**Contoh:**',
            '- Rafa\': جَاءَ **زَيْدٌ** (Zaid datang)',
            '- Nashab: رَأَيْتُ **زَيْدًا** (Saya melihat Zaid)',
            '- Jar: مَرَرْتُ **بِزَيْدٍ** (Saya bertemu Zaid)',
            '',
            '**2. Pembagian I\'rab (أقسام الإعراب):**',
            '**A. Rafa\' (الرَّفْعُ)**',
            '**Definisi:** Keadaan kata yang umumnya ditandai dengan Dhommah.',
            '**Contoh:** يَقُوْمُ زَيْدٌ (Zaid berdiri).',
            '',
            '**B. Nashab (النَّصْبُ)**',
            '**Definisi:** Keadaan kata yang umumnya ditandai dengan Fathah.',
            '**Contoh:** لَنْ يَضْرِبَ (Dia tidak akan memukul).',
            '',
            '**C. Khafadh/Jar (الخَفْضُ / الجَرُّ)**',
            '**Definisi:** Keadaan kata yang umumnya ditandai dengan Kasrah (KHUSUS ISIM / الاسم).',
            '**Contoh:** فِي الْمَسْجِدِ (Di dalam masjid).',
            '',
            '**D. Jazm (الجَزْمُ)**',
            '**Definisi:** Keadaan kata yang umumnya ditandai dengan Sukun (KHUSUS FI\'IL / الفعل).',
            '**Contoh:** لَمْ يَلِدْ (Dia tidak beranak).',
        ]
    },

    // Chapter 6: Jumlah Ismiyah
    {
        chapterId: 6,
        title: 'Kitab Jumlah Ismiyah (الجملة الاسمية)',
        type: 'list',
        description: 'Pembahasan Mubtada\' dan Khabar secara mendalam.',
        content: [
            '**1. Definisi Jumlah Ismiyah (الجملة الاسمية):**',
            'Kalimat yang diawali dengan Isim/الاسم (Kata Benda/Nama).',
            '**Contoh:**',
            '- مُحَمَّدٌ رَسُولُ اللهِ (Muhammad adalah utusan Allah).',
            '- الْبَيْتُ كَبِيرٌ (Rumah itu besar).',
            '',
            '**2. Komponen Utama:**',
            '**A. Mubtada\' (المبتدأ)**',
            '**Definisi:** Isim Marfu\' (الاسم المرفوع) di awal kalimat yang menjadi pokok pembicaraan.',
            '**Contoh:** **الْعِلْمُ** نُورٌ (Ilmu itu cahaya).',
            '',
            '**B. Khabar (الخبر)**',
            '**Definisi:** Isim Marfu\' (الاسم المرفوع) yang menjelaskan keadaan Mubtada\' dan menyempurnakan makna.',
            '**Contoh:** الْعِلْمُ **نُورٌ** (Ilmu itu *cahaya*).',
            '',
            '**3. Jenis Khabar (أنواع الخبر):**',
            '- **Mufrad (Tunggal):** Satu kata. Contoh: زَيْدٌ **قَائِمٌ**.',
            '- **Ghairu Mufrad (Bukan Tunggal):** Kalimat (Jumlah) atau Serupa Kalimat (Syibhul Jumlah). Contoh: زَيْدٌ **فِي الْبَيْتِ**.',
        ]
    },

    // Chapter 7: Jumlah Fi'liyah
    {
        chapterId: 7,
        title: 'Kitab Fa\'il (الفاعل)',
        type: 'list',
        description: 'Pembahasan Fa\'il dan pembagiannya.',
        content: [
            '**1. Definisi Jumlah Fi\'liyah (الجملة الفعلية):**',
            'Kalimat yang diawali dengan Fi\'il/الفعل (Kata Kerja).',
            '**Contoh:**',
            '- جَاءَ نَصْرُ اللهِ (Telah datang pertolongan Allah).',
            '- يَكْتُبُ زَيْدٌ (Zaid sedang menulis).',
            '',
            '**2. Komponen Utama:**',
            '**A. Fi\'il (الفعل)**',
            '**Definisi:** Kata kerja yang terletak di awal kalimat (selalu Mufrad/Tunggal meskipun pelakunya jamak).',
            '**Contoh:** **قَامَ** الزَّيْدُونَ (Para Zaid telah berdiri - Tetap "Qama", bukan "Qamu").',
            '',
            '**B. Fa\'il (الفاعل)**',
            '**Definisi:** Isim Marfu\' (الاسم المرفوع) yang terletak SETELAH Fi\'il yang melakukan perbuatan.',
            '**Contoh:** قَامَ **زَيْدٌ** (Zaid telah berdiri).',
            '',
            '**Catatan:** Jika pelaku tidak disebutkan, maka ada Naibul Fa\'il (نائب الفاعل) untuk Fi\'il Pasif.',
        ]
    },

    // Chapter 8: Al-Af'al
    {
        chapterId: 8,
        title: 'Kitab Al-Af\'al (الأفعال)',
        type: 'list',
        description: 'Rincian hukum I\'rab dan Bina pada Fi\'il.',
        content: [
            '**1. Hukum Dasar Fi\'il (أحكام الفعل):**',
            'Fi\'il terbagi menjadi Mabni (المبني) dan Mu\'rab (المعرب).',
            '',
            '**2. Rincian Hukum:**',
            '**A. Fi\'il Madhi (الفعل الماضي)**',
            '**Hukum:** Selamanya MABNI.',
            '**Contoh:** ضَرَبَ (Mabni Fathah), ضَرَبْتُ (Mabni Sukun).',
            '',
            '**B. Fi\'il Amr (فعل الأمر)**',
            '**Hukum:** Selamanya MABNI.',
            '**Contoh:** اِضْرِبْ (Mabni Sukun), اِضْرِبُوا (Mabni Hazfun Nun).',
            '',
            '**C. Fi\'il Mudhari (الفعل المضارع)**',
            '**Hukum:** Umumnya MU\'RAB, kecuali bersambung Nun Niswah/Taukid.',
            '**Contoh:**',
            '- Rafa\': يَضْرِبُ (Yadhribu)',
            '- Nashab: لَنْ يَضْرِبَ (Lan Yadhriba)',
            '- Jazm: لَمْ يَضْرِبْ (Lam Yadhrib)',
        ]
    },

    // Chapter 9: Marfu'at
    {
        chapterId: 9,
        title: 'Kitab Marfu\'atul Asma (مرفوعات الأسماء)',
        type: 'list',
        description: '7 Kelompok Isim yang Wajib Rafa\'.',
        content: [
            '**1. Definisi Marfu\'at (المرفوعات):**',
            'Isim-isim yang wajib dibaca Rafa\' (Baris depan/Dhommah dan tanda penggantinya).',
            '',
            '**2. 7 Kelompok Marfu\'at:**',
            '1. **Fa\'il (الفاعل):** (جَاءَ **زَيْدٌ**).',
            '2. **Na\'ibul Fa\'il (نائب الفاعل):** (ضُرِبَ **زَيْدٌ**).',
            '3. **Mubtada\' (المبتدأ):** (**اللهُ** رَبُّنَا).',
            '4. **Khabar (الخبر):** (مُحَمَّدٌ **رَسُولُ** اللهِ).',
            '5. **Isim Kana (اسم كان):** (كَانَ **اللهُ** غَفُورًا).',
            '6. **Khabar Inna (خبر إنّ):** (إِنَّ اللهَ **غَفُورٌ**).',
            '7. **Tabi\' (التابع):** Na\'at, Athaf, Taukid, Badal.',
        ]
    },

    // Chapter 10: Mansubat
    {
        chapterId: 10,
        title: 'Kitab Mansubatul Asma (منصوبات الأسماء)',
        type: 'list',
        description: '15 Kelompok Isim yang Wajib Nashab.',
        content: [
            '**1. Definisi Manshubat (المنصوبات):**',
            'Isim-isim yang wajib dibaca Nashab (Baris atas/Fathah dan tanda penggantinya).',
            '',
            '**2. 15 Kelompok Manshubat:**',
            '1. **Maf\'ul Bih (المفعول به):** (قَرَأْتُ **الْكِتَابَ**).',
            '2. **Mashdar/Maf\'ul Muthlaq (المصدر / المفعول المطلق):** (عَلِمْتُ **عِلْمًا**).',
            '3. **Zharaf Zaman (ظرف الزمان):** (صُمْتُ **يَوْمَ** الْخَمِيسِ).',
            '4. **Zharaf Makan (ظرف المكان):** (جَلَسْتُ **أَمَامَ** الْأُسْتَاذِ).',
            '5. **Hal (الحال):** (جَاءَ زَيْدٌ **رَاكِبًا**).',
            '6. **Tamyiz (التمييز):** (طَابَ مُحَمَّدٌ **نَفْسًا**).',
            '7. **Mustatsna (المستثنى):** (قَامَ الْقَوْمُ إِلَّا **زَيْدًا**).',
            '8. **La Nafiyah Lil Jinsi (لا النافية للجنس):** (لَا **رَجُلَ** فِي الدَّارِ).',
            '9. **Munada (المنادى):** (يَا **عَبْدَ** اللهِ).',
            '10. **Maf\'ul Li Ajlih (المفعول لأجله):** (قُمْتُ **إِجْلَالًا**).',
            '11. **Maf\'ul Ma\'ah (المفعول معه):** (سِرْتُ **وَالنِّيلَ**).',
            '12. **Khabar Kana (خبر كان):** (كَانَ اللهُ **عَلِيمًا**).',
            '13. **Isim Inna (اسم إنّ):** (إِنَّ **اللهَ** غَفُورٌ).',
            '14. **Isim Zhanna wa Akhawatuha (اسم ظنّ وأخواتها):** (ظَنَنْتُ **زَيْدًا قَائِمًا**).',
            '15. **Tabi\' (التابع):** Na\'at (النعت), Athaf (العطف), Taukid (التوكيد), Badal (البدل).',
        ]
    },

    // Chapter 11: Makhfudzat
    {
        chapterId: 11,
        title: 'Kitab Makhfudzatul Asma (مخفوضات الأسماء)',
        type: 'list',
        description: '3 Sebab Isim dibaca Jar/Khafdh.',
        content: [
            '**1. Definisi Makhfudzat (المخفوضات):**',
            'Isim-isim yang wajib dibaca Jar/Khafadh (الخفض / الجر).',
            '',
            '**2. 3 Sebab Jar:**',
            '**A. Huruf Jar:**',
            'Min, Ila, An, Ala, Fi, Rubba, Ba, Kaf, Lam, Huruf Qasam (Wawu, Ba, Ta).',
            'Contoh: **مِنَ الْمَسْجِدِ** (Minal Masjidi).',
            '',
            '**B. Idhafah (الإضافة):**',
            'Gabungan Mudhaf (المضاف) + Mudhaf Ilaih (المضاف إليه).',
            'Contoh: **رَسُولُ اللهِ** (Rasulullah).',
            '',
            '**C. Tabi\' (التابع):**',
            'Na\'at, Athaf, Taukid, Badal yang mengikuti Isim Majrur (الاسم المجرور).',
            'Contoh: **مَرَرْتُ بِزَيْدٍ الْكَرِيمِ** (Bi Zaidin Al-Karimi).',
        ]
    },

    // Chapter 12: Kalimat Sederhana
    {
        chapterId: 12,
        title: 'Kitab Al-Jumlatul Basithah (الجملة البسيطة)',
        type: 'list',
        description: 'Panduan menyusun kalimat sederhana: Ismiyah dan Fi\'liyah.',
        content: [
            '**1. Konsep Kalimat Sederhana:**',
            'Kalimat yang tersusun dari unsur inti saja (Subjek + Predikat) atau ditambah Objek.',
            '',
            '**2. Pola Jumlah Fi\'liyah (Kalimat Verbal):**',
            '**A. Fi\'il + Fa\'il (Kata Kerja + Pelaku)**',
            '**Contoh:**',
            '- جَلَسَ زَيْدٌ (Zaid telah duduk).',
            '- يَقُومُ الْمُدَرِّسُ (Guru sedang berdiri).',
            '',
            '**B. Fi\'il + Fa\'il + Maf\'ul Bih (Kerja + Pelaku + Objek)**',
            '**Contoh:**',
            '- قَرَأَ مُحَمَّدٌ الْقُرْآنَ (Muhammad membaca Al-Quran).',
            '- يَكْتُبُ الطَّالِبُ الدَّرْسَ (Siswa menulis pelajaran).',
            '',
            '**3. Pola Jumlah Ismiyah (Kalimat Nominal):**',
            '**A. Mubtada\' + Khabar Mufrad**',
            '**Contoh:**',
            '- اللهُ كَرِيمٌ (Allah Maha Mulia).',
            '- الْبَيْتُ نَظِيفٌ (Rumah itu bersih).',
        ]
    },

    // Chapter 13: Kalimat Kompleks
    {
        chapterId: 13,
        title: 'Kitab Al-Jumlatul Murakkabah (الجملة المركبة)',
        type: 'list',
        description: 'Mengembangkan kalimat dengan keterangan dan pelengkap.',
        content: [
            '**1. Perluasan dengan Keterangan (Jar-Majrur & Zharaf):**',
            'Menambahkan informasi tempat atau waktu.',
            '**Contoh:**',
            '- يُصَلِّي الْمُسْلِمُ **فِي الْمَسْجِدِ** (Muslim shalat *di masjid*).',
            '- الْكِتَابُ **فَوْقَ الْمَكْتَبِ** (Buku itu *di atas meja*).',
            '',
            '**2. Perluasan dengan Sifat (Na\'at) & Sandaran (Idhafah):**',
            'Menjelaskan detail benda.',
            '**Contoh:**',
            '- قَرَأْتُ كِتَابَ **التَّارِيخِ الْجَدِيدَ** (Saya membaca buku *sejarah yang baru*).',
            '- هَذَا **مَسْجِدٌ كَبِيرٌ** (Ini adalah *masjid yang besar*).',
            '',
            '**3. Pengaruh Amil (Inna & Kana):**',
            'Merubah status I\'rab kalimat.',
            '**Contoh:**',
            '- كَانَ الْجَوُّ **بَارِدًا** (Cuaca tadi *dingin*).',
            '- إِنَّ اللهَ **غَفُورٌ** (Sesungguhnya Allah *Maha Pengampun*).',
        ]
    },

    // Chapter 14: Multi-Kalimat
    {
        chapterId: 14,
        title: 'Kitab Al-Jumal Al-Muta\'addidah (الجمل المتعددة)',
        type: 'list',
        description: 'Menyusun paragraf dan cerita pendek.',
        content: [
            '**1. Kata Sambung (Athaf):**',
            'Menghubungkan antar kalimat agar mengalir.',
            '- **Wawu (وَ):** Dan/Serta (Kesetaraan).',
            '- **Fa (فَ):** Maka/Lalu (Urutan langsung).',
            '- **Tsumma (ثُمَّ):** Kemudian (Urutan dengan jeda).',
            '',
            '**2. Contoh Paragraf Pendek:**',
            '**Teks:**',
            'دَخَلَ الْأُسْتَاذُ الْفَصْلَ، فَقَامَ التَّلَامِيذُ احْتِرَامًا لَهُ. ثُمَّ جَلَسُوا وَفَتَحُوا الْكُتُبَ.',
            '**Artinya:**',
            'Ustaz masuk kelas, *lalu* para murid berdiri menghormatinya. *Kemudian* mereka duduk dan membuka buku.',
            '',
            '**3. Analisis:**',
            '- **Dakhala:** Fi\'il Madhi.',
            '- **Al-Fashla:** Maf\'ul Bih.',
            '- **Fa (ف):** Huruf Athaf.',
            '- **Qama:** Fi\'il Ma\'thuf (Mengikut hukum sebelumnya).',
        ]
    }
];

export const getMaterialByChapter = (chapterId: number) => {
    return studyMaterials.find(m => m.chapterId === chapterId);
};
