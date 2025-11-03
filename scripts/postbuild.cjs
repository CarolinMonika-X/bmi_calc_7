const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
const indexFile = path.join(distDir, 'index.html');
const fallbackFile = path.join(distDir, '200.html');

try {
  if (!fs.existsSync(distDir)) {
    console.error('postbuild: dist directory does not exist');
    process.exit(1);
  }
  if (!fs.existsSync(indexFile)) {
    console.error('postbuild: index.html not found in dist');
    process.exit(1);
  }
  fs.copyFileSync(indexFile, fallbackFile);
  console.log('postbuild: created dist/200.html');
} catch (err) {
  console.error('postbuild error:', err);
  process.exit(1);
}
