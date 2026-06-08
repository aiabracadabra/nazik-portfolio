const fs = require('fs');
const path = require('path');

const imagesDir = 'images';
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const manifest = {};

fs.readdirSync(imagesDir).forEach(entry => {
  const full = path.join(imagesDir, entry);
  if (!fs.statSync(full).isDirectory()) return;
  manifest[entry] = fs.readdirSync(full)
    .filter(f => exts.has(path.extname(f).toLowerCase()))
    .sort()
    .map(f => `images/${entry}/${f}`);
});

fs.writeFileSync(path.join(imagesDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('manifest.json generated:', JSON.stringify(manifest));
