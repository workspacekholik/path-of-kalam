const fs = require('fs');
const path = require('path');

const directory = './src/data';
const files = fs.readdirSync(directory).filter(file => file.startsWith('questions') && file.endsWith('.ts'));

function removeHarokat(text) {
    // Remove common Arabic diacritics:
    // 064B-0652: Fathatan, Dammatan, Kasratan, Fatha, Damma, Kasra, Shadda, Sukun
    // 0670: Superscript Alef
    return text.replace(/[\u064B-\u0652\u0670]/g, '');
}

files.forEach(file => {
    const filePath = path.join(directory, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Apply removal to the entire file content
    // Since these unicode characters are strictly diacritics, they shouldn't exist in code logic
    const newContent = removeHarokat(content);

    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Processed ${file}`);
    } else {
        console.log(`No changes needed for ${file}`);
    }
});
