/**
 * Genera js/app.bundle.js: un único script común (sin módulos) con todo el código y los catálogos incluidos.
 * Así la app funciona abriendo index.html directamente en la computadora (file://) y también en un hosting.
 *
 * Uso: node tools/build-bundle.mjs   (ejecútalo siempre que edites algo en js/ o data/)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ordem = ['format', 'calculator', 'budget', 'illustrations', 'pdf', 'recipes', 'app'];
const nomeModulo = (arq) => `M_${arq.replace(/[^a-z0-9]/gi, '_')}`;

let saida = `/* Cocktail Planner Pro — archivo generado por tools/build-bundle.mjs. No lo edites: edita los archivos en js/ y data/. */\n`;
saida += `(function () {\n'use strict';\n`;
const catalog = JSON.parse(readFileSync(join(root, 'data/ingredients.json'), 'utf8'));
const { recipes } = JSON.parse(readFileSync(join(root, 'data/recipes.json'), 'utf8'));
saida += `globalThis.__CPP_DATA__ = ${JSON.stringify({ catalog, recipes })};\n`;

for (const mod of ordem) {
  let src = readFileSync(join(root, 'js', `${mod}.js`), 'utf8');
  // import { a, b as c } from './x.js';  →  const { a, b: c } = M_x;
  src = src.replace(/import\s*\{([^}]+)\}\s*from\s*['"]\.\/([\w-]+)\.js['"];?/g, (_, nomes, arq) =>
    `const {${nomes.replace(/\s+as\s+/g, ': ')}} = ${nomeModulo(arq)};`);
  if (/^\s*import\s/m.test(src)) throw new Error(`Import não suportado em ${mod}.js`);
  const exportados = [];
  src = src.replace(/^export\s+(async\s+function|function|const|let|class)\s+([A-Za-z_$][\w$]*)/gm, (_, tipo, nome) => {
    exportados.push(nome);
    return `${tipo} ${nome}`;
  });
  if (/^export\s/m.test(src)) throw new Error(`Export não suportado em ${mod}.js`);
  saida += `\n/* ===== js/${mod}.js ===== */\nconst ${nomeModulo(mod)} = (function () {\n${src}\nreturn { ${exportados.join(', ')} };\n})();\n`;
}
saida += `})();\n`;
writeFileSync(join(root, 'js', 'app.bundle.js'), saida, 'utf8');
console.log(`js/app.bundle.js generado (${Math.round(saida.length / 1024)} KB, ${ordem.length} módulos + catálogos).`);
