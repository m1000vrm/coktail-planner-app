/** Carga de los catálogos (recetas e ingredientes). */

let cache = null;

const build = (catalog, recipes) => ({ catalog, recipes, recipesById: Object.fromEntries(recipes.map((r) => [r.id, r])) });

export async function loadCatalogs() {
  if (cache) return cache;
  // Versión empaquetada (js/app.bundle.js): los datos ya vienen incluidos y funciona incluso abriendo el archivo.
  const embutido = globalThis.__CPP_DATA__;
  if (embutido) {
    cache = build(embutido.catalog, embutido.recipes);
    return cache;
  }
  const [ingRes, recRes] = await Promise.all([
    fetch('data/ingredients.json', { cache: 'no-cache' }),
    fetch('data/recipes.json', { cache: 'no-cache' })
  ]);
  if (!ingRes.ok || !recRes.ok) throw new Error('No se pudieron cargar los catálogos.');
  const catalog = await ingRes.json();
  const { recipes } = await recRes.json();
  cache = build(catalog, recipes);
  return cache;
}

/** Texto de búsqueda normalizado (sin acentos, minúsculas). */
export const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function searchIndex(recipe, catalog) {
  return norm([recipe.name, recipe.description, ...recipe.ingredients.map((i) => catalog.items[i.id]?.name || '')].join(' '));
}
