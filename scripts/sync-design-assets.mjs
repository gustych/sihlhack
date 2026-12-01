import fs from 'fs';
import path from 'path';

const root = path.resolve(process.cwd());
const brand = 'sihlhack';
// The tokens package lives in a sibling checkout on the maintainer's machine.
// Clean checkouts (CI, Docker) use the copies already committed under public/ and design-system/.
const packageRoot = [
  path.join(root, 'node_modules', '@sihliconvalley', 'design-tokens'),
  path.join(root, '..', 'sihliconvalley-design-tokens'),
].find((dir) => fs.existsSync(dir));
const src = packageRoot && path.join(packageRoot, 'assets', 'logos', brand);
const dest = path.join(root, 'public');
const brandDest = path.join(dest, 'design-tokens', 'logos', brand);
const localDesignSystem = path.join(root, 'design-system');

const files = [
  { from: 'icon.png', to: 'logo-icon.png' },
  { from: 'icon.svg', to: 'logo-icon.svg' },
  { from: 'lockup.png', to: 'logo-lockup.png' },
  { from: 'lockup.svg', to: 'logo-lockup.svg' },
  { from: 'wordmark.png', to: 'logo-wordmark.png' },
  { from: 'wordmark.svg', to: 'logo-wordmark.svg' }
];

// Assets the app serves; they must exist after a sync or in a clean checkout.
function assertRequiredAssets() {
  const required = ['icon.svg', 'lockup.svg', 'wordmark.svg'].map((f) => path.join(brandDest, f))
    .concat(['base.css', `${brand}.css`].map((f) => path.join(localDesignSystem, f)));
  const missing = required.filter((file) => !fs.existsSync(file));
  if (missing.length) {
    console.error(`Missing design assets: ${missing.map((f) => path.relative(root, f)).join(', ')}`);
    process.exit(1);
  }
}

if (!packageRoot) {
  assertRequiredAssets();
  console.log('design-tokens package not found; keeping committed design assets.');
  process.exit(0);
}

// Refuse a partial package before copying anything, so committed assets stay a matched set.
const requiredSources = ['icon.svg', 'lockup.svg', 'wordmark.svg'].map((f) => path.join(src, f))
  .concat(['base.css', `${brand}.css`].map((f) => path.join(packageRoot, 'css', f)));
const missingSources = requiredSources.filter((file) => !fs.existsSync(file));
if (missingSources.length) {
  console.error(`Incomplete design-tokens package at ${packageRoot}: missing ${missingSources.map((f) => path.relative(packageRoot, f)).join(', ')}`);
  process.exit(1);
}

fs.mkdirSync(brandDest, { recursive: true });
fs.mkdirSync(localDesignSystem, { recursive: true });

for (const file of files) {
  const from = path.join(src, file.from);
  const to = path.join(dest, file.to);
  if (fs.existsSync(from)) {
    fs.copyFileSync(from, to);
  }
}

const brandFiles = fs.readdirSync(src);
for (const fileName of brandFiles) {
  fs.copyFileSync(path.join(src, fileName), path.join(brandDest, fileName));
}

for (const cssFile of ['base.css', `${brand}.css`]) {
  fs.copyFileSync(path.join(packageRoot, 'css', cssFile), path.join(localDesignSystem, cssFile));
}

assertRequiredAssets();
console.log('Design assets synced.');
