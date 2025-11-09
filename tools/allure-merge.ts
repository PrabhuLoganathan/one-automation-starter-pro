import fs from 'fs';
import path from 'path';

const roots = [
  'reports/web-e2e/allure-results',
  'reports/mobile-web/allure-results',
  'reports/mobile-app/allure-results'
];
const out = 'reports/merged';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const r of roots) {
  if (fs.existsSync(r)) {
    for (const f of fs.readdirSync(r)) {
      fs.copyFileSync(path.join(r, f), path.join(out, `${path.basename(r)}-${f}`));
    }
  }
}
console.log('Merged into', out);
