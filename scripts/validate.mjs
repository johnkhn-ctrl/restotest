import fs from 'node:fs';
import path from 'node:path';

const requiredFiles = [
  'public/index.html',
  'public/styles.css',
  'public/app.js',
  'public/data/menu.json',
  'functions/api/health.js',
  'functions/api/menu.js',
  'functions/api/orders.js',
  'wrangler.toml'
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.resolve(file))) {
    console.error(`Missing required file: ${file}`);
    process.exit(1);
  }
}

JSON.parse(fs.readFileSync('public/data/menu.json', 'utf8'));
console.log('Project validation passed.');
