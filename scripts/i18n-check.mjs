import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'src');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

function between(source, startToken, endToken) {
  const start = source.indexOf(startToken);
  if (start < 0) return '';
  const end = source.indexOf(endToken, start + startToken.length);
  if (end < 0) return source.slice(start + startToken.length);
  return source.slice(start + startToken.length, end);
}

function extractUiKeys(source, lang) {
  const block = between(source, `${lang}: {`, lang === 'es' ? '\n  },\n  en:' : '\n  }\n} as const;');
  return [...block.matchAll(/^\s{4}([A-Za-z0-9_]+):/gm)].map((m) => m[1]).sort();
}

function assertSame(label, a, b) {
  const onlyA = a.filter((x) => !b.includes(x));
  const onlyB = b.filter((x) => !a.includes(x));
  if (onlyA.length || onlyB.length) {
    console.error(`\n[${label}] mismatch`);
    if (onlyA.length) console.error('Only first:', onlyA.join(', '));
    if (onlyB.length) console.error('Only second:', onlyB.join(', '));
    process.exitCode = 1;
  }
}

const i18n = read('src/i18n.ts');
assertSame('ui es/en keys', extractUiKeys(i18n, 'es'), extractUiKeys(i18n, 'en'));

const scenes = read('src/data/scenes.ts');
const sceneEs = between(scenes, 'const scenesEs: SceneMeta[] = [', 'const scenesEn: SceneMeta[] = [');
const sceneEn = between(scenes, 'const scenesEn: SceneMeta[] = [', 'export const scenesByLanguage');
const idsEs = [...sceneEs.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
const idsEn = [...sceneEn.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
assertSame('scene ids es/en', idsEs, idsEn);
if (idsEs.length !== idsEn.length) {
  console.error(`[scene count] es=${idsEs.length}, en=${idsEn.length}`);
  process.exitCode = 1;
}

const staleVersionRegex = /Dimensium v(?:0\.|1\.|2\.0|2\.1)/g;
const suspiciousWords = /\b(?:Centrar|Reiniciar|Añadir|Guía|Mapa|Glosario|Resumen|Certificado|Laboratorio|Corte|Sombra|Comparar|Forma|Punto|Plano|Realista|Épico|Ocultar|Qué|Misión|Dimensión|sección|geométrica)\b/;

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(tsx|ts)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(src)) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, 'utf8');
  const stale = text.match(staleVersionRegex);
  if (stale) {
    console.error(`[stale version] ${rel}: ${[...new Set(stale)].join(', ')}`);
    process.exitCode = 1;
  }
  if (!rel.endsWith('i18n.ts') && !rel.endsWith('data/scenes.ts')) {
    const lines = text.split(/\n/);
    lines.forEach((line, index) => {
      const jsxText = line.match(/>\s*([^<{}`]+?)\s*</);
      if (jsxText && suspiciousWords.test(jsxText[1])) {
        console.error(`[hardcoded visible Spanish?] ${rel}:${index + 1}: "${jsxText[1].trim()}"`);
        process.exitCode = 1;
      }
    });
  }
}

if (!process.exitCode) {
  console.log('i18n check passed: ES/EN keys, scene IDs, versions, and direct visible text checks are clean.');
}
