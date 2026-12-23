import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync('index.html', 'utf8');
const manifestData = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
const sw = fs.readFileSync('sw.js', 'utf8');
const workflowData = fs.readFileSync('.github/workflows/pages.yml', 'utf8');

assert.match(html, /<!doctype html>/i, 'HTML doctype is present');
assert.match(html, /<html lang="en">/i, 'Document language is declared');
assert.match(html, /name="viewport"/i, 'Responsive viewport is declared');
assert.match(html, /rel="manifest" href="manifest.webmanifest"/, 'Manifest is linked');
assert.ok(manifestData.name === 'FitStreak Pulse', 'Manifest app name is correct');
assert.ok(manifestData.start_url === './' && manifestData.scope === './', 'Manifest paths are relative to the project base path');
assert.ok(sw.includes('fitstreak-shell-v3'), 'Service worker cache version is current');
assert.ok(sw.includes("request.mode === 'navigate'"), 'Service worker provides a navigation fallback');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, 'Inline application script exists');
new vm.Script(scriptMatch[1], { filename: 'index.html:inline-script' });
const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]));
for (const match of scriptMatch[1].matchAll(/\$\('([^']+)'\)/g)) {
  assert.ok(ids.has(match[1]), `Script references missing element #${match[1]}`);
}
for (const required of ['dashboard','log','history','goals','settings','activityForm','weekMin','chart','goalBar','table','milestones','startTimer','activityForm']) {
  assert.ok(ids.has(required), `Required interface element #${required} exists`);
}
assert.match(workflowData, /needs: validate/, 'Deployment depends on successful validation');
assert.match(workflowData, /configure-pages@v5/, 'GitHub Pages configuration step exists');
assert.match(workflowData, /upload-pages-artifact@v4/, 'Pages artifact upload step exists');
assert.match(workflowData, /deploy-pages@v4/, 'Pages deployment step exists');
console.log('FitStreak smoke tests passed.');
