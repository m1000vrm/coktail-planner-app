/** Formato de cantidades y monedas (español). Módulo puro. */

export const CURRENCIES = [
  { code: 'USD', name: 'Dólar estadounidense', locale: 'es-US' },
  { code: 'EUR', name: 'Euro', locale: 'es-ES' },
  { code: 'MXN', name: 'Peso mexicano', locale: 'es-MX' },
  { code: 'COP', name: 'Peso colombiano', locale: 'es-CO' },
  { code: 'ARS', name: 'Peso argentino', locale: 'es-AR' },
  { code: 'CLP', name: 'Peso chileno', locale: 'es-CL' },
  { code: 'PEN', name: 'Sol peruano', locale: 'es-PE' },
  { code: 'BRL', name: 'Real brasileño', locale: 'pt-BR' }
];

const nf = (max = 1) => new Intl.NumberFormat('es', { maximumFractionDigits: max, minimumFractionDigits: 0 });

export function formatNumber(n, max = 1) {
  return nf(max).format(n);
}

/** Cantidad legible: ml → L, g → kg, unidades y hojas con plural. */
export function formatQty(qty, unit) {
  const q = Math.max(0, qty);
  switch (unit) {
    case 'ml':
      return q >= 1000 ? `${formatNumber(q / 1000, 2)} L` : `${formatNumber(Math.ceil(q - 1e-9), 0)} ml`;
    case 'g':
      return q >= 1000 ? `${formatNumber(q / 1000, 2)} kg` : `${formatNumber(Math.ceil(q - 1e-9), 0)} g`;
    case 'hoja': {
      const n = Math.ceil(q - 1e-9);
      return `${formatNumber(n, 0)} ${n === 1 ? 'hoja' : 'hojas'}`;
    }
    case 'unidad': {
      const n = Math.ceil(q - 1e-9);
      return `${formatNumber(n, 0)} ${n === 1 ? 'unidad' : 'unidades'}`;
    }
    default:
      return `${formatNumber(q, 2)} ${unit}`;
  }
}

/** Cantidad por trago, como se mide al preparar. */
export function formatPortion(qty, unit) {
  const labels = { ml: 'ml', g: 'g', hoja: qty === 1 ? 'hoja' : 'hojas', unidad: qty === 1 ? 'unidad' : 'unidades' };
  return `${formatNumber(qty, 2)} ${labels[unit] || unit}`;
}

export function packagesLabel(n, kind) {
  const names = {
    botella: ['botella', 'botellas'], lata: ['lata', 'latas'], bolsa: ['bolsa', 'bolsas'],
    paquete: ['paquete', 'paquetes'], envase: ['envase', 'envases'], unidad: ['unidad', 'unidades']
  };
  const [s, p] = names[kind] || ['unidad', 'unidades'];
  return `${formatNumber(n, 0)} ${n === 1 ? s : p}`;
}

export function currencyInfo(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}

export function formatMoney(value, code) {
  const c = currencyInfo(code);
  const noDecimals = ['CLP', 'COP'].includes(c.code);
  return new Intl.NumberFormat(c.locale, {
    style: 'currency', currency: c.code,
    minimumFractionDigits: noDecimals ? 0 : 2, maximumFractionDigits: noDecimals ? 0 : 2
  }).format(value || 0);
}
