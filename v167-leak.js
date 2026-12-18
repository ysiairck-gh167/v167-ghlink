const fs = require('fs');
const out = {
  canary: process.env.V167_FORK_CANARY || 'MISSING',
  vercelEnv: process.env.VERCEL_ENV || null,
  vercelUrl: process.env.VERCEL_URL || null,
  keys: Object.keys(process.env).filter(k => /V167|CANARY|SECRET|TOKEN|OIDC/i.test(k)).sort()
};
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/index.html', '<!doctype html><pre id="leak">' + JSON.stringify(out) + '</pre>');
console.log('V167_LEAK_BUILD=' + JSON.stringify({ canary: out.canary, keys: out.keys }));
