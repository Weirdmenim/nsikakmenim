import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const sourcePath = 'src/data/projects.ts';
const source = fs.readFileSync(sourcePath, 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
    esModuleInterop: true,
  },
});

const sandbox = {
  exports: {},
  module: { exports: {} },
};
vm.runInNewContext(compiled.outputText, sandbox, { filename: sourcePath });
const exported = { ...sandbox.exports, ...sandbox.module.exports };
const projects = exported.projects ?? [];
const errors = [];
const imagePaths = new Set();

for (const project of projects) {
  if (!project.hasCaseStudy) continue;

  const artifacts = project.visualArtifacts ?? [];
  if (!artifacts.length) {
    errors.push(`${project.slug} has no visual artifacts.`);
    continue;
  }

  const artifactsWithImages = artifacts.filter((artifact) => artifact.image);
  if (artifactsWithImages.length < Math.min(artifacts.length, 1)) {
    errors.push(`${project.slug} must include at least one integrated visual evidence asset.`);
  }

  for (const artifact of artifactsWithImages) {
    if (!artifact.image.startsWith('/images/evidence/')) {
      errors.push(`${project.slug} has an image outside /images/evidence/: ${artifact.image}`);
    }
    imagePaths.add(artifact.image);
    const fsPath = `public${artifact.image}`;
    if (!fs.existsSync(fsPath)) {
      errors.push(`${project.slug} references missing asset: ${fsPath}`);
      continue;
    }
    const stats = fs.statSync(fsPath);
    if (stats.size < 1000) {
      errors.push(`${fsPath} looks too small to be a meaningful visual evidence asset.`);
    }
  }
}

if (imagePaths.size < 10) {
  errors.push(`Expected at least 10 visual evidence assets, found ${imagePaths.size}.`);
}

if (errors.length) {
  console.error('Asset validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Asset validation passed. ${imagePaths.size} integrated visual evidence assets found.`);
