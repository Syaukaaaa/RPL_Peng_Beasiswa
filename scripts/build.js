// Build sederhana: salin src/main ke dist/ sebagai artefak siap rilis.
const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('src/main', 'dist', { recursive: true });
console.log('Build selesai -> dist/');
