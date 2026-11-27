import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (path) => readFileSync(join(root, path), 'utf8').trim();
const manifest = JSON.parse(read('versions.json'));
const preview = process.argv.includes('--preview');
if (!/^\d{4}-\d{2}-\d{2}$/.test(manifest.lastUpdated ?? '')) throw new Error('Missing revision date.');
if (!preview && (manifest.status !== 'published' || !/^\d{4}-\d{2}-\d{2}$/.test(manifest.effectiveDate ?? ''))) {
  throw new Error('Unapproved release; use --preview for review only.');
}
const dateValid = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
const todayParts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
const part = type => todayParts.find(p => p.type === type).value;
const today = part('year') + '-' + part('month') + '-' + part('day');
if (!dateValid(manifest.lastUpdated) || (!preview && (!dateValid(manifest.effectiveDate) || manifest.effectiveDate < manifest.lastUpdated || manifest.effectiveDate > today || /draft/i.test(manifest.release)))) throw new Error('Invalid or not-yet-effective legal release');
const website = read('shared/website-privacy.md');
if (!preview && /Draft for review|not effective/i.test(website)) throw new Error('Website privacy notice is still marked draft');
const sections = {
  privacy: ['data', 'feature'],
  terms: ['plan', 'refund', 'sunset', 'feature', 'support']
};
for (const [brand, config] of Object.entries(manifest.brands)) {
  const dir = join(root, preview ? 'preview' : 'dist', brand);
  mkdirSync(dir, { recursive: true });
  for (const [kind, parts] of Object.entries(sections)) {
    let content = read('shared/' + kind + '.md');
    const vars = { brand_name: config.brandName };
    for (const part of parts) vars[kind + '_' + part + '_addendum'] = read(brand + '/' + kind + '-' + part + '.md');
    content = content.replace(/\{\{([a-z_]+)\}\}/g, (_, key) => {
      if (!Object.hasOwn(vars, key)) throw new Error('Unknown placeholder: ' + key);
      return vars[key];
    });
    if (content.includes('{{') || content.includes('}}')) throw new Error('Unresolved placeholder');
    const version = config[kind + 'Version'];
    if (!version || (!preview && /draft/i.test(version))) throw new Error('Missing version for ' + brand + '/' + kind);
    const statusLine = (preview ? '**Draft for review — not effective**' : 'Effective date: ' + manifest.effectiveDate) + ' · Last updated: ' + manifest.lastUpdated + ' · Version ' + version;
    content = content.replace(/^(# .+)\n/, (_, heading) => heading + '\n\n' + statusLine + '\n');
    writeFileSync(join(dir, kind + '.md'), content.replace(/\n{3,}/g, '\n\n') + '\n');
  }
  const websiteStatus = (preview ? '**Preview for review — not effective**' : 'Effective date: ' + manifest.effectiveDate) + ' · Last updated: ' + manifest.lastUpdated + ' · Version ' + manifest.release;
  const websiteContent = website.replace(/^\*\*Draft for review — not effective\*\* · Last updated: \d{4}-\d{2}-\d{2}\s*$/m, '').replace(/^(# .+)\n/, (_, heading) => heading + '\n\n' + websiteStatus + '\n');
  writeFileSync(join(dir, 'website-privacy.md'), websiteContent.replace(/\n{3,}/g, '\n\n') + '\n');
}
