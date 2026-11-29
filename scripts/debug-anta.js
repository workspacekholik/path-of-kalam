const fs = require('fs');
const content = fs.readFileSync('./src/data/questions_dhamir.ts', 'utf8');
const regex = /(options:\s*\[[\s\S]*?\])\s*,\s*(optionsAr:\s*\[[\s\S]*?\])/g;

let match;
while ((match = regex.exec(content)) !== null) {
    const latin = match[1];
    const arab = match[2];
    if (latin.includes("'Anta'")) {
        console.log("Found Anta Block!");
        console.log("Latin:", latin);
        console.log("Arab:", arab);

        // Mock check
        if (arab.includes("أنت")) {
            console.log("Current Arab contains gundul Anta.");
        } else if (arab.includes("أَنْتَ")) {
            console.log("Current Arab contains vocalized Anta.");
        } else {
            console.log("Anta not found in Arab?");
        }
    }
}
