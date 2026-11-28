# Cocktail Planner Pro (español)

Aplicación web (100 % en español neutro) para planificar el bar de cócteles de un evento. Calcula tragos, ingredientes, hielo y envases comerciales, arma la lista de compras consolidada con presupuesto en la moneda del comprador y exporta en PDF, CSV, impresión y para compartir.

Es estática, sin backend y sin dependencias: HTML5, CSS3 y JavaScript moderno. **Funciona con doble clic en `index.html`** y en cualquier hosting estático (GitHub Pages, Netlify, Vercel, Cloudflare Pages, Hostinger, etc.).

Es una copia de la versión en portugués (`cocktail-planner-pro/`) con el mismo motor de cálculo. Solo cambian los textos, la moneda por defecto (USD) y la clave de almacenamiento (`cocktail-planner-pro-es:v1`), así las dos versiones no se mezclan si se publican en el mismo dominio.

---

## Estructura

```
cocktail-planner-pro-es/
├── index.html               # SPA con 6 pantallas (inicio + 5 pasos)
├── manifest.webmanifest     # permite "Agregar a la pantalla de inicio" en el celular
├── .nojekyll                # necesario para que GitHub Pages sirva todo tal cual
├── assets/
│   ├── favicon.svg
│   └── photos/              # fotos de los tragos (WebP 800×800)
├── css/styles.css           # identidad visual, mobile-first, estilos de impresión
├── data/
│   ├── recipes.json         # 25 recetas (15 con alcohol, 10 sin alcohol)
│   └── ingredients.json     # ingredientes, categorías, envases y reglas de conversión
├── js/
│   ├── app.bundle.js        # GENERADO: todo el código + catálogos en un solo archivo (es lo que carga index.html)
│   ├── app.js               # interfaz, navegación, estado (localStorage)
│   ├── calculator.js        # motor de cálculo (puro, probado)
│   ├── budget.js            # presupuesto, CSV y texto para compartir (puro, probado)
│   ├── format.js            # formato de cantidades y monedas
│   ├── pdf.js               # generador de PDF propio (sin librerías)
│   ├── illustrations.js     # ilustraciones vectoriales de los tragos y logotipo
│   └── recipes.js           # carga de los catálogos JSON
├── tools/build-bundle.mjs   # genera js/app.bundle.js
├── ejemplos/                # PDF y CSV de ejemplo (50 y 100 invitados, en USD)
├── tests/
│   ├── calculator.test.mjs  # 49 pruebas automáticas
│   ├── generate-samples.mjs # genera PDF/CSV de ejemplo en tests/output/
│   └── varrer_idioma.mjs    # busca restos de portugués en los textos visibles
└── package.json             # scripts: npm run build / npm test / npm start
```

## Cómo usarla en la computadora

Haz **doble clic en `index.html`**. El `index.html` carga `js/app.bundle.js`, que ya trae todo el código y las recetas incluidos, por eso funciona incluso abriendo el archivo directamente (sin servidor).

> **¿Editaste algo en `js/` o `data/`?** Genera el paquete de nuevo antes de probar o publicar:

```powershell
npm run build
```

Si prefieres probarla como un sitio web, también puedes usar un servidor local:

```powershell
python -m http.server 5173
```

Después abre `http://localhost:5173`.

## Pruebas

Requiere Node 18+.

```powershell
npm test
```

```powershell
node tests/generate-samples.mjs
```

```powershell
node tests/varrer_idioma.mjs
```

El primero ejecuta las 49 pruebas del motor de cálculo, presupuesto y exportación. El segundo genera PDF y CSV reales en `tests/output/` (50 y 100 invitados). El tercero revisa que no haya quedado texto en portugués.

## Publicar en línea

### GitHub Pages (gratis)
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (`index.html` debe quedar en la raíz).
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En 1 o 2 minutos la app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

### Netlify (arrastrar y soltar)
1. Entra en app.netlify.com → **Add new site → Deploy manually**.
2. Arrastra la carpeta `cocktail-planner-pro-es` completa. Listo, genera el enlace.

### Otros hostings
Sube todos los archivos a la carpeta pública (`public_html`, por ejemplo). No hay que compilar nada.

> **Entrega al comprador:** el enlace publicado es el producto. En Hotmart, registra el enlace en el área de miembros o en la página de agradecimiento. La app no tiene inicio de sesión; si quieres restringir el acceso, usa una URL difícil de adivinar o la protección con contraseña del hosting.

## Cómo funciona el cálculo

```
tragos = invitados × % que bebe × cócteles por persona cada 4 h × factor del tipo de evento × horas / 4
```

- **Perfiles (por persona, cada 4 h):** bajo 2 · moderado 3 · alto 4.
- **Factor por tipo de evento:** cumpleaños 1,0 · boda 1,1 · reunión familiar 0,9 · corporativo 0,8 · fiesta en casa 1,0 · otros 1,0.
- Quien no bebe alcohol toma tragos sin alcohol. Si no se elige ningún trago con alcohol, todos los invitados toman sin alcohol.
- Los tragos se reparten entre las recetas de cada grupo según la proporción del paso 3 (método del mayor resto: la suma siempre coincide con el total).
- Los ingredientes iguales en recetas distintas se **consolidan** en un solo artículo.
- Las unidades nunca se mezclan (ml, g, unidad, hoja). Las conversiones solo ocurren con una **regla registrada** en `ingredients.json` → `buyAs` (ej.: "1 limón rinde aprox. 30 ml de jugo", "1 rodaja = 1/6 de limón").
- El **margen de seguridad** se aplica a la cantidad y después todo se convierte en envases comerciales **redondeados hacia arriba**.
- Extras configurables: hielo para enfriar (0,3 kg/invitado), agua para hidratación (125 ml/invitado/hora), vasos (2/invitado), servilletas y pajitas (1 por trago).

Todos estos parámetros aparecen en la app en **"Parámetros avanzados"** y el comprador puede editarlos.

## Personalizar el catálogo

- **Nueva receta:** agrega un objeto en `data/recipes.json` (copia uno existente). Las cantidades son **por trago** y en la unidad base del ingrediente.
- **Nuevo ingrediente:** agrégalo en `data/ingredients.json` con `unit` y `package` (tamaño en la misma unidad) o `buyAs` (conversión a otro artículo).
- **Cambiar un envase** (ej.: ron de 1 L, tónica de 250 ml): modifica `package.size` y `package.label`.
- Después de cualquier cambio ejecuta `npm test` y `npm run build`.

## Limitaciones conocidas

- **Estimaciones:** los consumos son referencias para planificar, no una garantía. La app lo avisa en varios puntos y en el PDF.
- **Precios:** no hay precios de mercado; el comprador escribe los suyos. Se guardan solo en su navegador (localStorage).
- **PDF:** se genera en el propio navegador con las fuentes estándar de PDF (Helvetica), sin las fotos de los tragos.
- **Compartir:** en el celular abre el menú nativo (WhatsApp, correo…). En la computadora copia la lista al portapapeles.
- **Sin inicio de sesión ni sincronización:** el plan queda guardado en el dispositivo donde se creó.
- **Moneda:** por defecto USD; el comprador puede cambiar a EUR, MXN, COP, ARS, CLP, PEN o BRL. Para cambiar la moneda por defecto, edita `currency: 'USD'` en `js/app.js` y ejecuta `npm run build`.
- **Vocabulario:** español neutro latinoamericano (jugo, limón, pajitas/popotes, durazno). Para España conviene cambiar "jugo" por "zumo" y "limón verde" por "lima" en `data/`.
