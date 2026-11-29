// Audit bank soal: laporkan soal yang jumlah pilihannya bukan 4.
// Dijalankan dari root repo:  node audit_questions.js
//
// CATATAN: versi lama skrip ini memakai regex /'[^']*'/g untuk menghitung
// pilihan, yang PECAH begitu ada tanda kutip di dalam teks pilihan
// (mis. 'Fi\'il' terhitung dua kali). Hasilnya ~550 peringatan palsu.
// Versi ini memakai tokenizer string yang benar (menangani \').

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'src', 'data');
if (!fs.existsSync(dataDir)) {
    console.error('Data directory not found:', dataDir);
    process.exit(1);
}

const files = fs.readdirSync(dataDir).filter(f => f.startsWith('questions_') && f.endsWith('.ts'));

console.log(`Scanning ${files.length} files...`);

// Hitung string literal di dalam teks array, dengan benar menangani \'
function countStringLiterals(arrayText) {
    const matches = arrayText.match(/'(?:\\.|[^'\\])*'/g);
    return matches ? matches.length : 0;
}

const logs = [];
let total = 0;
let flagged = 0;

files.forEach(file => {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf-8');
    const regex = /id:\s*'([^']+)'[\s\S]*?options:\s*\[([\s\S]*?)\]/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        const id = match[1];
        const optionsCount = countStringLiterals(match[2]);
        total++;
        if (optionsCount !== 4) {
            flagged++;
            const msg = `[ALERT] File: ${file} | ID: ${id} | Options: ${optionsCount}`;
            console.log(msg);
            logs.push(msg);
        }
    }
});

const header = [
    `# Audit bank soal — ${new Date().toISOString().slice(0, 10)}`,
    `# Total soal: ${total} | Jumlah pilihan bukan 4: ${flagged}`,
    '# Catatan: soal tutorial (2 pilihan = Benar/Salah) dan 3 soal kalam',
    '# (5 pilihan) memang dirancang begitu — bukan bug.',
    '',
].join('\n');

fs.writeFileSync(path.join(__dirname, 'audit_result.txt'), header + logs.join('\n') + '\n', 'utf-8');
console.log(`Scan complete. ${total} questions, ${flagged} flagged. Results written to audit_result.txt`);
