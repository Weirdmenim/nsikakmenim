import { spawn } from 'node:child_process';

const port = process.env.PORT ?? '3210';
const baseUrl = `http://127.0.0.1:${port}`;
const routes = [
  '/',
  '/work',
  '/about',
  '/work/ohealth',
  '/work/buildguard-ai',
  '/work/gomentum',
  '/work/techiesmatch',
  '/work/freshnest',
  '/robots.txt',
  '/sitemap.xml',
  '/downloads/nsikak-menim-cv.pdf',
  '/downloads/nsikak-menim-marketing-portfolio.pdf',
];

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {}
    await wait(500);
  }
  throw new Error(`Server did not become ready at ${baseUrl}`);
}

function stopServer(server) {
  if (!server.pid) return;

  try {
    process.kill(-server.pid, 'SIGTERM');
  } catch {
    try { server.kill('SIGTERM'); } catch {}
  }

  setTimeout(() => {
    try { process.kill(-server.pid, 'SIGKILL'); } catch {}
  }, 1500).unref();
}

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', port], {
  stdio: 'ignore',
  detached: true,
  env: { ...process.env, PORT: port },
});
server.unref();

try {
  await waitForServer();
  const errors = [];

  for (const route of routes) {
    const response = await fetch(`${baseUrl}${route}`);
    if (response.status !== 200) {
      errors.push(`${route} returned ${response.status}`);
      continue;
    }

    if (route.endsWith('.pdf')) {
      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('application/pdf')) {
        errors.push(`${route} did not return application/pdf. Received: ${contentType}`);
      }
    }
  }

  if (errors.length) {
    console.error('Route validation failed:');
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
  } else {
    console.log('Route validation passed.');
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  stopServer(server);
}
