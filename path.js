const path = require('path');

// Quick, interview-friendly examples of Node's `path` module
console.log('--- path module examples ---');

const sampleFile = 'html/about.html';
console.log('extname:', path.extname(sampleFile));
console.log('basename:', path.basename(sampleFile));
console.log('dirname:', path.dirname(sampleFile));
console.log('isAbsolute (sampleFile):', path.isAbsolute(sampleFile));

console.log('join:', path.join(__dirname, 'html', 'about.html'));
console.log('resolve:', path.resolve('uploads', '..', 'data', 'file.txt'));
console.log('normalize:', path.normalize('/foo/bar//baz/../qux'));
console.log('relative:', path.relative(__dirname, path.join(__dirname, 'html', 'about.html')));

console.log('__dirname:', __dirname);
console.log('__filename:', __filename);

const parsed = path.parse('/home/user/docs/report.pdf');
console.log('parse:', parsed);
console.log('format back:', path.format(parsed));

// Usage notes:
// - Use `path.join` to build paths safely across OS.
// - Use `path.resolve` when you need an absolute/canonical path.
// - Normalize and validate user input to prevent path traversal.