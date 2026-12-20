const fs = require('node:fs');
const path = require('node:path');

const outputDir = path.resolve('dist');
const sourceDir = path.join(outputDir, 'src');

if (!fs.statSync(sourceDir).isDirectory()) {
  throw new Error(`Expected compiled source directory at ${sourceDir}`);
}

// Nest emits application files under dist/src; production starts at dist/main.js.
for (const entry of fs.readdirSync(sourceDir)) {
  fs.renameSync(path.join(sourceDir, entry), path.join(outputDir, entry));
}

fs.rmdirSync(sourceDir);
