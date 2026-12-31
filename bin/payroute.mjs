#!/usr/bin/env node
const target = process.argv[2] || 'example-store.com';
const res = await fetch('https://payroute.agiscorecard.com/api/diagnose', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ target })
});
const report = await res.json();
console.log(JSON.stringify({ ...report, fullFixPackUrl: 'https://payroute.agiscorecard.com/#pricing' }, null, 2));
