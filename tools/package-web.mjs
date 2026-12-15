// Writes the web loader (index.html) and the file index (starhermit-files.json)
// into the game's folder with `starhermit package --web .` — the folder is what
// the platform serves. The engine leaves development files out of the package
// (its default rules plus .starhermitignore). Run after every change, then
// commit both files. STARHERMIT can select the packaging executable.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fallback = join(homedir(), 'sh/runtime/1.62.0/starhermit-tools-1.62.0-linux-x86_64/starhermit-tools');
const exe = process.env.STARHERMIT || (existsSync(fallback) ? fallback : 'starhermit');
execFileSync(exe, ['package', '--web', '.'], { cwd: root, stdio: 'inherit' });
