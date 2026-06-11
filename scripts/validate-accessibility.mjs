import fs from 'node:fs';
import path from 'node:path';

const errors = [];

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath, files);
    if (entry.isFile() && /\.(tsx|css)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

const layout = read('src/app/layout.tsx');
const nav = read('src/components/Navigation.tsx');
const globals = read('src/app/globals.css');
const contact = read('src/components/ContactCTA.tsx');

const required = [
  [layout, 'id="main-content"', 'Root layout must expose a skip-link target.'],
  [layout, 'tabIndex={-1}', 'Main content must be focusable after skip link activation.'],
  [layout, 'aria-label="Main content"', 'Main content should expose a clear accessible label.'],
  [nav, 'Skip to content', 'Navigation must include a skip link.'],
  [nav, 'aria-label="Main navigation"', 'Navigation landmark needs an accessible label.'],
  [nav, 'aria-expanded', 'Mobile menu button needs aria-expanded.'],
  [nav, 'aria-controls="mobile-menu"', 'Mobile menu button needs aria-controls.'],
  [nav, 'aria-current', 'Current navigation state should be exposed with aria-current.'],
  [contact, 'id="contact"', 'Contact section should have a stable anchor id.'],
  [globals, 'prefers-reduced-motion', 'Reduced-motion support is required.'],
  [globals, 'focus-visible', 'Visible focus states are required.'],
  [globals, '#main-content:focus-visible', 'Skip-link target should have a visible focus style.'],
  [globals, 'overflow-x: hidden', 'Global horizontal overflow protection is required.'],
];

for (const [source, snippet, message] of required) {
  if (!source.includes(snippet)) errors.push(message);
}

for (const file of walk('src')) {
  const source = read(file);
  const imgMatches = source.match(/<img[\s\S]*?>/g) ?? [];
  for (const img of imgMatches) {
    if (!/\salt=/.test(img)) errors.push(`${file} contains an image without alt text.`);
    if (!/\sloading=/.test(img)) errors.push(`${file} contains an image without a loading strategy.`);
    if (!/\swidth=/.test(img) || !/\sheight=/.test(img)) errors.push(`${file} contains an image without width and height attributes.`);
  }
  if (source.includes('<button') && !source.includes('aria-label') && !source.includes('aria-expanded')) {
    errors.push(`${file} contains a button without clear accessible context.`);
  }
  if (source.includes('<form')) errors.push(`${file} contains a contact form, which is out of scope.`);
}

if (errors.length) {
  console.error('Accessibility validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Accessibility validation passed. Skip link, landmarks, focus states, reduced motion, image alt text, and no-form contact model are in place.');
