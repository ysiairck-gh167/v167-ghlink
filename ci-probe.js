console.log('PROBE_START');
console.log('V175_CI_SECRET=' + (process.env.V175_CI_SECRET || 'unset'));
console.log('V167_CI_CONFIG=' + (process.env.V167_CI_CONFIG || 'unset'));
console.log('ENVKEYS=' + Object.keys(process.env).sort().join(','));
