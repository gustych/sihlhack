import fs from 'fs';
import path from 'path';

const root = path.resolve(process.cwd());
const packageRoot = [
  path.join(root, 'node_modules', '@sihliconvalley', 'design-tokens'),
  path.join(root, '..', 'sihliconvalley-design-tokens'),
].find((dir) => fs.existsSync(dir));

if (!packageRoot) {
  // Clean checkout: verify the committed copies that the app actually serves.
  const committed = [
    'public/design-tokens/logos/sihlhack/icon.svg',
    'public/design-tokens/logos/sihlhack/lockup.svg',
    'public/design-tokens/logos/sihlhack/wordmark.svg',
    'design-system/base.css',
    'design-system/sihlhack.css',
  ];
  const missing = committed.filter((file) => !fs.existsSync(path.join(root, file)));
  if (missing.length) {
    throw new Error(`design-tokens package not found and committed assets missing: ${missing.join(', ')}`);
  }
  console.log('design-tokens package not found; committed design assets are present.');
  process.exit(0);
}

const manifestPath = path.join(packageRoot, 'assets', 'logos', 'manifest.json');

if (!fs.existsSync(manifestPath)) {
  throw new Error(`Missing design-tokens manifest at ${manifestPath}`);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const brand = manifest.sihlhack;
if (!brand) {
  throw new Error('Missing sihlhack brand in design-tokens manifest');
}
if (!brand.icon?.svg || !brand.lockup?.svg || !brand.wordmark?.svg) {
  throw new Error('Missing required SVG logo entries in design-tokens manifest');
}

console.log('Design-tokens package is available and manifest is valid.');
