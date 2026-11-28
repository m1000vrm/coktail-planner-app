/**
 * Genera ejemplos reales de PDF y CSV con el mismo código de la app.
 * Uso: node tests/generate-samples.mjs  → archivos en tests/output/
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { calculatePlan } from '../js/calculator.js';
import { computeBudget, buildCSV } from '../js/budget.js';
import { buildPlanPDF } from '../js/pdf.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(readFileSync(join(root, 'data/ingredients.json'), 'utf8'));
const { recipes } = JSON.parse(readFileSync(join(root, 'data/recipes.json'), 'utf8'));
const recipesById = Object.fromEntries(recipes.map((r) => [r.id, r]));
const out = join(root, 'tests/output');
mkdirSync(out, { recursive: true });

const scenarios = [
  {
    file: 'ejemplo-cumpleanos-50', name: 'Cumpleaños de Sofía', currency: 'USD',
    event: { guests: 50, hours: 4, type: 'cumpleanos', profile: 'moderado', alcoholPct: 80, marginPct: 10 },
    selection: [['mojito', 100], ['margarita', 50], ['gin_tonic', 50], ['limonada_tropical', 50], ['mojito_sin', 50]],
    prices: { gin: 18.9, ron_blanco: 12.9, tequila: 22, triple_sec: 14.9, hielo: 2.5, limon: 2, menta: 1, agua_tonica: 1.2 },
    overrides: { ron_blanco: 6 }, bought: { gin: true, hielo: true }
  },
  {
    file: 'ejemplo-boda-100-todos', name: 'Boda de Camila y Andrés', currency: 'USD',
    event: { guests: 100, hours: 8, type: 'bodas', profile: 'alto', alcoholPct: 75, marginPct: 15 },
    selection: recipes.map((r) => [r.id, 50]),
    prices: { hielo: 2.5, tequila: 22, ron_blanco: 12.9 }, overrides: {}, bought: {}
  }
];

for (const s of scenarios) {
  const plan = calculatePlan({ event: s.event, selection: s.selection.map(([id, weight]) => ({ id, weight })), recipes, catalog });
  const budget = computeBudget(plan, s.prices, s.overrides, catalog);
  const pdf = buildPlanPDF({
    plan, budget, catalog, recipesById, eventName: s.name,
    eventTypeName: { cumpleanos: 'Cumpleaños', bodas: 'Boda' }[s.event.type],
    profileName: { moderado: 'Moderado', alto: 'Alto' }[s.event.profile],
    currency: s.currency, overrides: s.overrides, bought: s.bought
  });
  writeFileSync(join(out, `${s.file}.pdf`), pdf);
  writeFileSync(join(out, `${s.file}.csv`), buildCSV(plan, { prices: s.prices, overrides: s.overrides, bought: s.bought, currency: s.currency, catalog, eventName: s.name }), 'utf8');
  console.log(`${s.file}: ${plan.totals.drinks} cócteles, ${plan.items.length} productos, total ${budget.total.toFixed(2)} ${s.currency}, PDF ${pdf.length} bytes`);
}
