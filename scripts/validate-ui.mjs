import fs from 'node:fs';
import path from 'node:path';

const roots = ['src/app', 'src/components'];
const errors = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) checkFile(fullPath);
  }
}

function checkFile(file) {
  const source = fs.readFileSync(file, 'utf8');

  if (source.includes('target={isHttp ? "_blank" : undefined}') && !source.includes('noopener noreferrer')) {
    errors.push(`${file} opens external links without noopener noreferrer.`);
  }

  const imgMatches = source.match(/<img[\s\S]*?>/g) ?? [];
  for (const img of imgMatches) {
    if (!/\salt=/.test(img)) errors.push(`${file} contains an image without alt text.`);
    if (!/\swidth=/.test(img) || !/\sheight=/.test(img)) errors.push(`${file} contains an image without width and height attributes.`);
  }

  if (source.includes('<form')) errors.push(`${file} contains a form, which is out of scope for this portfolio version.`);

  if (source.includes('duration-250')) {
    errors.push(`${file} uses duration-250, which is not a default Tailwind duration class. Use duration-200 or configure it explicitly.`);
  }

  if (source.includes('<Link') && /href=\{?['\"]\/downloads\//.test(source)) {
    errors.push(`${file} should render public download assets with a normal anchor, not Next Link prefetch/navigation.`);
  }
}


for (const root of roots) walk(root);

const buttonSource = fs.readFileSync('src/components/Button.tsx', 'utf8');
if (!buttonSource.includes('sizeClasses')) {
  errors.push('Button.tsx should keep size classes separate from variants to avoid Tailwind padding conflicts.');
}

if (errors.length) {
  console.error('UI validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('UI validation passed.');
