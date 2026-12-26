// Runs after the build. Makes the extension easy to install from GitHub:
// - manifest.json in the repo root, so choosing the repo folder works as well as choosing dist/
// - side-window-all.zip at the repo root, with manifest.json directly inside
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('dist');
const zipFile = path.resolve('side-window-all.zip');
const entries = ['manifest.json', 'content.js', 'content.css', 'worker.js', 'rules.json', 'popup.html', 'popup.css', 'popup.js', 'icons'];

const manifest = JSON.parse(readFileSync(path.join(outDir, 'manifest.json'), 'utf8'));
const inDist = (file) => `dist/${file}`;
manifest.icons = Object.fromEntries(Object.entries(manifest.icons).map(([size, file]) => [size, inDist(file)]));
manifest.action.default_popup = inDist(manifest.action.default_popup);
manifest.action.default_icon = Object.fromEntries(Object.entries(manifest.action.default_icon).map(([size, file]) => [size, inDist(file)]));
manifest.background.service_worker = inDist(manifest.background.service_worker);
manifest.declarative_net_request.rule_resources = manifest.declarative_net_request.rule_resources.map((r) => ({
  ...r,
  path: inDist(r.path),
}));
for (const script of manifest.content_scripts) {
  script.js = script.js.map(inDist);
  script.css = script.css.map(inDist);
}
writeFileSync('manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);

mkdirSync('store', { recursive: true });
copyFileSync(path.join(outDir, 'icons', '128.png'), path.join('store', 'icon-128.png'));

rmSync(zipFile, { force: true });
if (process.platform === 'win32') {
  execFileSync(`${process.env.SystemRoot}\\System32\\tar.exe`, ['-a', '-cf', zipFile, ...entries], { cwd: outDir });
} else {
  execFileSync('zip', ['-r', zipFile, ...entries], { cwd: outDir });
}
console.log(`Packaged ${path.basename(zipFile)} and updated root manifest.json`);
