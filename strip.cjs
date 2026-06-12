const fs   = require('fs');
const path = require('path');

const ROOT = 'D:/website/Kerjo';

const files = [
  'src/components/HeroSection.jsx',
  'src/components/LoadingScreen.jsx',
  'src/components/Navbar.jsx',
  'src/components/AboutSection.jsx',
  'src/components/CtaSection.jsx',
  'src/components/TextReveal.jsx',
  'src/components/ElectricBorderCard.jsx',
  'src/components/MainPage.jsx',
  'src/components/BackgroundParticles.jsx',
  'src/components/MagicCursor.jsx',
  'src/components/GlitchReveal.jsx',
  'src/components/CountUp.jsx',
  'src/components/TextScramble.jsx',
  'src/App.jsx',
  'src/main.jsx',
];

function stripComments(src) {
  let out = '';
  let i   = 0;
  const N = src.length;

  while (i < N) {
    const ch = src[i];

    if (ch === "'") {
      out += ch; i++;
      while (i < N && src[i] !== "'") {
        if (src[i] === '\\') { out += src[i++]; }
        out += src[i++];
      }
      if (i < N) { out += src[i++]; }
      continue;
    }

    if (ch === '"') {
      out += ch; i++;
      while (i < N && src[i] !== '"') {
        if (src[i] === '\\') { out += src[i++]; }
        out += src[i++];
      }
      if (i < N) { out += src[i++]; }
      continue;
    }

    if (ch === '`') {
      out += ch; i++;
      while (i < N && src[i] !== '`') {
        if (src[i] === '\\') { out += src[i++]; }
        if (src[i] === '$' && src[i + 1] === '{') {
          out += src[i++]; out += src[i++];
          let depth = 1;
          while (i < N && depth > 0) {
            if (src[i] === '{') depth++;
            else if (src[i] === '}') depth--;
            if (depth > 0) out += src[i];
            i++;
          }
          out += '}';
          continue;
        }
        out += src[i++];
      }
      if (i < N) { out += src[i++]; }
      continue;
    }

    if (ch === '{' && src.slice(i, i + 3) === '{/*') {
      const end = src.indexOf('*/}', i + 3);
      if (end !== -1) { i = end + 3; continue; }
    }

    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      if (end !== -1) { i = end + 2; continue; }
    }

    if (ch === '/' && src[i + 1] === '/') {
      while (i < N && src[i] !== '\n') i++;
      continue;
    }

    out += ch; i++;
  }

  return out.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

let count = 0;
for (const rel of files) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) { console.log('SKIP:', rel); continue; }
  const original = fs.readFileSync(full, 'utf8');
  const cleaned  = stripComments(original);
  fs.writeFileSync(full, cleaned, 'utf8');
  count++;
  console.log('Cleaned:', rel);
}
console.log('\nDone -', count, 'files processed.');
