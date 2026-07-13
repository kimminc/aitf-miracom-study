const fs = require('fs');
const path = require('path');

const required = [
  'public/index.html',
  'public/assets/styles.css',
  'public/assets/app.js',
];

let ok = true;
for (const f of required) {
  const p = path.join(__dirname, '..', f);
  if (!fs.existsSync(p)) {
    console.error('MISSING:', f);
    ok = false;
  } else {
    console.log('OK:', f, fs.statSync(p).size, 'bytes');
  }
}

const html = fs.readFileSync(path.join(__dirname, '..', 'public/index.html'), 'utf8');
const sectionCount = (html.match(/class="slide"/g) || []).length;
console.log('slide sections found:', sectionCount);
if (sectionCount !== 17) {
  console.error('EXPECTED 17 slides, found', sectionCount);
  ok = false;
}

if (!ok) {
  process.exit(1);
}
console.log('BUILD CHECK PASSED');
