import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const errors = [];
const knownAppRoutes = new Set([
  '/',
  '/work',
  '/about',
  '/work/ohealth',
  '/work/buildguard-ai',
  '/work/gomentum',
  '/work/techiesmatch',
  '/work/freshnest',
]);

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(fullPath, files);
    if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

function validateHref(href, context) {
  if (!href || href.trim() !== href) errors.push(`${context} has an empty or padded href.`);
  if (href === '#') errors.push(`${context} uses a placeholder # href.`);

  if (href.startsWith('#')) {
    if (href.length < 2) errors.push(`${context} has an empty page-anchor href.`);
    return;
  }

  if (href.startsWith('mailto:')) {
    if (!/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(href)) errors.push(`${context} has an invalid mailto link: ${href}`);
    return;
  }

  if (href.startsWith('http')) {
    try {
      const url = new URL(href);
      if (!['http:', 'https:'].includes(url.protocol)) errors.push(`${context} uses an unsupported URL protocol: ${href}`);
    } catch {
      errors.push(`${context} has an invalid external URL: ${href}`);
    }
    return;
  }

  if (href.startsWith('/downloads/') || href.startsWith('/images/')) {
    const publicPath = `public${href}`;
    if (!fs.existsSync(publicPath)) errors.push(`${context} points to a missing public asset: ${href}`);
    return;
  }

  if (href.startsWith('/')) {
    if (!knownAppRoutes.has(href)) errors.push(`${context} points to an unknown internal route: ${href}`);
    return;
  }

  errors.push(`${context} has an unsupported href format: ${href}`);
}

for (const file of walk('src')) {
  const source = fs.readFileSync(file, 'utf8');
  const staticHrefMatches = source.matchAll(/href=["']([^"'{}]+)["']/g);
  for (const match of staticHrefMatches) validateHref(match[1], `${file} static href`);
}

const projectSource = fs.readFileSync('src/data/projects.ts', 'utf8');
const compiled = ts.transpileModule(projectSource, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
    esModuleInterop: true,
  },
});
const sandbox = { exports: {}, module: { exports: {} } };
vm.runInNewContext(compiled.outputText, sandbox, { filename: 'src/data/projects.ts' });
const exported = { ...sandbox.exports, ...sandbox.module.exports };
const projects = exported.projects ?? [];

for (const project of projects) {
  for (const link of project.links ?? []) validateHref(link.href, `${project.slug} project link`);
  for (const artifact of project.visualArtifacts ?? []) {
    if (artifact.image) validateHref(artifact.image, `${project.slug} visual artifact`);
  }
}

if (errors.length) {
  console.error('Link validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Link validation passed. Public assets, internal routes, mailto links, and project URLs are well-formed.');
