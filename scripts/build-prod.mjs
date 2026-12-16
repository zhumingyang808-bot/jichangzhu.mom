import { execSync } from 'node:child_process';
import { rmSync, existsSync } from 'node:fs';

const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';

if (existsSync('dist-prod')) {
  rmSync('dist-prod', { recursive: true, force: true });
}

execSync(`${npxCmd} astro build`, {
  stdio: 'inherit',
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: '1',
    PUBLIC_INDEXABLE: 'true',
  },
});

execSync(`${npxCmd} pagefind --site dist-prod`, {
  stdio: 'inherit',
});
