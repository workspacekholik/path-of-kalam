const fs = require('fs');
const path = require('path');

const directory = './src/data';
const targetFiles = ['questions_dhamir.ts', 'questions_tashrif.ts', 'questions_filiyah.ts', 'questions_ismiyah.ts'];

const VOCALIZATION_MAP = {
    'Huwa': 'هُوَ', 'Huma': 'هُمَا', 'Hum': 'هُمْ', 'Hiya': 'هِيَ', 'Hunna': 'هُنَّ',
    'Anta': 'أَنْتَ', 'Antuma': 'أَنْتُمَا', 'Antum': 'أَنْتُمْ', 'Anti': 'أَنْتِ', 'Antunna': 'أَنْتُنَّ',
    'Ana': 'أَنَا', 'Nahnu': 'نَحْنُ',
    'Katabta': 'كَتَبْتَ', 'Katabti': 'كَتَبْتِ', 'Katabtu': 'كَتَبْتُ', 'Katabat': 'كَتَبَتْ', 'Kataba': 'كَتَبَ', 'Katabu': 'كَتَبُوا',
    'Jalasta': 'جَلَسْتَ', 'Jalasti': 'جَلَسْتِ', 'Jalastu': 'جَلَسْتُ', 'Jalasat': 'جَلَسَتْ', 'Jalasa': 'جَلَسَ',
    'Dzahabta': 'ذَهَبْتَ', 'Dzahabti': 'ذَهَبْتِ', 'Dzahabtu': 'ذَهَبْتُ', 'Dzahabat': 'ذَهَبَتْ', 'Dzahaba': 'ذَهَبَ',
    'Nasharta': 'نَصَرْتَ', 'Nasharti': 'نَصَرْتِ', 'Nashartu': 'نَصَرْتُ', 'Nashara': 'نَصَرَ',
    'Fa\'alta': 'فَعَلْتَ', 'Fa\'alti': 'فَعَلْتِ', 'Fa\'altu': 'فَعَلْتُ', 'Fa\'alat': 'فَعَلَتْ', 'Fa\'ala': 'فَعَلَ',
    'Qulta': 'قُلْتَ', 'Qulti': 'قُلْتِ', 'Qultu': 'قُلْتُ', 'Qola': 'قَالَ',
    'Taf\'alu': 'تَفْعَلُ', 'Taf\'alina': 'تَفْعَلِيْنَ', 'Taf\'aluna': 'تَفْعَلُوْنَ', 'Taf\'alna': 'تَفْعَلْنَ',
    'Tajlisu': 'تَجْلِسُ', 'Tajlisina': 'تَجْلِسِيْنَ',
    'Taktubuna': 'تَكْتُبُوْنَ', 'Taktubna': 'تَكْتُبْنَ',
    'Ijlis': 'اِجْلِسْ', 'Ijlisii': 'اِجْلِسِيْ',
    'Uktub': 'اُكْتُبْ', 'Uktubii': 'اُكْتُبِيْ',
    'Idzhab': 'اِذْهَبْ', 'Idzhabii': 'اِذْهَبِيْ'
};

function getVocalized(latin, gundul) {
    if (!latin) return gundul;
    for (const [key, value] of Object.entries(VOCALIZATION_MAP)) {
        if (latin.toLowerCase().includes(key.toLowerCase())) {
            // console.log(`Matched ${latin} with ${key} -> ${value}`);
            return value;
        }
    }
    return gundul;
}

targetFiles.forEach(file => {
    const filePath = path.join(directory, file);
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');

    // Use a more permissive regex that handles potential spacing issues
    const regex = /(options:\s*\[[\s\S]*?\])\s*,\s*(optionsAr:\s*\[[\s\S]*?\])/g;

    let newContent = content.replace(regex, (match, latinPart, arabicPart) => {
        // Extract inner content of brackets
        const latinInner = latinPart.match(/\[([\s\S]*?)\]/)[1];
        const arabicInner = arabicPart.match(/\[([\s\S]*?)\]/)[1];

        const parseArray = (block) => block.split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));

        const latinOpts = parseArray(latinInner);
        const arabOpts = parseArray(arabicInner);

        const newArabOpts = arabOpts.map((arab, index) => {
            const latin = latinOpts[index];
            const vocalized = getVocalized(latin, arab);
            if (vocalized !== arab) {
                console.log(`[${file}] Updating: ${arab} -> ${vocalized} (Latin: ${latin})`);
            }
            return vocalized;
        });

        const arabicReconstructed = newArabOpts.map(s => `'${s}'`).join(', ');

        // Preserve indentation (assuming 8 spaces)
        return `${latinPart},\n        optionsAr: [${arabicReconstructed}]`;
    });

    if (newContent !== content) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Saved changes to ${file}`);
    } else {
        console.log(`No changes for ${file}`);
    }
});
