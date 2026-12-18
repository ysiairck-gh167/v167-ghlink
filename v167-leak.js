const fs = require('fs');
const out = { marker: 'A', canary: process.env.V167_FORK_CANARY || 'MISSING' };
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/index.html', '<pre>' + JSON.stringify(out) + '</pre>');
console.log('V168_TOCTOU=' + JSON.stringify(out));
