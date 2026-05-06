import fs from 'node:fs';

const menuPath = 'public/data/menu.json';
const outputPath = 'functions/_shared/menu-data.js';
const menu = JSON.parse(fs.readFileSync(menuPath, 'utf8'));
const output = `export const menu = ${JSON.stringify(menu, null, 2)};\n\nexport default menu;\n`;
fs.writeFileSync(outputPath, output);
console.log(`Synced ${menuPath} -> ${outputPath}`);
