const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'dist/bookdekho/browser/index.html');
const dest = path.join(__dirname, 'dist/bookdekho/browser/404.html');

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest);
  console.log('Successfully copied index.html to 404.html');
} else {
  console.error('index.html not found at', src);
}
