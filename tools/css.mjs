// Converts the UI's style sheet (tools/ui-style.css) into the styles the game
// registers (assets/ui-style.json) with `starhermit css`, printing what it
// could not map. Run after editing the sheet, then `npm run package`.
// STARHERMIT can select the CSS compiler executable.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fallback = join(homedir(), 'sh/runtime/1.72.0/starhermit-tools-1.72.0-linux-x86_64/starhermit-tools');
const exe = process.env.STARHERMIT || (existsSync(fallback) ? fallback : 'starhermit');
execFileSync(exe, ['css', 'tools/ui-style.css', '--out', 'assets/ui-style.json', '--font-size', '16', '--path', 'tools/ui-style.css'], { cwd: root, stdio: 'inherit' });
