const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const assetsDir = path.join(rootDir, 'src', 'assets');
const imagesDir = path.join(assetsDir, 'images');
const audioDir = path.join(assetsDir, 'audio');

// Ensure directories exist
[publicDir, assetsDir, imagesDir, audioDir].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// List of all media assets provided
const assetFiles = [
  'rec.jpeg',
  'mar.jpeg',
  'mk2.jpeg',
  'mh5.jpeg',
  'mk4.jpeg',
  'eng2.jpeg',
  'mk3.jpeg',
  'mk5.jpeg',
  'eng.jpeg',
  'ring.jpeg',
  'aud.mp3',
];

assetFiles.forEach((file) => {
  const srcFile = path.join(rootDir, file);
  if (fs.existsSync(srcFile)) {
    // Copy to public/
    const destPublic = path.join(publicDir, file);
    fs.copyFileSync(srcFile, destPublic);

    // Copy to src/assets/
    if (file.endsWith('.mp3')) {
      fs.copyFileSync(srcFile, path.join(audioDir, file));
    } else {
      fs.copyFileSync(srcFile, path.join(imagesDir, file));
    }
    console.log(`[Asset Copier] Synced ${file} -> public/ and src/assets/`);
  }
});
