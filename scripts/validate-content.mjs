import fs from 'node:fs';
import path from 'node:path';

const roots = ['src/app', 'src/components', 'src/data'];
const prohibited = [
  'lorem ipsum',
  'coming soon',
  'placeholder',
  'view case-study shell',
  'case-study shell',
  'fake metric',
  'fake testimonial',
  'disagreement',
  'mentor conflict',
  'presentation dispute',
  'unfair criticism',
  'challenged by a mentor',
  '<form',
];

const errors = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    if (entry.isFile() && /\.(ts|tsx|css|mjs)$/.test(entry.name)) {
      const source = fs.readFileSync(fullPath, 'utf8').toLowerCase();
      for (const phrase of prohibited) {
        if (source.includes(phrase)) {
          errors.push(`${fullPath} contains prohibited public-facing phrase: ${phrase}`);
        }
      }
    }
  }
}

for (const root of roots) walk(root);

const checks = [
  ['src/data/projects.ts', 'TechiesMatch — Crisis Communication and Brand Recovery'],
  ['src/data/projects.ts', 'https://gomentum-website.vercel.app/'],
  ['src/components/ContactCTA.tsx', 'mailto:nemenim@gmail.com'],
];

for (const [file, required] of checks) {
  const source = fs.readFileSync(file, 'utf8');
  if (!source.includes(required)) errors.push(`${file} is missing required content: ${required}`);
}

if (errors.length) {
  console.error('Content validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Content validation passed.');
