import fs from 'node:fs';

const errors = [];

function requireFile(file) {
  if (!fs.existsSync(file)) errors.push(`Missing required SEO/public file: ${file}`);
}

requireFile('public/favicon.svg');
requireFile('public/site.webmanifest');
requireFile('public/images/og/nsikak-menim-og.svg');
requireFile('public/images/og/nsikak-menim-og.png');

const layout = fs.readFileSync('src/app/layout.tsx', 'utf8');
const sitemap = fs.readFileSync('src/app/sitemap.ts', 'utf8');
const robots = fs.readFileSync('src/app/robots.ts', 'utf8');
const site = fs.readFileSync('src/lib/site.ts', 'utf8');
const pages = [
  'src/app/page.tsx',
  'src/app/work/page.tsx',
  'src/app/about/page.tsx',
  'src/app/work/[slug]/page.tsx',
];

const requiredLayoutSnippets = [
  'metadataBase',
  'alternates',
  'openGraph',
  'twitter',
  'manifest',
  'icons',
  'application/ld+json',
  'personJsonLd',
  'themeColor',
];

for (const snippet of requiredLayoutSnippets) {
  if (!layout.includes(snippet)) errors.push(`layout.tsx is missing SEO snippet: ${snippet}`);
}

if (!site.includes('fallbackSiteUrl')) errors.push('site.ts should define a fallback canonical production URL.');
if (!site.includes('NEXT_PUBLIC_SITE_URL')) errors.push('site.ts should support NEXT_PUBLIC_SITE_URL for deployment-specific canonical URLs.');
if (!site.includes('nsikak-menim-og.png')) errors.push('site.ts should use the PNG social preview for Open Graph/Twitter compatibility.');
if (!site.includes('Growth & Product Marketing Associate')) errors.push('site.ts is missing the professional title.');
if (!site.includes('Person')) errors.push('site.ts is missing Person JSON-LD data.');
if (!sitemap.includes('fullCaseStudyProjects')) errors.push('sitemap.ts does not include case-study routes.');
if (!robots.includes('sitemap')) errors.push('robots.ts does not reference sitemap.xml.');

for (const page of pages) {
  const source = fs.readFileSync(page, 'utf8');
  if (!source.includes('metadata') && !source.includes('generateMetadata')) errors.push(`${page} is missing page metadata.`);
  if (!source.includes('description')) errors.push(`${page} is missing a metadata description.`);
  if (page !== 'src/app/work/[slug]/page.tsx' && !source.includes('alternates')) {
    errors.push(`${page} is missing a canonical alternates entry.`);
  }
}

if (errors.length) {
  console.error('SEO validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('SEO validation passed. Metadata, canonical support, sitemap, robots, favicon, manifest, PNG social preview, and Person JSON-LD are present.');
