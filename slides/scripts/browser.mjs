// Headless browser for verification scripts: Playwright's bundled
// chrome-headless-shell (never the installed Google Chrome).
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

export function headlessShellPath() {
  if (process.env.HEADLESS_SHELL) return process.env.HEADLESS_SHELL;
  const root = join(homedir(), 'Library/Caches/ms-playwright');
  const dirs = existsSync(root)
    ? readdirSync(root).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse()
    : [];
  for (const d of dirs) {
    for (const sub of ['chrome-headless-shell-mac-arm64', 'chrome-headless-shell-mac-x64', 'chrome-headless-shell-linux64']) {
      const p = join(root, d, sub, 'chrome-headless-shell');
      if (existsSync(p)) return p;
    }
  }
  return undefined; // let Playwright resolve its own default
}

export function launch() {
  return chromium.launch({ executablePath: headlessShellPath() });
}
