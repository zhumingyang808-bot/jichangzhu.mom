import { execSync } from 'node:child_process';
import { rmSync, existsSync } from 'node:fs';

if (existsSync('dist-prod')) {
  rmSync('dist-prod', { recursive: true, force: true });
}

execSync('npx.cmd astro build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: '1',
    PUBLIC_INDEXABLE: 'true',
  },
});

execSync('npx.cmd pagefind --site dist-prod', {
  stdio: 'inherit',
});
