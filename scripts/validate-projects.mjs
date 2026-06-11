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
const projects = exported.projects;

const errors = [];
const warnings = [];

if (!Array.isArray(projects)) {
  errors.push('projects must be an array.');
} else {
  const slugs = new Set();
  const requiredSlugs = ['ohealth', 'buildguard-ai', 'gomentum', 'techiesmatch', 'freshnest'];

  for (const project of projects) {
    if (!project.slug) errors.push('A project is missing slug.');
    if (slugs.has(project.slug)) errors.push(`Duplicate slug found: ${project.slug}`);
    slugs.add(project.slug);

    if (!project.title || !project.shortTitle || !project.category || !project.summary) {
      errors.push(`${project.slug ?? 'Unknown project'} is missing required display fields.`);
    }

    if (project.hasCaseStudy && (!Array.isArray(project.visualArtifacts) || project.visualArtifacts.length === 0)) {
      errors.push(`${project.slug} is marked as a case study but has no visual artifacts.`);
    }

    for (const link of project.links ?? []) {
      if (!link.href || link.href.trim() === '') errors.push(`${project.slug} has an empty link href.`);
      if (link.href === '#') errors.push(`${project.slug} has a placeholder # link.`);
    }
  }

  for (const slug of requiredSlugs) {
    const project = projects.find((item) => item.slug === slug);
    if (!project) errors.push(`Missing required flagship project: ${slug}`);
    if (project && !project.hasCaseStudy) errors.push(`${slug} must have hasCaseStudy: true.`);
  }

  const caseStudies = projects.filter((item) => item.hasCaseStudy);
  if (caseStudies.length !== 5) {
    errors.push(`Expected exactly 5 full case studies, found ${caseStudies.length}.`);
  }

  const techiesMatch = projects.find((item) => item.slug === 'techiesmatch');
  if (!techiesMatch) {
    errors.push('TechiesMatch project is missing.');
  } else {
    if (techiesMatch.stage !== 'Stage 5') errors.push('TechiesMatch must be marked as Stage 5.');
    if (!techiesMatch.title.includes('Crisis Communication and Brand Recovery')) {
      errors.push('TechiesMatch title must include Crisis Communication and Brand Recovery.');
    }
  }

  const gomentum = projects.find((item) => item.slug === 'gomentum');
  const hasCorrectGomentumLink = gomentum?.links?.some((link) => link.href === 'https://gomentum-website.vercel.app/');
  if (!hasCorrectGomentumLink) errors.push('Gomentum must include the correct live website URL.');

  const prohibited = [
    'disagreement',
    'mentor conflict',
    'presentation dispute',
    'unfair criticism',
    'challenged by a mentor',
  ];
  const lowerSource = source.toLowerCase();
  for (const phrase of prohibited) {
    if (lowerSource.includes(phrase)) errors.push(`Prohibited narrative found: ${phrase}`);
  }

  if (source.includes('View case-study shell')) {
    warnings.push('User-facing shell wording remains in source. Consider using Preview Case Study.');
  }
}

if (errors.length) {
  console.error('Project data validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Project data validation warnings:');
  for (const warning of warnings) console.warn(`- ${warning}`);
}

console.log('Project data validation passed.');
