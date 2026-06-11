import fs from 'node:fs';
import crypto from 'node:crypto';

const downloads = [
  {
    label: 'CV PDF',
    path: 'public/downloads/nsikak-menim-cv.pdf',
    minBytes: 50_000,
    expectedKeyword: 'Nsikak',
  },
  {
    label: 'Portfolio PDF',
    path: 'public/downloads/nsikak-menim-marketing-portfolio.pdf',
    minBytes: 100_000,
    expectedKeyword: 'Growth',
  },
];

const errors = [];

for (const item of downloads) {
  if (!fs.existsSync(item.path)) {
    errors.push(`${item.label} is missing at ${item.path}.`);
    continue;
  }

  const buffer = fs.readFileSync(item.path);
  const header = buffer.subarray(0, 5).toString('utf8');
  const bodyStart = buffer.subarray(0, Math.min(buffer.length, 10_000)).toString('latin1');
  const bodyFull = buffer.toString('latin1');
  const hash = crypto.createHash('sha256').update(buffer).digest('hex');

  if (header !== '%PDF-') {
    errors.push(`${item.label} does not start with a valid PDF header.`);
  }

  if (buffer.length < item.minBytes) {
    errors.push(`${item.label} is too small (${buffer.length} bytes). Expected at least ${item.minBytes} bytes.`);
  }

  if (/placeholder|coming soon|dummy pdf/i.test(bodyStart)) {
    errors.push(`${item.label} appears to contain placeholder text.`);
  }

  if (!bodyFull.includes('%%EOF')) {
    errors.push(`${item.label} is missing a PDF EOF marker.`);
  }

  if (!bodyFull.includes(item.expectedKeyword)) {
    console.warn(`${item.label} warning: expected keyword "${item.expectedKeyword}" was not found in raw PDF text. This can happen when PDFs compress text, so this is not treated as a failure.`);
  }

  console.log(`${item.label} verified: ${buffer.length} bytes, sha256=${hash}`);
}

if (errors.length) {
  console.error('Download validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Download validation passed. Final CV and portfolio PDFs are present and valid.');
