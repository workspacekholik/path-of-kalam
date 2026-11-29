const fs = require('fs');
const path = require('path');

const dataDir = 'c:/Users/Kholik Abdurohman/Projects/path-of-kalam/src/data';
if (!fs.existsSync(dataDir)) {
    console.error('Data directory not found');
    process.exit(1);
}

const files = fs.readdirSync(dataDir).filter(f => f.startsWith('questions_') && f.endsWith('.ts'));

console.log(`Scanning ${files.length} files...`);

const logs = [];

files.forEach(file => {
    const content = fs.readFileSync(path.join(dataDir, file), 'utf-8');
    const regex = /id:\s*'([^']+)'[\s\S]*?options:\s*\[([\s\S]*?)\]/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        const id = match[1];
        const optionsStr = match[2];
        const optionsCount = (optionsStr.match(/'[^']*'/g) || []).length;
        if (optionsCount !== 4) {
            const msg = `[ALERT] File: ${file} | ID: ${id} | Options: ${optionsCount}`;
            console.log(msg);
            logs.push(msg);
        }
    }
});

fs.writeFileSync('audit_result.txt', logs.join('\n'), 'utf-8');
console.log('Scan complete. Results written to audit_result.txt');
