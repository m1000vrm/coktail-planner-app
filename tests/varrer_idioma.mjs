/**
 * Busca palabras en portugués en los textos visibles de la app:
 * cadenas del código (index.html y js/*.js) y campos de texto de los catálogos JSON.
 * Uso: node tests/varrer_idioma.mjs   (sale con código 1 si encuentra algo)
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const textos = [];

// HTML: texto fora das tags e atributos visíveis
const html = readFileSync(join(root, 'index.html'), 'utf8').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
for (const m of html.matchAll(/>([^<]+)</g)) textos.push(['index.html', m[1]]);
for (const m of html.matchAll(/(?:placeholder|aria-label|content|title)="([^"]+)"/g)) textos.push(['index.html', m[1]]);

// JS: literais de string (ignora comentários)
for (const f of readdirSync(join(root, 'js')).filter((x) => x.endsWith('.js') && x !== 'app.bundle.js')) {
  const src = readFileSync(join(root, 'js', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  for (const m of src.matchAll(/'([^'\n]{3,})'|`([^`]{3,})`/g)) textos.push([f, (m[1] || m[2]).replace(/\$\{[^}]*\}/g, ' ').replace(/<[^>]+>/g, ' ')]);
}

// JSON: campos visíveis
const ing = JSON.parse(readFileSync(join(root, 'data/ingredients.json'), 'utf8'));
for (const c of ing.categories) textos.push(['ingredients.json', c.name]);
for (const it of Object.values(ing.items)) { textos.push(['ingredients.json', it.name]); if (it.package) textos.push(['ingredients.json', it.package.label]); if (it.buyAs) textos.push(['ingredients.json', it.buyAs.rule]); }
for (const g of [...Object.values(ing.equipment), ...Object.values(ing.glasses)]) textos.push(['ingredients.json', g.name]);
const { recipes } = JSON.parse(readFileSync(join(root, 'data/recipes.json'), 'utf8'));
for (const r of recipes) for (const t of [r.name, r.description, r.garnish, ...r.steps]) textos.push(['recipes.json', t]);

const nomesProprios = /Piña Colada|Cuba Libre|Moscow Mule|Sex on the Beach|Tequila Sunrise|Mai Tai|Paloma|Whisky Sour|Aperol Spritz|Cosmopolitan|Cocktail Planner Pro|Planner|muddler|jigger|triple sec|orgeat|ginger beer|highball|old fashioned|coupé|hurricane|Manrope|Fraunces|fonts\.g/gi;
const suspeitos = /\b(do|da|das|na|nos|nas|um|uma|não|você|seu|sua|seus|suas|com|sem|para o|coquetel|coquetéis|receita|receitas|gelo|suco|limão|copo|copos|taça|festa|laranja|água|morango|morangos|abacaxi|pêssego|maracujá|melancia|hortelã|rum|liquidificador|coqueteleira|xarope|colher|gomo|rodela|casca|garrafa|garrafas|convidado|convidados|preparo|dose|doses|orçamento|moeda|quantidade|preço|preços|baixar|compartilhar|escolha|adicionar|remover|voltar|começar|novo|etapa|dados|saco|pacote|caixa|unidade|folha|folhas|também|até|então|já|só|mais|aqui|cerveja|guardanapo|guardanapos|canudo|canudos|embalagem|decoração|proporção|necessário|produto|produtos|duração|celebração|margem|outros|pronto)\b|\w+ção\b|\w+ções\b|ã|õ|ç/gi;
const achados = new Map();
for (const [f, t] of textos) {
  if (/[(){};=]|=>/.test(t)) continue; // trecho de código, não texto
  const limpo = t.replace(nomesProprios, ' ');
  for (const m of limpo.matchAll(suspeitos)) {
    const k = `${f}: "${m[0]}"`;
    if (!achados.has(k)) achados.set(k, limpo.trim().slice(0, 90));
  }
}
// Identificadores internos (não aparecem para o usuário) que coincidem com palavras em espanhol
const internos = /^(rum)$/i;
for (const k of [...achados.keys()]) {
  const palavra = k.split('"')[1];
  const ctx = achados.get(k);
  if (internos.test(ctx) || internos.test(palavra) && /^[a-z_]+$/.test(ctx)) achados.delete(k);
}
if (achados.size) {
  console.log(`${achados.size} coincidencia(s) sospechosa(s):`);
  for (const [k, ctx] of achados) console.log(`- ${k} → ${ctx}`);
  process.exit(1);
}
console.log(`OK: ${textos.length} textos revisados, ningún término en portugués.`);
