/* Cocktail Planner Pro — archivo generado por tools/build-bundle.mjs. No lo edites: edita los archivos en js/ y data/. */
(function () {
'use strict';
globalThis.__CPP_DATA__ = {"catalog":{"_info":"Catálogo de ingredientes. 'unit' es la unidad base (ml, g, unidad, hoja). 'package' define el envase comercial en la MISMA unidad base. 'buyAs' convierte un ingrediente de receta en otro artículo de compra con un factor registrado (cantidadArtículo = cantidad × factor). 'unitWeightG' es una regla registrada de peso aproximado por unidad, solo informativa.","categories":[{"id":"alcohol","name":"Bebidas alcohólicas","order":1},{"id":"frutas","name":"Frutas y hierbas","order":2},{"id":"mezcladores","name":"Jugos, refrescos y agua","order":3},{"id":"complementos","name":"Jarabes y complementos","order":4},{"id":"hielo","name":"Hielo","order":5},{"id":"decoracion","name":"Decoración","order":6},{"id":"utensilios","name":"Utensilios y desechables","order":7}],"items":{"ron_blanco":{"name":"Ron blanco","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"ron_oscuro":{"name":"Ron oscuro / añejo","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"tequila":{"name":"Tequila blanco","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"triple_sec":{"name":"Licor de naranja (triple sec)","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"gin":{"name":"Ginebra","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"vodka":{"name":"Vodka","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"cachaca":{"name":"Cachaza","category":"alcohol","unit":"ml","package":{"size":1000,"label":"botella de 1 L","kind":"botella"}},"aperol":{"name":"Aperol","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"prosecco":{"name":"Prosecco / vino espumoso","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"whisky":{"name":"Whisky bourbon","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"licor_durazno":{"name":"Licor de durazno","category":"alcohol","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"limon":{"name":"Limón verde","category":"frutas","unit":"unidad","unitWeightG":70,"package":{"size":14,"label":"bolsa de 1 kg (aprox. 14 u.)","kind":"paquete"}},"naranja":{"name":"Naranja","category":"frutas","unit":"unidad","unitWeightG":200,"package":{"size":10,"label":"bolsa de 2 kg (aprox. 10 u.)","kind":"paquete"}},"fresas":{"name":"Fresas","category":"frutas","unit":"g","package":{"size":500,"label":"caja de 500 g","kind":"paquete"}},"pina":{"name":"Piña fresca","category":"frutas","unit":"g","package":{"size":1000,"label":"piña entera (aprox. 1 kg de pulpa)","kind":"unidad"}},"menta":{"name":"Hierbabuena / menta","category":"frutas","unit":"hoja","package":{"size":60,"label":"manojo (aprox. 60 hojas)","kind":"paquete"}},"sandia":{"name":"Sandía","category":"frutas","unit":"g","package":{"size":4000,"label":"sandía entera (aprox. 4 kg de pulpa)","kind":"unidad"}},"mango":{"name":"Mango maduro","category":"frutas","unit":"g","package":{"size":300,"label":"mango (aprox. 300 g de pulpa)","kind":"unidad"}},"maracuya":{"name":"Pulpa de maracuyá","category":"frutas","unit":"g","package":{"size":500,"label":"paquete de 500 g","kind":"paquete"}},"jugo_limon":{"name":"Jugo de limón fresco","category":"frutas","unit":"ml","buyAs":{"item":"limon","factor":0.03333333333333333,"rule":"1 limón rinde aprox. 30 ml de jugo"}},"gajo_limon":{"name":"Gajo de limón","category":"decoracion","unit":"unidad","buyAs":{"item":"limon","factor":0.125,"rule":"1 limón = 8 gajos"}},"rodaja_limon":{"name":"Rodaja de limón","category":"decoracion","unit":"unidad","buyAs":{"item":"limon","factor":0.16666666666666666,"rule":"1 limón = 6 rodajas"}},"rodaja_naranja":{"name":"Rodaja de naranja","category":"decoracion","unit":"unidad","buyAs":{"item":"naranja","factor":0.16666666666666666,"rule":"1 naranja = 6 rodajas"}},"twist_naranja":{"name":"Cáscara de naranja (twist)","category":"decoracion","unit":"unidad","buyAs":{"item":"naranja","factor":0.1,"rule":"1 naranja = 10 tiras de cáscara"}},"rodaja_pina":{"name":"Triángulo de piña","category":"decoracion","unit":"unidad","buyAs":{"item":"pina","factor":40,"rule":"1 triángulo de piña = aprox. 40 g"}},"fresa_deco":{"name":"Fresa entera (decoración)","category":"decoracion","unit":"unidad","buyAs":{"item":"fresas","factor":15,"rule":"1 fresa = aprox. 15 g"}},"triangulo_sandia":{"name":"Triángulo de sandía","category":"decoracion","unit":"unidad","buyAs":{"item":"sandia","factor":40,"rule":"1 triángulo de sandía = aprox. 40 g"}},"ramita_menta":{"name":"Ramita de menta","category":"decoracion","unit":"unidad","buyAs":{"item":"menta","factor":4,"rule":"1 ramita = aprox. 4 hojas"}},"agua_tonica":{"name":"Agua tónica","category":"mezcladores","unit":"ml","package":{"size":350,"label":"lata de 350 ml","kind":"lata"}},"ginger_beer":{"name":"Ginger beer","category":"mezcladores","unit":"ml","package":{"size":350,"label":"lata de 350 ml","kind":"lata"}},"refresco_cola":{"name":"Refresco de cola","category":"mezcladores","unit":"ml","package":{"size":2000,"label":"botella de 2 L","kind":"botella"}},"refresco_toronja":{"name":"Refresco de toronja","category":"mezcladores","unit":"ml","package":{"size":2000,"label":"botella de 2 L","kind":"botella"}},"agua_gas":{"name":"Agua mineral con gas","category":"mezcladores","unit":"ml","package":{"size":1500,"label":"botella de 1,5 L","kind":"botella"}},"agua_natural":{"name":"Agua natural fría (para la preparación)","category":"mezcladores","unit":"ml","package":{"size":1500,"label":"botella de 1,5 L","kind":"botella"}},"agua_coco":{"name":"Agua de coco","category":"mezcladores","unit":"ml","package":{"size":1000,"label":"envase de 1 L","kind":"envase"}},"jugo_naranja":{"name":"Jugo de naranja","category":"mezcladores","unit":"ml","package":{"size":1000,"label":"envase de 1 L","kind":"envase"}},"jugo_pina":{"name":"Jugo de piña","category":"mezcladores","unit":"ml","package":{"size":1000,"label":"envase de 1 L","kind":"envase"}},"jugo_arandano":{"name":"Jugo de arándano","category":"mezcladores","unit":"ml","package":{"size":1000,"label":"envase de 1 L","kind":"envase"}},"agua_hidratacion":{"name":"Agua para hidratar a los invitados","category":"mezcladores","unit":"ml","package":{"size":1500,"label":"botella de 1,5 L","kind":"botella"}},"jarabe_simple":{"name":"Jarabe simple (natural)","category":"complementos","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"granadina":{"name":"Granadina","category":"complementos","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"jarabe_almendra":{"name":"Jarabe de almendra (orgeat)","category":"complementos","unit":"ml","package":{"size":750,"label":"botella de 750 ml","kind":"botella"}},"crema_coco":{"name":"Crema de coco","category":"complementos","unit":"ml","package":{"size":400,"label":"lata de 400 ml","kind":"lata"}},"azucar":{"name":"Azúcar","category":"complementos","unit":"g","package":{"size":1000,"label":"paquete de 1 kg","kind":"paquete"}},"sal":{"name":"Sal para escarchar","category":"complementos","unit":"g","package":{"size":500,"label":"paquete de 500 g","kind":"paquete"}},"angostura":{"name":"Amargo de Angostura","category":"complementos","unit":"ml","package":{"size":200,"label":"frasco de 200 ml","kind":"botella"}},"hielo":{"name":"Hielo en cubos","category":"hielo","unit":"g","package":{"size":3000,"label":"bolsa de 3 kg","kind":"bolsa"}},"cereza":{"name":"Cerezas en almíbar","category":"decoracion","unit":"unidad","package":{"size":30,"label":"frasco (aprox. 30 u.)","kind":"paquete"}},"sombrilla":{"name":"Sombrillitas para cócteles","category":"decoracion","unit":"unidad","package":{"size":50,"label":"paquete de 50 u.","kind":"paquete"}},"romero":{"name":"Ramita de romero","category":"decoracion","unit":"unidad","package":{"size":10,"label":"manojo (aprox. 10 ramitas)","kind":"paquete"}},"pajitas":{"name":"Pajitas / popotes","category":"utensilios","unit":"unidad","package":{"size":100,"label":"paquete de 100 u.","kind":"paquete"}},"servilletas":{"name":"Servilletas de cóctel","category":"utensilios","unit":"unidad","package":{"size":100,"label":"paquete de 100 u.","kind":"paquete"}},"vasos":{"name":"Vasos desechables o reutilizables","category":"utensilios","unit":"unidad","package":{"size":50,"label":"paquete de 50 u.","kind":"paquete"}}},"equipment":{"coctelera":{"name":"Coctelera"},"jigger":{"name":"Medidor (jigger)"},"colador":{"name":"Colador de coctelería"},"macerador":{"name":"Macerador (muddler)"},"licuadora":{"name":"Licuadora"},"cuchara":{"name":"Cuchara bailarina"},"hielera":{"name":"Hielera o nevera portátil"},"exprimidor":{"name":"Exprimidor de cítricos"},"tabla":{"name":"Tabla y cuchillo"}},"glasses":{"highball":{"name":"Vaso alto (highball)"},"rocks":{"name":"Vaso bajo (old fashioned)"},"coupe":{"name":"Copa coupé"},"margarita":{"name":"Copa margarita"},"hurricane":{"name":"Copa hurricane"},"balon":{"name":"Copa balón"},"vino":{"name":"Copa de vino"},"mule":{"name":"Taza de cobre"}}},"recipes":[{"id":"mojito","name":"Mojito clásico","type":"alcohol","photo":"assets/photos/mojito.webp","description":"Refrescante y herbal: ron blanco, menta fresca, limón y un toque de agua con gas.","glass":"highball","tools":["macerador","jigger","cuchara"],"garnish":"Ramita de menta y rodaja de limón.","ingredients":[{"id":"ron_blanco","qty":50},{"id":"jugo_limon","qty":25},{"id":"jarabe_simple","qty":20},{"id":"menta","qty":8},{"id":"agua_gas","qty":60},{"id":"hielo","qty":180},{"id":"ramita_menta","qty":1},{"id":"rodaja_limon","qty":1}],"steps":["Macera suavemente la menta con el jarabe y el jugo de limón en el vaso.","Agrega el ron y llena el vaso de hielo.","Completa con agua con gas y mezcla de abajo hacia arriba con la cuchara bailarina.","Decora con la ramita de menta y la rodaja de limón."],"visual":{"top":"#E9F5D9","bottom":"#B9DE9A","garnish":["mint","lime"],"straw":true}},{"id":"margarita","name":"Margarita","type":"alcohol","photo":"assets/photos/margarita.webp","description":"El clásico mexicano: tequila, licor de naranja y limón, con borde de sal.","glass":"margarita","tools":["coctelera","jigger","colador"],"garnish":"Borde de sal y rodaja de limón.","ingredients":[{"id":"tequila","qty":50},{"id":"triple_sec","qty":25},{"id":"jugo_limon","qty":25},{"id":"jarabe_simple","qty":10},{"id":"sal","qty":3},{"id":"hielo","qty":150},{"id":"rodaja_limon","qty":1}],"steps":["Escarcha el borde de la copa con limón y sal.","Agita en la coctelera con hielo el tequila, el licor de naranja, el jugo de limón y el jarabe.","Cuela en la copa.","Decora con una rodaja de limón."],"visual":{"top":"#F4F6C8","bottom":"#D9E58C","garnish":["lime"],"rim":"salt"}},{"id":"pina_colada","name":"Piña Colada","type":"alcohol","photo":"assets/photos/pina_colada.webp","description":"Cremosa y tropical: ron, crema de coco y jugo de piña licuados con hielo.","glass":"hurricane","tools":["licuadora","jigger"],"garnish":"Triángulo de piña y cereza.","ingredients":[{"id":"ron_blanco","qty":50},{"id":"crema_coco","qty":45},{"id":"jugo_pina","qty":90},{"id":"hielo","qty":200},{"id":"rodaja_pina","qty":1},{"id":"cereza","qty":1}],"steps":["Licúa el ron, la crema de coco y el jugo de piña con el hielo hasta que quede cremoso.","Sirve en la copa hurricane.","Decora con el triángulo de piña y la cereza."],"visual":{"top":"#FFF7E3","bottom":"#F6DE9E","garnish":["pineapple","cherry"],"straw":true,"frozen":true}},{"id":"gin_tonic","name":"Gin tonic","type":"alcohol","photo":"assets/photos/gin_tonic.webp","description":"Elegante y burbujeante: ginebra con agua tónica bien fría, limón y romero.","glass":"balon","tools":["jigger","cuchara"],"garnish":"Rodaja de limón y ramita de romero.","ingredients":[{"id":"gin","qty":50},{"id":"agua_tonica","qty":150},{"id":"hielo","qty":200},{"id":"rodaja_limon","qty":1},{"id":"romero","qty":1}],"steps":["Llena la copa balón de hielo y deja que se enfríe.","Agrega la ginebra.","Vierte la tónica despacio, por la cuchara bailarina, para conservar las burbujas.","Decora con la rodaja de limón y el romero."],"visual":{"top":"#F1F8F6","bottom":"#D3ECE6","garnish":["lime","rosemary"],"bubbles":true}},{"id":"daiquiri_fresa","name":"Daiquiri de fresa","type":"alcohol","photo":"assets/photos/daiquiri_fresa.webp","description":"Frutal y frozen: ron blanco, fresas frescas y limón licuados con hielo.","glass":"coupe","tools":["licuadora","jigger"],"garnish":"Fresa entera en el borde.","ingredients":[{"id":"ron_blanco","qty":50},{"id":"jugo_limon","qty":25},{"id":"jarabe_simple","qty":15},{"id":"fresas","qty":100},{"id":"hielo","qty":150},{"id":"fresa_deco","qty":1}],"steps":["Licúa las fresas, el ron, el jugo de limón y el jarabe con el hielo.","Sirve en la copa coupé fría.","Decora con una fresa en el borde."],"visual":{"top":"#FF9C9C","bottom":"#E8435A","garnish":["strawberry"],"frozen":true}},{"id":"moscow_mule","name":"Moscow Mule","type":"alcohol","photo":"assets/photos/moscow_mule.webp","description":"Picante y refrescante: vodka, ginger beer y limón en taza de cobre.","glass":"mule","tools":["jigger","cuchara"],"garnish":"Gajo de limón y ramita de menta.","ingredients":[{"id":"vodka","qty":50},{"id":"jugo_limon","qty":15},{"id":"ginger_beer","qty":120},{"id":"hielo","qty":180},{"id":"gajo_limon","qty":1},{"id":"ramita_menta","qty":1}],"steps":["Llena la taza de cobre con hielo.","Agrega el vodka y el jugo de limón.","Completa con ginger beer y mezcla suavemente.","Decora con el gajo de limón y la menta."],"visual":{"top":"#F7EFD8","bottom":"#E9D49E","garnish":["mint","lime"]}},{"id":"tequila_sunrise","name":"Tequila Sunrise","type":"alcohol","photo":"assets/photos/tequila_sunrise.webp","description":"Un atardecer en el vaso: tequila, jugo de naranja y granadina en capas.","glass":"highball","tools":["jigger","cuchara"],"garnish":"Rodaja de naranja y cereza.","ingredients":[{"id":"tequila","qty":45},{"id":"jugo_naranja","qty":90},{"id":"granadina","qty":15},{"id":"hielo","qty":180},{"id":"rodaja_naranja","qty":1},{"id":"cereza","qty":1}],"steps":["Llena el vaso de hielo y agrega el tequila y el jugo de naranja.","Vierte la granadina despacio por el borde para que baje al fondo.","No mezcles, para mantener el degradado.","Decora con la naranja y la cereza."],"visual":{"top":"#FFC24A","bottom":"#E8434F","garnish":["orange","cherry"],"straw":true}},{"id":"cuba_libre","name":"Cuba Libre","type":"alcohol","photo":"assets/photos/cuba_libre.webp","description":"Sencillo y popular: ron oscuro, refresco de cola y un toque de limón.","glass":"highball","tools":["jigger"],"garnish":"Gajo de limón.","ingredients":[{"id":"ron_oscuro","qty":50},{"id":"refresco_cola","qty":120},{"id":"jugo_limon","qty":10},{"id":"hielo","qty":180},{"id":"gajo_limon","qty":1}],"steps":["Llena el vaso de hielo.","Agrega el ron y el jugo de limón.","Completa con el refresco de cola y mezcla suavemente.","Decora con el gajo de limón."],"visual":{"top":"#8A4B2A","bottom":"#3B1A0E","garnish":["lime"],"bubbles":true,"straw":true}},{"id":"caipirinha","name":"Caipiriña","type":"alcohol","photo":"assets/photos/caipirinha.webp","description":"La joya brasileña: cachaza, limón macerado con azúcar y hielo picado.","glass":"rocks","tools":["macerador","tabla"],"garnish":"El propio limón macerado.","ingredients":[{"id":"cachaca","qty":60},{"id":"limon","qty":1},{"id":"azucar","qty":15},{"id":"hielo","qty":180}],"steps":["Corta el limón en gajos y quítale el centro blanco.","Macera el limón con el azúcar en el vaso.","Llena con hielo picado y agrega la cachaza.","Mezcla bien y sirve."],"visual":{"top":"#F2F7DC","bottom":"#CFE59A","garnish":["lime"]}},{"id":"aperol_spritz","name":"Aperol Spritz","type":"alcohol","photo":"assets/photos/aperol_spritz.webp","description":"Aperitivo italiano: Aperol, espumoso y agua con gas, ligero y burbujeante.","glass":"vino","tools":["jigger","cuchara"],"garnish":"Rodaja de naranja.","ingredients":[{"id":"prosecco","qty":90},{"id":"aperol","qty":60},{"id":"agua_gas","qty":30},{"id":"hielo","qty":150},{"id":"rodaja_naranja","qty":1}],"steps":["Llena la copa de vino con hielo.","Agrega el espumoso y después el Aperol.","Completa con un toque de agua con gas.","Decora con la rodaja de naranja."],"visual":{"top":"#FFB15C","bottom":"#F26B2A","garnish":["orange"],"bubbles":true}},{"id":"sex_on_the_beach","name":"Sex on the Beach","type":"alcohol","photo":"assets/photos/sex_on_the_beach.webp","description":"Dulce y frutal: vodka, licor de durazno, naranja y arándano.","glass":"highball","tools":["coctelera","jigger"],"garnish":"Rodaja de naranja.","ingredients":[{"id":"vodka","qty":40},{"id":"licor_durazno","qty":20},{"id":"jugo_naranja","qty":60},{"id":"jugo_arandano","qty":60},{"id":"hielo","qty":180},{"id":"rodaja_naranja","qty":1}],"steps":["Agita el vodka, el licor de durazno y el jugo de naranja con hielo.","Sirve en vaso alto con hielo.","Vierte el jugo de arándano por encima para crear capas.","Decora con la rodaja de naranja."],"visual":{"top":"#FFB44D","bottom":"#D8344F","garnish":["orange"],"straw":true}},{"id":"cosmopolitan","name":"Cosmopolitan","type":"alcohol","photo":"assets/photos/cosmopolitan.webp","description":"Sofisticado y rosado: vodka, licor de naranja, arándano y limón.","glass":"coupe","tools":["coctelera","jigger","colador"],"garnish":"Cáscara de naranja.","ingredients":[{"id":"vodka","qty":40},{"id":"triple_sec","qty":15},{"id":"jugo_arandano","qty":30},{"id":"jugo_limon","qty":15},{"id":"hielo","qty":120},{"id":"twist_naranja","qty":1}],"steps":["Agita todos los ingredientes con hielo durante 10 segundos.","Haz un doble colado en la copa coupé fría.","Perfuma con la cáscara de naranja y úsala como decoración."],"visual":{"top":"#FF8FA3","bottom":"#D9406A","garnish":["twist"]}},{"id":"mai_tai","name":"Mai Tai","type":"alcohol","photo":"assets/photos/mai_tai.webp","description":"Ícono tiki: dos rones, licor de naranja, almendra y limón.","glass":"rocks","tools":["coctelera","jigger"],"garnish":"Ramita de menta, gajo de limón y sombrillita.","ingredients":[{"id":"ron_blanco","qty":30},{"id":"ron_oscuro","qty":30},{"id":"triple_sec","qty":15},{"id":"jarabe_almendra","qty":15},{"id":"jugo_limon","qty":25},{"id":"hielo","qty":180},{"id":"ramita_menta","qty":1},{"id":"gajo_limon","qty":1},{"id":"sombrilla","qty":1}],"steps":["Agita el ron blanco, el licor de naranja, el jarabe de almendra y el limón con hielo.","Sirve sobre hielo en vaso bajo.","Termina con el ron oscuro por encima.","Decora con menta, limón y sombrillita."],"visual":{"top":"#F7B05B","bottom":"#B5521F","garnish":["mint","umbrella"]}},{"id":"paloma","name":"Paloma","type":"alcohol","photo":"assets/photos/paloma.webp","description":"La favorita de México: tequila y refresco de toronja con limón y sal.","glass":"highball","tools":["jigger"],"garnish":"Borde de sal y gajo de limón.","ingredients":[{"id":"tequila","qty":50},{"id":"refresco_toronja","qty":150},{"id":"jugo_limon","qty":15},{"id":"sal","qty":2},{"id":"hielo","qty":180},{"id":"gajo_limon","qty":1}],"steps":["Escarcha con sal la mitad del borde del vaso.","Llena de hielo y agrega el tequila y el jugo de limón.","Completa con el refresco de toronja.","Decora con el gajo de limón."],"visual":{"top":"#FFE1D6","bottom":"#F7A99A","garnish":["lime"],"rim":"salt","bubbles":true}},{"id":"whisky_sour","name":"Whisky Sour","type":"alcohol","photo":"assets/photos/whisky_sour.webp","description":"Equilibrio perfecto: bourbon, limón, jarabe y unas gotas de amargo.","glass":"rocks","tools":["coctelera","jigger","colador"],"garnish":"Rodaja de naranja y cereza.","ingredients":[{"id":"whisky","qty":50},{"id":"jugo_limon","qty":25},{"id":"jarabe_simple","qty":20},{"id":"angostura","qty":1},{"id":"hielo","qty":150},{"id":"rodaja_naranja","qty":1},{"id":"cereza","qty":1}],"steps":["Agita el whisky, el limón y el jarabe con hielo.","Cuela sobre vaso bajo con hielo nuevo.","Añade 2 gotas de amargo de Angostura.","Decora con naranja y cereza."],"visual":{"top":"#F6CF7A","bottom":"#C98A2B","garnish":["orange","cherry"]}},{"id":"mojito_sin","name":"Mojito sin alcohol","type":"sin","photo":"assets/photos/mojito_sin.webp","description":"Toda la frescura del mojito, sin alcohol: menta, limón y agua con gas.","glass":"highball","tools":["macerador","cuchara"],"garnish":"Ramita de menta y rodaja de limón.","ingredients":[{"id":"jugo_limon","qty":25},{"id":"jarabe_simple","qty":25},{"id":"menta","qty":8},{"id":"agua_gas","qty":150},{"id":"hielo","qty":180},{"id":"ramita_menta","qty":1},{"id":"rodaja_limon","qty":1}],"steps":["Macera la menta con el jarabe y el jugo de limón.","Llena el vaso de hielo.","Completa con agua con gas y mezcla.","Decora con menta y limón."],"visual":{"top":"#EEF8E2","bottom":"#BFE3A3","garnish":["mint","lime"],"straw":true,"bubbles":true}},{"id":"pina_colada_virgen","name":"Piña Colada sin alcohol","type":"sin","photo":"assets/photos/pina_colada_virgen.webp","description":"Cremosa, tropical y para todas las edades: coco y piña licuados.","glass":"hurricane","tools":["licuadora"],"garnish":"Triángulo de piña, cereza y sombrillita.","ingredients":[{"id":"crema_coco","qty":60},{"id":"jugo_pina","qty":120},{"id":"hielo","qty":200},{"id":"rodaja_pina","qty":1},{"id":"cereza","qty":1},{"id":"sombrilla","qty":1}],"steps":["Licúa la crema de coco y el jugo de piña con el hielo.","Sirve en la copa hurricane.","Decora con piña, cereza y sombrillita."],"visual":{"top":"#FFF9EA","bottom":"#F8E2A8","garnish":["pineapple","umbrella"],"frozen":true,"straw":true}},{"id":"limonada_tropical","name":"Limonada tropical","type":"sin","photo":"assets/photos/limonada_tropical.webp","description":"Limón, piña y maracuyá: una limonada con sabor a vacaciones.","glass":"highball","tools":["exprimidor","cuchara"],"garnish":"Rodaja de limón.","ingredients":[{"id":"jugo_limon","qty":30},{"id":"jugo_pina","qty":60},{"id":"maracuya","qty":30},{"id":"jarabe_simple","qty":20},{"id":"agua_natural","qty":120},{"id":"hielo","qty":180},{"id":"rodaja_limon","qty":1}],"steps":["Mezcla el jugo de limón, el jugo de piña, la pulpa de maracuyá y el jarabe.","Agrega el agua fría y mezcla.","Sirve sobre hielo.","Decora con una rodaja de limón."],"visual":{"top":"#FFF3B8","bottom":"#F6C453","garnish":["lime"],"straw":true}},{"id":"strawberry_lemonade","name":"Limonada de fresa","type":"sin","photo":"assets/photos/strawberry_lemonade.webp","description":"Limonada rosada con fresas frescas y un toque de agua con gas.","glass":"highball","tools":["licuadora","cuchara"],"garnish":"Fresa entera.","ingredients":[{"id":"fresas","qty":60},{"id":"jugo_limon","qty":30},{"id":"jarabe_simple","qty":25},{"id":"agua_gas","qty":120},{"id":"hielo","qty":180},{"id":"fresa_deco","qty":1}],"steps":["Licúa las fresas con el jugo de limón y el jarabe.","Sirve sobre hielo.","Completa con agua con gas y mezcla suavemente.","Decora con una fresa."],"visual":{"top":"#FFD0D3","bottom":"#F07868","garnish":["strawberry"],"straw":true,"bubbles":true}},{"id":"virgin_margarita","name":"Margarita sin alcohol","type":"sin","photo":"assets/photos/virgin_margarita.webp","description":"Cítrica y con borde de sal, sin alcohol: limón, naranja y agua con gas.","glass":"margarita","tools":["coctelera","colador"],"garnish":"Borde de sal y rodaja de limón.","ingredients":[{"id":"jugo_limon","qty":30},{"id":"jugo_naranja","qty":60},{"id":"jarabe_simple","qty":15},{"id":"agua_gas","qty":30},{"id":"sal","qty":3},{"id":"hielo","qty":150},{"id":"rodaja_limon","qty":1}],"steps":["Escarcha la copa con sal.","Agita el jugo de limón, el de naranja y el jarabe con hielo.","Cuela en la copa y completa con un toque de agua con gas.","Decora con la rodaja de limón."],"visual":{"top":"#F8F7C9","bottom":"#E6E38A","garnish":["lime"],"rim":"salt"}},{"id":"tropical_sunrise","name":"Sunrise tropical","type":"sin","photo":"assets/photos/tropical_sunrise.webp","description":"El degradado del sunrise con naranja, piña y granadina.","glass":"highball","tools":["cuchara"],"garnish":"Rodaja de naranja y cereza.","ingredients":[{"id":"jugo_naranja","qty":90},{"id":"jugo_pina","qty":60},{"id":"granadina","qty":15},{"id":"hielo","qty":180},{"id":"rodaja_naranja","qty":1},{"id":"cereza","qty":1}],"steps":["Llena el vaso de hielo y agrega los jugos de naranja y piña.","Vierte la granadina despacio para que baje al fondo.","Decora con naranja y cereza."],"visual":{"top":"#FFD45E","bottom":"#F0505A","garnish":["orange","cherry"],"straw":true}},{"id":"sandia_fresh","name":"Refresco de sandía","type":"sin","photo":"assets/photos/sandia_fresh.webp","description":"Sandía licuada con limón y menta: ligera, roja y muy refrescante.","glass":"highball","tools":["licuadora","tabla"],"garnish":"Triángulo de sandía.","ingredients":[{"id":"sandia","qty":200},{"id":"jugo_limon","qty":20},{"id":"jarabe_simple","qty":10},{"id":"menta","qty":4},{"id":"agua_gas","qty":60},{"id":"hielo","qty":150},{"id":"triangulo_sandia","qty":1}],"steps":["Licúa la sandía sin semillas con el limón, el jarabe y la menta.","Cuela si prefieres una textura más fina.","Sirve sobre hielo y completa con agua con gas.","Decora con un triángulo de sandía."],"visual":{"top":"#FFB3B0","bottom":"#EE5A5F","garnish":["watermelon"],"straw":true}},{"id":"passion_fruit_cooler","name":"Refresco de maracuyá","type":"sin","photo":"assets/photos/passion_fruit_cooler.webp","description":"Maracuyá intenso con agua con gas y menta: ácido, aromático y burbujeante.","glass":"highball","tools":["cuchara"],"garnish":"Ramita de menta.","ingredients":[{"id":"maracuya","qty":60},{"id":"jugo_limon","qty":10},{"id":"jarabe_simple","qty":25},{"id":"agua_gas","qty":120},{"id":"hielo","qty":180},{"id":"ramita_menta","qty":1}],"steps":["Mezcla la pulpa de maracuyá con el limón y el jarabe.","Agrega hielo y completa con agua con gas.","Mezcla suavemente.","Decora con la ramita de menta."],"visual":{"top":"#FFE07A","bottom":"#F6A33B","garnish":["mint"],"bubbles":true,"straw":true}},{"id":"coco_paradise","name":"Paraíso de coco","type":"sin","photo":"assets/photos/coco_paradise.webp","description":"Agua de coco, crema de coco y piña: suave, hidratante y tropical.","glass":"hurricane","tools":["coctelera"],"garnish":"Triángulo de piña y sombrillita.","ingredients":[{"id":"agua_coco","qty":150},{"id":"crema_coco","qty":30},{"id":"jugo_pina","qty":60},{"id":"hielo","qty":180},{"id":"rodaja_pina","qty":1},{"id":"sombrilla","qty":1}],"steps":["Agita el agua de coco, la crema de coco y el jugo de piña con hielo.","Sirve sobre hielo nuevo.","Decora con piña y sombrillita."],"visual":{"top":"#FBFAF2","bottom":"#E8E3C8","garnish":["pineapple","umbrella"],"straw":true}},{"id":"mango_splash","name":"Smoothie de mango","type":"sin","photo":"assets/photos/mango_splash.webp","description":"Mango maduro licuado con naranja y limón: dorado y cremoso.","glass":"hurricane","tools":["licuadora","tabla"],"garnish":"Rodaja de naranja.","ingredients":[{"id":"mango","qty":120},{"id":"jugo_naranja","qty":90},{"id":"jugo_limon","qty":15},{"id":"jarabe_simple","qty":10},{"id":"hielo","qty":150},{"id":"rodaja_naranja","qty":1}],"steps":["Licúa la pulpa de mango con los jugos, el jarabe y el hielo.","Sirve en la copa hurricane.","Decora con la rodaja de naranja."],"visual":{"top":"#FFD36B","bottom":"#F6A33B","garnish":["orange"],"frozen":true,"straw":true}}]};

/* ===== js/format.js ===== */
const M_format = (function () {
/** Formato de cantidades y monedas (español). Módulo puro. */

const CURRENCIES = [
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

function formatNumber(n, max = 1) {
  return nf(max).format(n);
}

/** Cantidad legible: ml → L, g → kg, unidades y hojas con plural. */
function formatQty(qty, unit) {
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
function formatPortion(qty, unit) {
  const labels = { ml: 'ml', g: 'g', hoja: qty === 1 ? 'hoja' : 'hojas', unidad: qty === 1 ? 'unidad' : 'unidades' };
  return `${formatNumber(qty, 2)} ${labels[unit] || unit}`;
}

function packagesLabel(n, kind) {
  const names = {
    botella: ['botella', 'botellas'], lata: ['lata', 'latas'], bolsa: ['bolsa', 'bolsas'],
    paquete: ['paquete', 'paquetes'], envase: ['envase', 'envases'], unidad: ['unidad', 'unidades']
  };
  const [s, p] = names[kind] || ['unidad', 'unidades'];
  return `${formatNumber(n, 0)} ${n === 1 ? s : p}`;
}

function currencyInfo(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}

function formatMoney(value, code) {
  const c = currencyInfo(code);
  const noDecimals = ['CLP', 'COP'].includes(c.code);
  return new Intl.NumberFormat(c.locale, {
    style: 'currency', currency: c.code,
    minimumFractionDigits: noDecimals ? 0 : 2, maximumFractionDigits: noDecimals ? 0 : 2
  }).format(value || 0);
}

return { CURRENCIES, formatNumber, formatQty, formatPortion, packagesLabel, currencyInfo, formatMoney };
})();

/* ===== js/calculator.js ===== */
const M_calculator = (function () {
/**
 * Cocktail Planner Pro — motor de cálculo.
 * Módulo puro (sin DOM): recibe datos y devuelve resultados. Se prueba en Node con `npm test`.
 *
 * Fórmula base de porciones (estimación):
 *   porciones = invitados × % consumidores × cócteles por persona cada 4 h × factor del evento × horas / 4
 */

const EPS = 1e-9;

const EVENT_TYPES = [
  { id: 'cumpleanos', name: 'Cumpleaños' },
  { id: 'bodas', name: 'Boda' },
  { id: 'familiar', name: 'Reunión familiar' },
  { id: 'corporativo', name: 'Evento corporativo' },
  { id: 'casa', name: 'Fiesta en casa' },
  { id: 'otro', name: 'Otros eventos' }
];

const PROFILES = [
  { id: 'bajo', name: 'Bajo' },
  { id: 'moderado', name: 'Moderado' },
  { id: 'alto', name: 'Alto' }
];

/** Parámetros por defecto. Todos son estimaciones editables por el usuario. */
const DEFAULT_PARAMS = Object.freeze({
  /** Cócteles por persona en un evento de 4 horas, según el perfil de consumo. */
  rates: { bajo: 2, moderado: 3, alto: 4 },
  /** Multiplicador por tipo de celebración (1 = sin ajuste). */
  eventFactors: { cumpleanos: 1, bodas: 1.1, familiar: 0.9, corporativo: 0.8, casa: 1, otro: 1 },
  /** Hielo extra para enfriar botellas y latas, en kg por invitado. */
  coolingIceKgPerGuest: 0.3,
  /** Agua para hidratación, en ml por invitado por hora (consumo responsable). */
  waterMlPerGuestPerHour: 125,
  /** Vasos por invitado (0 = no incluir). */
  cupsPerGuest: 2,
  /** Servilletas por cóctel (0 = no incluir). */
  napkinsPerDrink: 1,
  /** Pajitas por cóctel servido con pajita (0 = no incluir). */
  strawsPerDrink: 1
});

class PlanError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'PlanError';
    this.field = field;
  }
}

function mergeParams(custom = {}) {
  return {
    ...DEFAULT_PARAMS,
    ...custom,
    rates: { ...DEFAULT_PARAMS.rates, ...(custom.rates || {}) },
    eventFactors: { ...DEFAULT_PARAMS.eventFactors, ...(custom.eventFactors || {}) }
  };
}

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

/** Valida los datos del evento. Devuelve { campo: mensaje } (vacío si todo está bien). */
function validateEvent(event) {
  const e = {};
  const g = event?.guests;
  if (!isNum(g) || !Number.isInteger(g)) e.guests = 'Indica el número de invitados con un número entero.';
  else if (g < 1) e.guests = 'Debe haber al menos 1 invitado.';
  else if (g > 5000) e.guests = 'El máximo es de 5000 invitados.';

  const h = event?.hours;
  if (!isNum(h)) e.hours = 'Indica la duración del evento en horas.';
  else if (h < 1) e.hours = 'La duración mínima es de 1 hora.';
  else if (h > 24) e.hours = 'La duración máxima es de 24 horas.';

  if (!EVENT_TYPES.some((t) => t.id === event?.type)) e.type = 'Elige el tipo de celebración.';
  if (!PROFILES.some((p) => p.id === event?.profile)) e.profile = 'Elige el perfil de consumo.';

  const a = event?.alcoholPct;
  if (!isNum(a) || a < 0 || a > 100) e.alcoholPct = 'El porcentaje de invitados que beben alcohol debe estar entre 0 y 100.';

  const m = event?.marginPct;
  if (!isNum(m) || m < 0 || m > 100) e.marginPct = 'El margen de seguridad debe estar entre 0 y 100 %.';
  return e;
}

function validateParams(params) {
  const e = {};
  for (const p of PROFILES) {
    const r = params.rates[p.id];
    if (!isNum(r) || r < 0 || r > 20) e[`rate_${p.id}`] = `El consumo del perfil ${p.name.toLowerCase()} debe estar entre 0 y 20 cócteles.`;
  }
  for (const t of EVENT_TYPES) {
    const f = params.eventFactors[t.id];
    if (!isNum(f) || f < 0.1 || f > 3) e[`factor_${t.id}`] = `El factor de "${t.name}" debe estar entre 0,1 y 3.`;
  }
  const ranges = {
    coolingIceKgPerGuest: [0, 5, 'El hielo para enfriar bebidas debe estar entre 0 y 5 kg por invitado.'],
    waterMlPerGuestPerHour: [0, 2000, 'El agua por invitado debe estar entre 0 y 2000 ml por hora.'],
    cupsPerGuest: [0, 20, 'Los vasos por invitado deben estar entre 0 y 20.'],
    napkinsPerDrink: [0, 5, 'Las servilletas por cóctel deben estar entre 0 y 5.'],
    strawsPerDrink: [0, 5, 'Las pajitas por cóctel deben estar entre 0 y 5.']
  };
  for (const [k, [min, max, msg]] of Object.entries(ranges)) {
    if (!isNum(params[k]) || params[k] < min || params[k] > max) e[k] = msg;
  }
  return e;
}

/** Porciones estimadas sin redondear, separadas en con y sin alcohol. */
function estimateServings(event, params, { hasAlcohol, hasNonAlcohol }) {
  const perPerson = params.rates[event.profile] * params.eventFactors[event.type] * (event.hours / 4);
  const share = event.alcoholPct / 100;
  const alcohol = hasAlcohol ? event.guests * share * perPerson : 0;
  // Los no consumidores de alcohol toman cócteles sin alcohol.
  // Si no se eligió ningún cóctel con alcohol, todos los invitados toman sin alcohol.
  const nonAlcoholShare = hasAlcohol ? 1 - share : 1;
  const nonAlcohol = hasNonAlcohol ? event.guests * nonAlcoholShare * perPerson : 0;
  return { perPerson, alcohol, nonAlcohol };
}

const ceilSafe = (x) => Math.ceil(x - EPS);

/**
 * Reparte `total` porciones enteras según pesos (método del mayor resto).
 * La suma siempre es exactamente `total`. Pesos todos en 0 => reparto igual.
 */
function distribute(total, entries) {
  if (!entries.length) return [];
  let weights = entries.map((e) => (isNum(e.weight) && e.weight > 0 ? e.weight : 0));
  let sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) {
    weights = entries.map(() => 1);
    sum = entries.length;
  }
  const raw = weights.map((w) => (total * w) / sum);
  const floors = raw.map((r) => Math.floor(r + EPS));
  let rest = total - floors.reduce((a, b) => a + b, 0);
  const order = raw
    .map((r, i) => ({ i, frac: r - floors[i], w: weights[i] }))
    .filter((o) => o.w > 0)
    .sort((a, b) => b.frac - a.frac || b.w - a.w || a.i - b.i);
  for (let k = 0; rest > 0 && order.length; k = (k + 1) % order.length, rest--) floors[order[k].i] += 1;
  return entries.map((e, i) => ({ id: e.id, portions: floors[i], share: weights[i] / sum }));
}

/** Resuelve el artículo de compra de un ingrediente de receta, sin mezclar unidades. */
function resolvePurchase(ingredientId, qty, catalog) {
  const ing = catalog.items[ingredientId];
  if (!ing) throw new PlanError(`Ingrediente desconocido en el catálogo: "${ingredientId}".`);
  if (ing.buyAs) {
    const target = catalog.items[ing.buyAs.item];
    if (!target) throw new PlanError(`La regla de compra de "${ing.name}" apunta a un artículo inexistente.`);
    if (!target.package) throw new PlanError(`"${target.name}" no tiene envase comercial definido.`);
    if (!isNum(ing.buyAs.factor) || ing.buyAs.factor <= 0) throw new PlanError(`Factor de conversión inválido en "${ing.name}".`);
    return { itemId: ing.buyAs.item, qty: qty * ing.buyAs.factor, unit: target.unit, rule: ing.buyAs.rule };
  }
  if (!ing.package) throw new PlanError(`"${ing.name}" no tiene envase comercial ni regla de conversión.`);
  if (ing.package.unit && ing.package.unit !== ing.unit) {
    throw new PlanError(`Unidades incompatibles en "${ing.name}": ${ing.unit} vs ${ing.package.unit}.`);
  }
  return { itemId: ingredientId, qty, unit: ing.unit, rule: null };
}

/**
 * Calcula el plan completo.
 * @param {object} input
 * @param {object} input.event  { guests, hours, type, profile, alcoholPct, marginPct }
 * @param {Array}  input.selection [{ id, weight }]
 * @param {Array}  input.recipes  catálogo de recetas
 * @param {object} input.catalog  catálogo de ingredientes
 * @param {object} [input.params] parámetros personalizados
 */
function calculatePlan({ event, selection, recipes, catalog, params: customParams }) {
  const params = mergeParams(customParams);
  const errors = { ...validateEvent(event), ...validateParams(params) };
  const firstError = Object.entries(errors)[0];
  if (firstError) throw new PlanError(firstError[1], firstError[0]);
  if (!Array.isArray(selection) || selection.length === 0) {
    throw new PlanError('Selecciona al menos un cóctel para calcular.', 'selection');
  }

  const byId = new Map(recipes.map((r) => [r.id, r]));
  const seen = new Set();
  const chosen = [];
  for (const s of selection) {
    const r = byId.get(s.id);
    if (!r) throw new PlanError(`Receta desconocida: "${s.id}".`, 'selection');
    if (seen.has(s.id)) continue; // evita duplicados en la selección
    seen.add(s.id);
    chosen.push({ recipe: r, weight: s.weight });
  }
  const alc = chosen.filter((c) => c.recipe.type === 'alcohol');
  const sin = chosen.filter((c) => c.recipe.type !== 'alcohol');

  const est = estimateServings(event, params, { hasAlcohol: alc.length > 0, hasNonAlcohol: sin.length > 0 });
  const alcoholTotal = ceilSafe(est.alcohol);
  const nonAlcoholTotal = ceilSafe(est.nonAlcohol);

  const warnings = [];
  if (alc.length && event.alcoholPct === 0) {
    warnings.push('Elegiste cócteles con alcohol, pero el porcentaje de quienes beben es 0 %: no se calculó ningún trago con alcohol.');
  }
  if (alc.length && !sin.length && event.alcoholPct < 100) {
    warnings.push('No elegiste ningún cóctel sin alcohol. Te recomendamos incluir al menos una opción sin alcohol para quienes no beben.');
  }

  const dist = [
    ...distribute(alcoholTotal, alc.map((c) => ({ id: c.recipe.id, weight: c.weight }))),
    ...distribute(nonAlcoholTotal, sin.map((c) => ({ id: c.recipe.id, weight: c.weight })))
  ];
  const portionsById = new Map(dist.map((d) => [d.id, d]));

  const perRecipe = chosen.map(({ recipe }) => {
    const d = portionsById.get(recipe.id);
    return { id: recipe.id, name: recipe.name, type: recipe.type, glass: recipe.glass, portions: d.portions, share: d.share };
  });

  // 1) Ingredientes por receta (unidades de receta) y 2) consolidación por artículo de compra.
  const items = new Map();
  const addToItem = (itemId, qty, source) => {
    if (qty <= 0) return;
    const def = catalog.items[itemId];
    let it = items.get(itemId);
    if (!it) {
      it = { id: itemId, name: def.name, category: def.category, unit: def.unit, net: 0, sources: [] };
      items.set(itemId, it);
    }
    if (it.unit !== def.unit) throw new PlanError(`Unidades incompatibles al consolidar "${def.name}".`);
    it.net += qty;
    it.sources.push(source);
  };

  for (const { recipe } of chosen) {
    const portions = portionsById.get(recipe.id).portions;
    if (!portions) continue;
    for (const ing of recipe.ingredients) {
      if (!isNum(ing.qty) || ing.qty < 0) throw new PlanError(`Cantidad inválida de "${ing.id}" en "${recipe.name}".`);
      const recipeQty = ing.qty * portions;
      const p = resolvePurchase(ing.id, recipeQty, catalog);
      addToItem(p.itemId, p.qty, {
        kind: 'receta', recipeId: recipe.id, recipe: recipe.name,
        ingredient: catalog.items[ing.id].name, qty: recipeQty, unit: catalog.items[ing.id].unit, rule: p.rule
      });
    }
  }

  const totalDrinks = perRecipe.reduce((a, r) => a + r.portions, 0);
  const strawDrinks = perRecipe.reduce((a, r) => a + (byId.get(r.id).visual?.straw ? r.portions : 0), 0);

  // Extras configurables
  const extra = (itemId, qty, label) => addToItem(itemId, qty, { kind: 'extra', ingredient: label, qty, unit: catalog.items[itemId].unit });
  if (totalDrinks > 0) {
    extra('hielo', event.guests * params.coolingIceKgPerGuest * 1000, 'Hielo para enfriar bebidas');
    extra('agua_hidratacion', event.guests * event.hours * params.waterMlPerGuestPerHour, 'Agua para los invitados');
    extra('vasos', event.guests * params.cupsPerGuest, 'Vasos por invitado');
    extra('servilletas', totalDrinks * params.napkinsPerDrink, 'Servilletas por cóctel');
    extra('pajitas', strawDrinks * params.strawsPerDrink, 'Pajitas por cóctel');
  }

  // 3) Margen de seguridad, 4) presentaciones comerciales redondeadas hacia arriba.
  const factor = 1 + event.marginPct / 100;
  const categoryOrder = new Map(catalog.categories.map((c) => [c.id, c.order]));
  const list = [...items.values()].map((it) => {
    const def = catalog.items[it.id];
    const required = it.net * factor;
    const packages = ceilSafe(required / def.package.size);
    const purchased = packages * def.package.size;
    const approxKg = def.unitWeightG ? (required * def.unitWeightG) / 1000 : null;
    return {
      ...it,
      required,
      packageSize: def.package.size,
      packageLabel: def.package.label,
      packageKind: def.package.kind,
      packages,
      purchased,
      leftover: purchased - required,
      approxKg
    };
  }).sort((a, b) => (categoryOrder.get(a.category) - categoryOrder.get(b.category)) || a.name.localeCompare(b.name, 'es'));

  // Cristalería y equipo
  const glassware = new Map();
  for (const r of perRecipe) {
    if (!r.portions) continue;
    glassware.set(r.glass, (glassware.get(r.glass) || 0) + r.portions);
  }
  const equipment = new Set(['hielera']);
  for (const { recipe } of chosen) {
    if (portionsById.get(recipe.id).portions) (recipe.tools || []).forEach((t) => equipment.add(t));
  }

  const kindCount = (kinds) => list.filter((i) => kinds.includes(i.packageKind)).reduce((a, i) => a + i.packages, 0);
  const iceItem = list.find((i) => i.id === 'hielo');

  return {
    event: { ...event },
    params,
    estimate: { perPerson: est.perPerson, alcoholRaw: est.alcohol, nonAlcoholRaw: est.nonAlcohol },
    totals: {
      drinks: totalDrinks,
      alcohol: perRecipe.filter((r) => r.type === 'alcohol').reduce((a, r) => a + r.portions, 0),
      nonAlcohol: perRecipe.filter((r) => r.type !== 'alcohol').reduce((a, r) => a + r.portions, 0),
      bottles: kindCount(['botella']),
      alcoholBottles: list.filter((i) => i.category === 'alcohol').reduce((a, i) => a + i.packages, 0),
      cans: kindCount(['lata']),
      packs: kindCount(['paquete', 'bolsa']),
      others: kindCount(['envase', 'unidad']),
      iceKg: iceItem ? iceItem.required / 1000 : 0,
      iceBags: iceItem ? iceItem.packages : 0,
      fruitItems: list.filter((i) => i.category === 'frutas').reduce((a, i) => a + i.packages, 0)
    },
    perRecipe,
    items: list,
    glassware: [...glassware.entries()].map(([id, count]) => ({ id, name: catalog.glasses?.[id]?.name || id, count })),
    equipment: [...equipment].map((id) => ({ id, name: catalog.equipment?.[id]?.name || id })),
    warnings
  };
}

return { EPS, EVENT_TYPES, PROFILES, DEFAULT_PARAMS, PlanError, mergeParams, validateEvent, validateParams, estimateServings, ceilSafe, distribute, resolvePurchase, calculatePlan };
})();

/* ===== js/budget.js ===== */
const M_budget = (function () {
/** Presupuesto y lista de compras. Módulo puro (sin DOM). */
const { formatQty } = M_format;

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

/** Cantidad de envases a comprar: la calculada o la editada por el usuario. */
function effectivePackages(item, overrides = {}) {
  const o = overrides[item.id];
  return isNum(o) && o >= 0 ? Math.floor(o) : item.packages;
}

/**
 * @param {object} plan resultado de calculatePlan
 * @param {object} prices { itemId: precio por envase }
 * @param {object} overrides { itemId: envases editados }
 */
function computeBudget(plan, prices = {}, overrides = {}, catalog) {
  const lines = plan.items.map((item) => {
    const packages = effectivePackages(item, overrides);
    const price = isNum(prices[item.id]) && prices[item.id] >= 0 ? prices[item.id] : null;
    return { id: item.id, category: item.category, packages, price, cost: price === null ? 0 : price * packages, edited: packages !== item.packages };
  });
  const byCategory = {};
  for (const l of lines) {
    byCategory[l.category] = byCategory[l.category] || { cost: 0, items: 0, priced: 0 };
    byCategory[l.category].cost += l.cost;
    byCategory[l.category].items += 1;
    if (l.price !== null) byCategory[l.category].priced += 1;
  }
  const total = lines.reduce((a, l) => a + l.cost, 0);
  const priced = lines.filter((l) => l.price !== null).length;
  const guests = plan.event.guests;
  const drinks = plan.totals.drinks;
  const categories = (catalog?.categories || []).slice().sort((a, b) => a.order - b.order)
    .filter((c) => byCategory[c.id]).map((c) => ({ ...c, ...byCategory[c.id] }));
  return {
    lines: Object.fromEntries(lines.map((l) => [l.id, l])),
    categories,
    total,
    perGuest: guests > 0 ? total / guests : 0,
    perDrink: drinks > 0 ? total / drinks : 0,
    priced,
    missing: lines.length - priced,
    count: lines.length
  };
}

const csvCell = (v) => {
  const s = String(v ?? '');
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** CSV con separador ";" y BOM UTF-8 para abrir directo en Excel en español. */
function buildCSV(plan, { prices = {}, overrides = {}, bought = {}, currency = 'USD', catalog, eventName = '' } = {}) {
  const budget = computeBudget(plan, prices, overrides, catalog);
  const catName = Object.fromEntries((catalog?.categories || []).map((c) => [c.id, c.name]));
  const num = (n, d = 2) => (isNum(n) ? n.toFixed(d).replace('.', ',') : '');
  const rows = [];
  rows.push(['Cocktail Planner Pro — Lista de compras']);
  if (eventName) rows.push(['Evento', eventName]);
  rows.push(['Invitados', plan.event.guests, 'Duración (h)', plan.event.hours, 'Cócteles estimados', plan.totals.drinks]);
  rows.push(['Margen de seguridad (%)', plan.event.marginPct, 'Moneda', currency]);
  rows.push([]);
  rows.push(['Categoría', 'Producto', 'Cantidad necesaria', 'Envase', 'Cantidad a comprar', 'Precio por envase', 'Subtotal', 'Comprado']);
  for (const item of plan.items) {
    const l = budget.lines[item.id];
    rows.push([
      catName[item.category] || item.category,
      item.name,
      formatQty(item.required, item.unit),
      item.packageLabel,
      l.packages,
      l.price === null ? '' : num(l.price),
      l.price === null ? '' : num(l.cost),
      bought[item.id] ? 'Sí' : 'No'
    ]);
  }
  rows.push([]);
  for (const c of budget.categories) rows.push(['Subtotal', c.name, '', '', '', '', num(c.cost)]);
  rows.push(['TOTAL', '', '', '', '', '', num(budget.total)]);
  rows.push(['Costo por invitado', '', '', '', '', '', num(budget.perGuest)]);
  rows.push(['Costo por cóctel', '', '', '', '', '', num(budget.perDrink)]);
  rows.push([]);
  rows.push(['Las cantidades son estimaciones. Ajústalas según tu público. Bebe con moderación.']);
  return '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n');
}

/** Texto simple para compartir por WhatsApp, correo, etc. */
function buildShareText(plan, { overrides = {}, catalog, eventName = '' } = {}) {
  const lines = [`🍹 Cocktail Planner Pro${eventName ? ` — ${eventName}` : ''}`,
    `${plan.event.guests} invitados · ${plan.event.hours} h · ${plan.totals.drinks} cócteles estimados`, ''];
  for (const c of catalog.categories.slice().sort((a, b) => a.order - b.order)) {
    const items = plan.items.filter((i) => i.category === c.id);
    if (!items.length) continue;
    lines.push(`*${c.name}*`);
    for (const i of items) lines.push(`• ${i.name}: ${effectivePackages(i, overrides)} × ${i.packageLabel}`);
    lines.push('');
  }
  lines.push('Cantidades estimadas. Bebe con moderación.');
  return lines.join('\n');
}

return { effectivePackages, computeBudget, buildCSV, buildShareText };
})();

/* ===== js/illustrations.js ===== */
const M_illustrations = (function () {
/**
 * Ilustraciones vectoriales de cócteles (SVG generado). Sin imágenes externas:
 * carga instantánea, nítidas en cualquier pantalla y coherentes con la identidad.
 * Si una receta tiene `photo`, la interfaz muestra la fotografía en su lugar.
 */

const GLASSES = {
  highball: {
    path: 'M64 58 L136 58 L132 212 Q131.5 220 124 220 L76 220 Q68.5 220 68 212 Z',
    rim: [64, 136, 58], liquidTop: 78, hl: 'M74 70 L77 206'
  },
  rocks: {
    path: 'M50 110 L150 110 L145 210 Q144.5 220 135 220 L65 220 Q55.5 220 55 210 Z',
    rim: [50, 150, 110], liquidTop: 126, hl: 'M60 122 L64 206'
  },
  coupe: {
    path: 'M40 96 L160 96 Q158 150 100 154 Q42 150 40 96 Z',
    rim: [40, 160, 96], liquidTop: 104, stem: [154, 212], hl: 'M52 104 Q56 132 76 142'
  },
  margarita: {
    path: 'M28 86 L172 86 Q166 114 126 121 Q108 125 106 146 L94 146 Q92 125 74 121 Q34 114 28 86 Z',
    rim: [28, 172, 86], liquidTop: 92, stem: [146, 212], hl: 'M40 94 Q52 110 72 114'
  },
  hurricane: {
    path: 'M70 52 L130 52 Q138 92 122 120 Q110 142 126 172 Q136 198 114 204 L86 204 Q64 198 74 172 Q90 142 78 120 Q62 92 70 52 Z',
    rim: [70, 130, 52], liquidTop: 66, stem: [204, 212], hl: 'M78 64 Q74 96 86 120'
  },
  balon: {
    path: 'M56 70 L144 70 Q172 122 146 160 Q128 182 100 182 Q72 182 54 160 Q28 122 56 70 Z',
    rim: [56, 144, 70], liquidTop: 104, stem: [182, 212], hl: 'M60 96 Q50 130 66 156'
  },
  vino: {
    path: 'M62 60 L138 60 Q150 122 128 150 Q116 164 100 164 Q84 164 72 150 Q50 122 62 60 Z',
    rim: [62, 138, 60], liquidTop: 92, stem: [164, 212], hl: 'M68 86 Q62 120 76 144'
  },
  mule: {
    path: 'M58 92 L142 92 L138 212 Q137.5 220 130 220 L70 220 Q62.5 220 62 212 Z',
    rim: [58, 142, 92], liquidTop: 96, opaque: true, hl: 'M70 104 L73 208'
  }
};

let uid = 0;

function iceCubes(g, top, clip) {
  const [x1, x2] = [g.rim[0] + 14, g.rim[1] - 14];
  const w = x2 - x1;
  const cubes = [
    [x1 + w * 0.08, top + 8, -12], [x1 + w * 0.44, top + 3, 9], [x1 + w * 0.22, top + 30, 18], [x1 + w * 0.6, top + 34, -8]
  ];
  return `<g clip-path="url(#${clip})" opacity=".55">${cubes.map(([x, y, r]) =>
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="24" height="22" rx="5" transform="rotate(${r} ${(x + 12).toFixed(1)} ${(y + 11).toFixed(1)})" fill="#fff" stroke="#fff" stroke-opacity=".9"/>`).join('')}</g>`;
}

function bubbles(g, top, clip) {
  const pts = [[0.2, 0.7], [0.32, 0.45], [0.5, 0.82], [0.66, 0.55], [0.78, 0.76], [0.42, 0.3], [0.58, 0.95]];
  const [x1, x2] = [g.rim[0] + 12, g.rim[1] - 12];
  const bottom = 205;
  return `<g clip-path="url(#${clip})" fill="#fff" opacity=".7">${pts.map(([px, py], i) =>
    `<circle cx="${(x1 + (x2 - x1) * px).toFixed(1)}" cy="${(top + (bottom - top) * py).toFixed(1)}" r="${(i % 3) + 1.6}"/>`).join('')}</g>`;
}

const G = {
  lime: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="19" fill="#7DB43C"/><circle r="16" fill="#E4F2B5"/><circle r="13.5" fill="#B9DB62"/>${[0, 60, 120, 180, 240, 300].map((a) => `<line x1="0" y1="0" x2="${(13 * Math.cos(a * Math.PI / 180)).toFixed(1)}" y2="${(13 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="#E4F2B5" stroke-width="1.6"/>`).join('')}<circle r="2.2" fill="#E4F2B5"/></g>`,
  orange: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="20" fill="#E9861F"/><circle r="17" fill="#FFE2B0"/><circle r="14.5" fill="#F8A93B"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="0" y1="0" x2="${(14 * Math.cos(a * Math.PI / 180)).toFixed(1)}" y2="${(14 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="#FFE2B0" stroke-width="1.4"/>`).join('')}<circle r="2.4" fill="#FFE2B0"/></g>`,
  mint: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 18 Q2 0 -2 -16" stroke="#2F7A45" stroke-width="2" fill="none"/>${[[-9, -14, -35], [8, -10, 30], [-10, 0, -50], [9, 4, 45], [-1, -22, 0]].map(([dx, dy, r]) => `<ellipse cx="${dx}" cy="${dy}" rx="6.5" ry="11" transform="rotate(${r} ${dx} ${dy})" fill="#3E9A55"/><path d="M${dx} ${dy - 8} L${dx} ${dy + 8}" transform="rotate(${r} ${dx} ${dy})" stroke="#7FCB8C" stroke-width="1"/>`).join('')}</g>`,
  cherry: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 Q4 -18 16 -26" stroke="#5B7F2B" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle r="8.5" fill="#C8213A"/><circle cx="-2.8" cy="-2.8" r="2.4" fill="#fff" opacity=".55"/></g>`,
  pineapple: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-6 -28 Q-14 -44 -4 -50 Q-2 -38 0 -30 Q4 -46 14 -48 Q10 -34 4 -28 Z" fill="#3E9A55"/><path d="M-20 -26 L20 -26 L0 16 Z" fill="#F6C453" stroke="#E2A72E" stroke-width="2" stroke-linejoin="round"/><path d="M-12 -18 L12 -18 M-7 -8 L7 -8" stroke="#E2A72E" stroke-width="1.6"/><path d="M-22 -28 L22 -28" stroke="#C9922A" stroke-width="4" stroke-linecap="round"/></g>`,
  strawberry: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 18 Q-18 4 -15 -8 Q-12 -16 0 -13 Q12 -16 15 -8 Q18 4 0 18 Z" fill="#E8435A"/><path d="M-10 -12 L-4 -19 L0 -13 L4 -19 L10 -12 Q0 -8 -10 -12 Z" fill="#3E9A55"/>${[[-6, -4], [4, -5], [-2, 4], [7, 3], [-8, 5], [1, 11]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx=".9" ry="1.5" fill="#FFE07A"/>`).join('')}</g>`,
  watermelon: (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><path d="M-24 -18 Q0 -26 24 -18 L0 22 Z" fill="#F07868"/><path d="M-24 -18 Q0 -26 24 -18" stroke="#3E9A55" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-24 -18 Q0 -26 24 -18" stroke="#DDF0DF" stroke-width="2" fill="none" transform="translate(0 4)"/>${[[-8, -8], [6, -9], [-1, 2]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="1.6" ry="2.6" fill="#2C2C2C"/>`).join('')}</g>`,
  umbrella: (x, y) => `<g transform="translate(${x} ${y}) rotate(18)"><path d="M0 -20 L0 34" stroke="#C9922A" stroke-width="2.2" stroke-linecap="round"/><path d="M-26 -18 Q0 -48 26 -18 Q19 -23 13 -18 Q6 -23 0 -18 Q-6 -23 -13 -18 Q-19 -23 -26 -18 Z" fill="#F07868"/><path d="M0 -40 L-13 -18 M0 -40 L13 -18" stroke="#FFF9EF" stroke-width="1.6" opacity=".8"/></g>`,
  rosemary: (x, y) => `<g transform="translate(${x} ${y}) rotate(-14)"><path d="M0 26 L0 -40" stroke="#5C6B3C" stroke-width="2" stroke-linecap="round"/>${Array.from({ length: 8 }, (_, i) => { const yy = 18 - i * 7; return `<path d="M0 ${yy} q-9 -3 -11 -9 M0 ${yy - 3} q9 -3 11 -9" stroke="#4F7F52" stroke-width="2.6" stroke-linecap="round" fill="none"/>`; }).join('')}</g>`,
  twist: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 -20 Q8 -22 6 -10 Q4 0 -10 0 Q-20 2 -14 12 Q-8 22 12 18" stroke="#F6A33B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-14 -20 Q8 -22 6 -10 Q4 0 -10 0 Q-20 2 -14 12 Q-8 22 12 18" stroke="#FFD08A" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
};

function straw(g) {
  const [x1, x2, y] = g.rim;
  const x = x1 + (x2 - x1) * 0.62;
  return `<g transform="rotate(14 ${x} ${y})"><rect x="${x - 3.5}" y="${y - 46}" width="7" height="120" rx="3.5" fill="#fff"/><g clip-path="none">${Array.from({ length: 8 }, (_, i) => `<rect x="${x - 3.5}" y="${y - 46 + i * 15}" width="7" height="7" fill="#F07868"/>`).join('')}</g></g>`;
}

/**
 * @param {object} recipe receta del catálogo
 * @param {object} [opts] { bg: true }
 * @returns {string} SVG
 */
function cocktailSVG(recipe, opts = {}) {
  const g = GLASSES[recipe.glass] || GLASSES.highball;
  const v = recipe.visual || {};
  const id = `c${++uid}`;
  const clip = `${id}clip`;
  const top = v.frozen ? g.rim[2] + 2 : g.liquidTop;
  const [x1, x2, ry] = g.rim;
  const parts = [];

  parts.push(`<defs>
    <linearGradient id="${id}liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v.top}"/><stop offset="1" stop-color="${v.bottom}"/></linearGradient>
    <linearGradient id="${id}cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B8693A"/><stop offset=".35" stop-color="#F2A970"/><stop offset=".6" stop-color="#C97945"/><stop offset="1" stop-color="#8E4A26"/></linearGradient>
    <radialGradient id="${id}bg" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${v.bottom}" stop-opacity=".30"/><stop offset="1" stop-color="${v.bottom}" stop-opacity="0"/></radialGradient>
    <clipPath id="${clip}"><path d="${g.path}"/></clipPath>
  </defs>`);

  if (opts.bg !== false) parts.push(`<ellipse cx="100" cy="140" rx="96" ry="96" fill="url(#${id}bg)"/>`);
  // sombra
  parts.push(`<ellipse cx="100" cy="224" rx="${g.stem ? 38 : (x2 - x1) / 2 + 4}" ry="6" fill="#174E3A" opacity=".10"/>`);

  if (v.straw && !g.opaque) parts.push(straw(g));

  // pie y tallo
  if (g.stem) {
    parts.push(`<path d="M97 ${g.stem[0]} L97 ${g.stem[1]} M103 ${g.stem[0]} L103 ${g.stem[1]}" stroke="#CFE3D8" stroke-width="2"/><rect x="97" y="${g.stem[0]}" width="6" height="${g.stem[1] - g.stem[0]}" fill="#EAF4EE" opacity=".9"/><ellipse cx="100" cy="${g.stem[1] + 3}" rx="34" ry="6" fill="#EAF4EE" stroke="#CFE3D8" stroke-width="1.5"/>`);
  }

  if (g.opaque) {
    // taza de cobre: cuerpo opaco y bebida visible solo en la boca
    parts.push(`<path d="M140 116 Q168 116 168 146 Q168 176 138 178" stroke="url(#${id}cu)" stroke-width="9" fill="none" stroke-linecap="round"/>`);
    parts.push(`<path d="${g.path}" fill="url(#${id}cu)"/>`);
    parts.push(`<ellipse cx="100" cy="${ry}" rx="${(x2 - x1) / 2}" ry="7" fill="${v.bottom}"/><ellipse cx="100" cy="${ry}" rx="${(x2 - x1) / 2}" ry="7" fill="none" stroke="#8E4A26" stroke-width="2"/>`);
    parts.push(`<g opacity=".85"><rect x="80" y="${ry - 12}" width="18" height="16" rx="4" fill="#fff" transform="rotate(-10 89 ${ry - 4})"/><rect x="104" y="${ry - 10}" width="16" height="14" rx="4" fill="#fff" transform="rotate(12 112 ${ry - 3})"/></g>`);
    parts.push(`<path d="${g.hl}" stroke="#FFD9B8" stroke-width="5" stroke-linecap="round" opacity=".55"/>`);
  } else {
    // cristal
    parts.push(`<path d="${g.path}" fill="#FFFFFF" fill-opacity=".55"/>`);
    // líquido
    if (v.frozen) {
      const w = x2 - x1;
      parts.push(`<g clip-path="url(#${clip})"><path d="M${x1 - 4} ${top + 10} Q${x1 + w * 0.2} ${top - 10} ${x1 + w * 0.4} ${top + 2} Q${x1 + w * 0.6} ${top - 12} ${x1 + w * 0.8} ${top + 1} Q${x2} ${top - 6} ${x2 + 4} ${top + 10} L${x2 + 4} 230 L${x1 - 4} 230 Z" fill="url(#${id}liq)"/></g>`);
      parts.push(`<path d="M${x1 + 6} ${top - 2} Q${x1 + w * 0.3} ${top - 22} ${x1 + w * 0.5} ${top - 8} Q${x1 + w * 0.7} ${top - 24} ${x2 - 6} ${top - 2} Z" fill="${v.top}"/>`);
    } else {
      parts.push(`<g clip-path="url(#${clip})"><rect x="0" y="${top}" width="200" height="${230 - top}" fill="url(#${id}liq)"/><ellipse cx="100" cy="${top}" rx="${(x2 - x1) / 2 + 2}" ry="3.5" fill="#fff" opacity=".35"/></g>`);
      parts.push(iceCubes(g, top, clip));
    }
    if (v.bubbles) parts.push(bubbles(g, top + 10, clip));
    parts.push(`<path d="${g.path}" fill="none" stroke="#174E3A" stroke-opacity=".16" stroke-width="2.2" stroke-linejoin="round"/>`);
    parts.push(`<path d="${g.hl}" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".8" fill="none"/>`);
    parts.push(`<line x1="${x1}" y1="${ry}" x2="${x2}" y2="${ry}" stroke="#174E3A" stroke-opacity=".18" stroke-width="2.2" stroke-linecap="round"/>`);
  }

  if (v.rim === 'salt') {
    parts.push(`<g fill="#fff" stroke="#E7E1D3" stroke-width=".6">${Array.from({ length: 14 }, (_, i) => `<circle cx="${(x1 + 4 + ((x2 - x1 - 8) * i) / 13).toFixed(1)}" cy="${ry + 2.5 + (i % 2) * 1.6}" r="2"/>`).join('')}</g>`);
  }

  // decoraciones: la primera en el borde derecho, la segunda a la izquierda
  const garn = v.garnish || [];
  const spots = [[x2 - 6, ry - 2], [x1 + 14, ry - 8], [x2 - 26, ry - 14]];
  garn.forEach((name, i) => {
    const fn = G[name];
    if (!fn) return;
    const [gx, gy] = spots[i] || spots[0];
    if (name === 'mint') parts.push(fn(gx + (i === 0 ? -10 : 0), gy - 10));
    else if (name === 'cherry') parts.push(fn(i === 0 ? 100 : gx + 6, gy - 6));
    else if (name === 'pineapple' || name === 'watermelon') parts.push(fn(gx, gy + 8));
    else if (name === 'umbrella') parts.push(fn(gx - 4, gy - 12));
    else if (name === 'rosemary') parts.push(fn(gx + 4, gy - 16));
    else parts.push(fn(gx, gy));
  });

  return `<svg viewBox="-10 -34 220 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${recipe.name}">${parts.join('')}</svg>`;
}

/** Marca del producto: copa coupé con hoja tropical. */
function logoSVG(size = 36) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="48" height="48" rx="14" fill="#174E3A"/>
    <path d="M30 9 Q40 8 41 18 Q33 19 30 9 Z" fill="#7FCB8C"/>
    <path d="M30.5 9.5 L38 16.5" stroke="#174E3A" stroke-width="1.2"/>
    <path d="M10 17 L38 17 Q37 30 24 31 Q11 30 10 17 Z" fill="#F6C453"/>
    <path d="M12.5 20 L35.5 20 Q34 28.5 24 29 Q14 28.5 12.5 20 Z" fill="#F07868"/>
    <path d="M24 31 L24 38 M17 39 L31 39" stroke="#FFF9EF" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="33" cy="16" r="3" fill="#F6A33B"/>
  </svg>`;
}

return { cocktailSVG, logoSVG };
})();

/* ===== js/pdf.js ===== */
const M_pdf = (function () {
/**
 * Generador de PDF propio (sin dependencias). Usa las fuentes estándar Helvetica y
 * Helvetica-Bold con codificación WinAnsi (soporta á, é, í, ó, ú, ñ, ü, ¿, ¡, €).
 * Coordenadas en puntos, origen arriba a la izquierda (se convierten al sistema PDF).
 */
const { formatQty, formatMoney, formatNumber } = M_format;
const { effectivePackages } = M_budget;

// Anchos de Helvetica (1/1000 em) para ASCII 32..126
const W_REG = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const W_BOLD = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];

const WINANSI_EXTRA = { '€': 0x80, '‚': 0x82, '„': 0x84, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97, '™': 0x99 };

/** Convierte texto a bytes WinAnsi (como string de 1 byte por carácter). */
function toWinAnsi(str) {
  let out = '';
  for (const ch of String(str ?? '')) {
    const c = ch.codePointAt(0);
    if (c === 0x00A0 || c === 0x202F || c === 0x2009) out += ' ';
    else if (c >= 32 && c < 127) out += ch;
    else if (c >= 160 && c <= 255) out += ch;
    else if (WINANSI_EXTRA[ch]) out += String.fromCharCode(WINANSI_EXTRA[ch]);
    else if (c === 0x2248) out += '~'; // ≈
    else if (c > 0xFFFF || (c >= 0x2600 && c <= 0x27BF)) continue; // emojis y símbolos
    else out += '?';
  }
  return out;
}

function charWidth(ch, bold) {
  const t = bold ? W_BOLD : W_REG;
  const c = ch.charCodeAt(0);
  if (c >= 32 && c <= 126) return t[c - 32];
  const base = ch.normalize('NFD')[0];
  const b = base.charCodeAt(0);
  if (b >= 32 && b <= 126) return t[b - 32];
  return 556;
}

function textWidth(str, size, bold = false) {
  let w = 0;
  for (const ch of toWinAnsi(str)) w += charWidth(ch, bold);
  return (w * size) / 1000;
}

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
const hex = (h) => {
  const n = h.replace('#', '');
  return [0, 2, 4].map((i) => (parseInt(n.slice(i, i + 2), 16) / 255).toFixed(3)).join(' ');
};
const f = (n) => (Math.round(n * 100) / 100).toString();

class PDFDoc {
  constructor() {
    this.W = 595.28; this.H = 841.89;
    this.pages = [];
    this.addPage();
  }
  addPage() { this.cur = []; this.pages.push(this.cur); return this; }
  _y(y) { return this.H - y; }

  rect(x, y, w, h, { fill, stroke, lw = 1, r = 0 } = {}) {
    const ops = [];
    if (fill) ops.push(`${hex(fill)} rg`);
    if (stroke) ops.push(`${hex(stroke)} RG ${f(lw)} w`);
    if (r > 0) {
      const k = 0.5523 * r;
      const X = x, Y = this._y(y + h), R = x + w, T = this._y(y);
      ops.push(`${f(X + r)} ${f(Y)} m ${f(R - r)} ${f(Y)} l ${f(R - r + k)} ${f(Y)} ${f(R)} ${f(Y + r - k)} ${f(R)} ${f(Y + r)} c`
        + ` ${f(R)} ${f(T - r)} l ${f(R)} ${f(T - r + k)} ${f(R - r + k)} ${f(T)} ${f(R - r)} ${f(T)} c`
        + ` ${f(X + r)} ${f(T)} l ${f(X + r - k)} ${f(T)} ${f(X)} ${f(T - r + k)} ${f(X)} ${f(T - r)} c`
        + ` ${f(X)} ${f(Y + r)} l ${f(X)} ${f(Y + r - k)} ${f(X + r - k)} ${f(Y)} ${f(X + r)} ${f(Y)} c h`);
    } else {
      ops.push(`${f(x)} ${f(this._y(y + h))} ${f(w)} ${f(h)} re`);
    }
    ops.push(fill && stroke ? 'B' : fill ? 'f' : 'S');
    this.cur.push(ops.join(' '));
    return this;
  }

  line(x1, y1, x2, y2, { color = '#E9E1CF', lw = 0.8 } = {}) {
    this.cur.push(`${hex(color)} RG ${f(lw)} w ${f(x1)} ${f(this._y(y1))} m ${f(x2)} ${f(this._y(y2))} l S`);
    return this;
  }

  circle(cx, cy, r, { fill = '#000000' } = {}) {
    const k = 0.5523 * r, X = cx, Y = this._y(cy);
    this.cur.push(`${hex(fill)} rg ${f(X + r)} ${f(Y)} m ${f(X + r)} ${f(Y + k)} ${f(X + k)} ${f(Y + r)} ${f(X)} ${f(Y + r)} c ${f(X - k)} ${f(Y + r)} ${f(X - r)} ${f(Y + k)} ${f(X - r)} ${f(Y)} c ${f(X - r)} ${f(Y - k)} ${f(X - k)} ${f(Y - r)} ${f(X)} ${f(Y - r)} c ${f(X + k)} ${f(Y - r)} ${f(X + r)} ${f(Y - k)} ${f(X + r)} ${f(Y)} c f`);
    return this;
  }

  /** Trazo con comandos M, L, Q, Z en un sistema local escalado. */
  path(cmds, { x = 0, y = 0, s = 1, fill, stroke, lw = 1 } = {}) {
    const P = (px, py) => [x + px * s, this._y(y + py * s)];
    let cx = 0, cy = 0;
    const out = [];
    for (const c of cmds) {
      if (c[0] === 'M') { [cx, cy] = [c[1], c[2]]; out.push(`${P(cx, cy).map(f).join(' ')} m`); }
      else if (c[0] === 'L') { [cx, cy] = [c[1], c[2]]; out.push(`${P(cx, cy).map(f).join(' ')} l`); }
      else if (c[0] === 'Q') {
        const [qx, qy, ex, ey] = c.slice(1);
        const c1 = [cx + (2 / 3) * (qx - cx), cy + (2 / 3) * (qy - cy)];
        const c2 = [ex + (2 / 3) * (qx - ex), ey + (2 / 3) * (qy - ey)];
        out.push(`${[...P(...c1), ...P(...c2), ...P(ex, ey)].map(f).join(' ')} c`);
        [cx, cy] = [ex, ey];
      } else if (c[0] === 'Z') out.push('h');
    }
    const pre = [];
    if (fill) pre.push(`${hex(fill)} rg`);
    if (stroke) pre.push(`${hex(stroke)} RG ${f(lw)} w 1 J`);
    this.cur.push(`${pre.join(' ')} ${out.join(' ')} ${fill && stroke ? 'B' : fill ? 'f' : 'S'}`);
    return this;
  }

  text(str, x, y, { size = 10, bold = false, color = '#17302A', align = 'left', maxWidth } = {}) {
    let s = toWinAnsi(str);
    if (maxWidth && textWidth(s, size, bold) > maxWidth) {
      while (s.length > 1 && textWidth(s + '...', size, bold) > maxWidth) s = s.slice(0, -1);
      s = s.trimEnd() + '...';
    }
    const w = textWidth(s, size, bold);
    const tx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    this.cur.push(`BT /${bold ? 'F2' : 'F1'} ${f(size)} Tf ${hex(color)} rg ${f(tx)} ${f(this._y(y))} Td (${esc(s)}) Tj ET`);
    return this;
  }

  /** Divide un texto en líneas que caben en maxWidth. */
  wrap(str, size, maxWidth, bold = false) {
    const words = String(str).split(/\s+/);
    const lines = [];
    let line = '';
    for (const w of words) {
      const t = line ? `${line} ${w}` : w;
      if (textWidth(t, size, bold) > maxWidth && line) { lines.push(line); line = w; } else line = t;
    }
    if (line) lines.push(line);
    return lines;
  }

  output() {
    const objs = [];
    const add = (body) => { objs.push(body); return objs.length; };
    const catalogId = add(null);
    const pagesId = add(null);
    const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const pageIds = [];
    for (const ops of this.pages) {
      const content = ops.join('\n');
      const cId = add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
      pageIds.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${this.W} ${this.H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${cId} 0 R >>`));
    }
    objs[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objs[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((i) => `${i} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

    let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
    const offsets = [];
    objs.forEach((body, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${body}\nendobj\n`; });
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R /Info << /Title (Cocktail Planner Pro) /Producer (Cocktail Planner Pro) >> >>\nstartxref\n${xref}\n%%EOF`;
    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xFF;
    return bytes;
  }
}

const C = { green: '#174E3A', green9: '#0F3829', green1: '#DDF0DF', green05: '#EEF7EF', yellow: '#F6C453', coral: '#F07868', orange: '#F6A33B', cream: '#FFF9EF', cream2: '#F6EEDD', ink: '#17302A', ink2: '#4D6159', ink3: '#7C8D86', line: '#E9E1CF', white: '#FFFFFF' };
const CAT_COLORS = { alcohol: C.green, frutas: '#5E9E3E', mezcladores: '#2C8C9A', complementos: C.orange, hielo: '#7FB2D6', decoracion: C.coral, utensilios: '#8C7A5B' };

function drawLogo(doc, x, y, s) {
  doc.rect(x, y, 48 * s, 48 * s, { fill: C.green9, r: 14 * s });
  doc.path([['M', 30, 9], ['Q', 40, 8, 41, 18], ['Q', 33, 19, 30, 9], ['Z']], { x, y, s, fill: '#7FCB8C' });
  doc.path([['M', 10, 17], ['L', 38, 17], ['Q', 37, 30, 24, 31], ['Q', 11, 30, 10, 17], ['Z']], { x, y, s, fill: C.yellow });
  doc.path([['M', 12.5, 20], ['L', 35.5, 20], ['Q', 34, 28.5, 24, 29], ['Q', 14, 28.5, 12.5, 20], ['Z']], { x, y, s, fill: C.coral });
  doc.path([['M', 24, 31], ['L', 24, 38]], { x, y, s, stroke: C.cream, lw: 2.4 * s });
  doc.path([['M', 17, 39], ['L', 31, 39]], { x, y, s, stroke: C.cream, lw: 2.4 * s });
  doc.circle(x + 33 * s, y + 16 * s, 3 * s, { fill: C.orange });
}

/**
 * Construye el PDF profesional del plan.
 * @returns {Uint8Array}
 */
function buildPlanPDF({ plan, budget, catalog, recipesById, eventName, eventTypeName, profileName, currency, overrides, bought }) {
  const doc = new PDFDoc();
  const M = 40, W = doc.W, RIGHT = W - M, BOTTOM = doc.H - 56;
  let y = 0;

  const smallHeader = () => {
    doc.rect(0, 0, W, 34, { fill: C.green });
    drawLogo(doc, M, 7, 0.42);
    doc.text('Cocktail Planner Pro', M + 28, 22, { size: 10, bold: true, color: C.white });
    doc.text(eventName || 'Plan del bar', RIGHT, 22, { size: 9, color: C.green1, align: 'right', maxWidth: 300 });
    y = 56;
  };
  const ensure = (h) => { if (y + h > BOTTOM) { doc.addPage(); smallHeader(); return true; } return false; };
  const section = (title) => {
    ensure(40);
    y += 10;
    doc.text(title, M, y + 12, { size: 13.5, bold: true, color: C.green9 });
    doc.rect(M, y + 18, 26, 3, { fill: C.yellow, r: 1.5 });
    y += 30;
  };

  // ---- Cabecera
  doc.rect(0, 0, W, 112, { fill: C.green });
  doc.circle(W - 40, 10, 70, { fill: '#22644B' });
  doc.circle(W - 70, 96, 22, { fill: C.yellow });
  drawLogo(doc, M, 30, 1);
  doc.text('COCKTAIL PLANNER PRO', M + 62, 52, { size: 19, bold: true, color: C.white });
  doc.text('Plan del bar y lista de compras', M + 62, 70, { size: 10.5, color: C.green1 });
  const today = new Intl.DateTimeFormat('es', { dateStyle: 'long' }).format(new Date());
  doc.text(`Generado el ${today}`, M + 62, 86, { size: 8.5, color: C.green1 });
  y = 132;

  // ---- Datos del evento
  doc.text(eventName || 'Mi evento', M, y + 8, { size: 16, bold: true, color: C.green9, maxWidth: W - 2 * M });
  y += 22;
  const fields = [
    ['Tipo de celebración', eventTypeName], ['Invitados', formatNumber(plan.event.guests, 0)],
    ['Duración', `${formatNumber(plan.event.hours, 1)} horas`], ['Perfil de consumo', profileName],
    ['Beben alcohol', `${plan.event.alcoholPct}%`], ['Margen de seguridad', `${plan.event.marginPct}%`],
    ['Cócteles por persona', formatNumber(plan.estimate.perPerson, 2)], ['Moneda', currency]
  ];
  const cw = (W - 2 * M - 3 * 8) / 4;
  fields.forEach(([k, v], i) => {
    const cx = M + (i % 4) * (cw + 8), cy = y + Math.floor(i / 4) * 50;
    doc.rect(cx, cy, cw, 42, { fill: C.white, stroke: C.line, lw: 0.8, r: 8 });
    doc.text(k.toUpperCase(), cx + 10, cy + 15, { size: 6.8, bold: true, color: C.ink3, maxWidth: cw - 16 });
    doc.text(v, cx + 10, cy + 32, { size: 11, bold: true, color: C.ink, maxWidth: cw - 16 });
  });
  y += 104;

  // ---- KPIs
  const t = plan.totals;
  const kpis = [
    ['Cócteles en total', formatNumber(t.drinks, 0)], ['Con alcohol', formatNumber(t.alcohol, 0)],
    ['Sin alcohol', formatNumber(t.nonAlcohol, 0)], ['Hielo', `${formatNumber(t.iceKg, 1)} kg`],
    ['Botellas de bebida', formatNumber(t.alcoholBottles, 0)]
  ];
  const kw = (W - 2 * M - 4 * 8) / 5;
  kpis.forEach(([k, v], i) => {
    const kx = M + i * (kw + 8);
    doc.rect(kx, y, kw, 54, { fill: i === 0 ? C.green : C.cream2, r: 10 });
    doc.text(v, kx + 12, y + 28, { size: 17, bold: true, color: i === 0 ? C.white : C.green9, maxWidth: kw - 18 });
    doc.text(k, kx + 12, y + 44, { size: 7.8, bold: true, color: i === 0 ? C.green1 : C.ink2, maxWidth: kw - 18 });
  });
  y += 66;

  // ---- Recetas
  section('Cócteles seleccionados');
  const rh = (cols) => {
    doc.line(M, y + 14, RIGHT, y + 14, { color: C.green, lw: 1.2 });
    cols.forEach(([txt, x, align]) => doc.text(txt, x, y + 9, { size: 7.5, bold: true, color: C.ink3, align }));
    y += 20;
  };
  const recipeCols = [['CÓCTEL', M], ['TIPO', M + 200], ['VASO', M + 280], ['PROPORCIÓN', RIGHT - 70, 'right'], ['TRAGOS', RIGHT, 'right']];
  rh(recipeCols);
  for (const r of plan.perRecipe) {
    if (ensure(20)) rh(recipeCols);
    const rec = recipesById[r.id];
    doc.circle(M + 4, y + 7, 3.2, { fill: rec?.visual?.bottom || C.coral });
    doc.text(r.name, M + 14, y + 10, { size: 9.5, bold: true, maxWidth: 180 });
    doc.text(r.type === 'alcohol' ? 'Con alcohol' : 'Sin alcohol', M + 200, y + 10, { size: 9, color: C.ink2 });
    doc.text(catalog.glasses[r.glass]?.name || r.glass, M + 280, y + 10, { size: 9, color: C.ink2, maxWidth: 140 });
    doc.text(`${formatNumber(r.share * 100, 0)}%`, RIGHT - 70, y + 10, { size: 9, color: C.ink2, align: 'right' });
    doc.text(formatNumber(r.portions, 0), RIGHT, y + 10, { size: 10, bold: true, align: 'right' });
    doc.line(M, y + 16, RIGHT, y + 16);
    y += 19;
  }

  // ---- Lista de compras
  section('Lista de compras');
  const X = { box: M, name: M + 16, need: M + 190, pres: M + 268, buy: M + 412, price: M + 468, sub: RIGHT };
  const listCols = [['', X.box], ['PRODUCTO', X.name], ['NECESARIO', X.need], ['ENVASE', X.pres], ['COMPRAR', X.buy, 'right'], ['PRECIO', X.price, 'right'], ['SUBTOTAL', X.sub, 'right']];
  rh(listCols);
  const cats = catalog.categories.slice().sort((a, b) => a.order - b.order);
  for (const c of cats) {
    const items = plan.items.filter((i) => i.category === c.id);
    if (!items.length) continue;
    if (ensure(44)) rh(listCols);
    const cb = budget.categories.find((x) => x.id === c.id);
    doc.rect(M, y, RIGHT - M, 20, { fill: C.green05, r: 6 });
    doc.rect(M, y, 4, 20, { fill: CAT_COLORS[c.id] || C.green });
    doc.text(c.name, M + 12, y + 13.5, { size: 9.5, bold: true, color: C.green9 });
    doc.text(cb && cb.priced ? formatMoney(cb.cost, currency) : '—', RIGHT - 6, y + 13.5, { size: 9.5, bold: true, color: C.green9, align: 'right' });
    y += 24;
    for (const it of items) {
      if (ensure(22)) rh(listCols);
      const line = budget.lines[it.id];
      const isBought = !!bought[it.id];
      doc.rect(X.box, y + 2, 9, 9, { stroke: C.green, lw: 1, r: 2, fill: isBought ? C.green : undefined });
      doc.text(it.name, X.name, y + 10, { size: 9, bold: true, maxWidth: X.need - X.name - 8, color: isBought ? C.ink3 : C.ink });
      doc.text(formatQty(it.required, it.unit), X.need, y + 10, { size: 8.5, color: C.ink2, maxWidth: X.pres - X.need - 6 });
      doc.text(it.packageLabel, X.pres, y + 10, { size: 8.5, color: C.ink2, maxWidth: X.buy - X.pres - 34 });
      doc.text(formatNumber(effectivePackages(it, overrides), 0), X.buy, y + 10, { size: 10, bold: true, align: 'right' });
      doc.text(line.price === null ? '—' : formatMoney(line.price, currency), X.price, y + 10, { size: 8.5, color: C.ink2, align: 'right' });
      doc.text(line.price === null ? '—' : formatMoney(line.cost, currency), X.sub, y + 10, { size: 9, bold: true, align: 'right' });
      doc.line(X.name, y + 16, RIGHT, y + 16);
      y += 19;
    }
    y += 4;
  }

  // ---- Presupuesto
  ensure(120);
  y += 8;
  doc.rect(M, y, RIGHT - M, 96, { fill: C.green, r: 14 });
  doc.rect(M + 284, y + 16, 0.8, 64, { fill: '#3C7A60' });
  doc.text('PRESUPUESTO ESTIMADO', M + 18, y + 22, { size: 8, bold: true, color: C.green1 });
  doc.text(formatMoney(budget.total, currency), M + 18, y + 52, { size: 24, bold: true, color: C.white, maxWidth: 260 });
  doc.text(budget.missing ? `${budget.missing} de ${budget.count} productos sin precio` : 'Todos los productos tienen precio', M + 18, y + 74, { size: 8.5, color: C.green1 });
  const bx = M + 300;
  [['Por invitado', formatMoney(budget.perGuest, currency)], ['Por cóctel', formatMoney(budget.perDrink, currency)]].forEach(([k, v], i) => {
    doc.text(k, bx, y + 34 + i * 30, { size: 8.5, color: C.green1 });
    doc.text(v, RIGHT - 18, y + 34 + i * 30, { size: 12, bold: true, color: C.yellow, align: 'right' });
  });
  y += 110;

  // ---- Cristalería y equipo
  section('Cristalería y equipo');
  const glassTxt = plan.glassware.map((g) => `${g.name}: ${formatNumber(g.count, 0)} tragos`).join('   •   ');
  const eqTxt = plan.equipment.map((e) => e.name).join('   •   ');
  for (const [label, txt] of [['Cristalería sugerida', glassTxt], ['Equipo del bar', eqTxt]]) {
    const lines = doc.wrap(txt, 9, RIGHT - M - 130);
    ensure(lines.length * 13 + 10);
    doc.text(label, M, y + 10, { size: 9, bold: true, color: C.green9 });
    lines.forEach((l, i) => doc.text(l, M + 130, y + 10 + i * 13, { size: 9, color: C.ink2 }));
    y += lines.length * 13 + 10;
  }

  // ---- Recomendaciones
  const recs = [
    'Las cantidades son estimaciones para planificar las compras, no una garantía ni una meta de consumo.',
    'Deja agua fresca disponible durante todo el evento y ofrece siempre opciones sin alcohol.',
    'No sirvas alcohol a menores de edad ni a personas en estado de ebriedad.',
    'Organiza el regreso seguro: conductor designado, taxi o transporte por aplicación.'
  ];
  const recLines = recs.flatMap((r) => doc.wrap(r, 8.8, RIGHT - M - 40));
  ensure(recLines.length * 12 + 44);
  y += 12;
  const boxH = recLines.length * 12 + 32;
  doc.rect(M, y, RIGHT - M, boxH, { fill: '#FFF4DE', r: 12 });
  doc.text('Celebra con responsabilidad', M + 16, y + 18, { size: 10, bold: true, color: C.green9 });
  let ry = y + 34;
  for (const r of recs) {
    const ls = doc.wrap(r, 8.8, RIGHT - M - 40);
    doc.circle(M + 20, ry - 3, 1.8, { fill: C.orange });
    ls.forEach((l, i) => doc.text(l, M + 28, ry + i * 12, { size: 8.8, color: C.ink2 }));
    ry += ls.length * 12;
  }
  y += boxH;

  // ---- Pie de página en todas las hojas
  const n = doc.pages.length;
  doc.pages.forEach((p, i) => {
    doc.cur = p;
    doc.line(M, doc.H - 34, RIGHT, doc.H - 34, { color: C.line });
    doc.text('Cocktail Planner Pro · Estimaciones para planificar. Disfruta con responsabilidad.', M, doc.H - 20, { size: 7.5, color: C.ink3 });
    doc.text(`Página ${i + 1} de ${n}`, RIGHT, doc.H - 20, { size: 7.5, bold: true, color: C.ink3, align: 'right' });
  });
  return doc.output();
}

return { toWinAnsi, textWidth, PDFDoc, buildPlanPDF };
})();

/* ===== js/recipes.js ===== */
const M_recipes = (function () {
/** Carga de los catálogos (recetas e ingredientes). */

let cache = null;

const build = (catalog, recipes) => ({ catalog, recipes, recipesById: Object.fromEntries(recipes.map((r) => [r.id, r])) });

async function loadCatalogs() {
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
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function searchIndex(recipe, catalog) {
  return norm([recipe.name, recipe.description, ...recipe.ingredients.map((i) => catalog.items[i.id]?.name || '')].join(' '));
}

return { loadCatalogs, norm, searchIndex };
})();

/* ===== js/app.js ===== */
const M_app = (function () {
/** Cocktail Planner Pro — interfaz. */
const {
  calculatePlan, estimateServings, distribute, mergeParams, validateEvent, validateParams,
  EVENT_TYPES, PROFILES, DEFAULT_PARAMS, PlanError, ceilSafe
} = M_calculator;
const { computeBudget, buildCSV, buildShareText, effectivePackages } = M_budget;
const { formatQty, formatPortion, formatMoney, formatNumber, packagesLabel, CURRENCIES, currencyInfo } = M_format;
const { loadCatalogs, norm, searchIndex } = M_recipes;
const { cocktailSVG, logoSVG } = M_illustrations;
const { buildPlanPDF } = M_pdf;

/* ---------------- Estado ---------------- */
const STORAGE_KEY = 'cocktail-planner-pro-es:v1';
const VIEWS = ['inicio', 'evento', 'cocteles', 'proporciones', 'resultados', 'lista'];

const defaultState = () => ({
  event: { name: '', guests: 50, hours: 4, type: 'cumpleanos', profile: 'moderado', alcoholPct: 80, marginPct: 10 },
  params: structuredClone({ ...DEFAULT_PARAMS, rates: { ...DEFAULT_PARAMS.rates }, eventFactors: { ...DEFAULT_PARAMS.eventFactors } }),
  selection: [], // [{ id, weight }]
  prices: {}, overrides: {}, bought: {},
  currency: 'USD',
  planKey: null,
  started: false
});

let state = defaultState();
let plan = null;
let DATA = null;
let filter = 'todos';
let query = '';

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    const d = defaultState();
    state = { ...d, ...s, event: { ...d.event, ...s.event }, params: mergeParams(s.params) };
  } catch { /* almacenamiento no disponible */ }
}
let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* sin almacenamiento */ }
  }, 150);
}

/* ---------------- Utilidades ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const parseNum = (v) => {
  if (typeof v === 'number') return v;
  let s = String(v ?? '').trim().replace(/\s/g, '');
  if (!s) return NaN;
  if (s.includes(',') && s.includes('.')) s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  else s = s.replace(',', '.');
  return /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN;
};
const recipeById = (id) => DATA.recipesById[id];
const typeName = (id) => EVENT_TYPES.find((t) => t.id === id)?.name || '';
const profileName = (id) => PROFILES.find((p) => p.id === id)?.name || '';
const catName = (id) => DATA.catalog.categories.find((c) => c.id === id)?.name || id;
const isSelected = (id) => state.selection.some((s) => s.id === id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function toast(msg, type = 'info', ms = 3200) {
  const box = $('[data-toasts]');
  const t = document.createElement('div');
  t.className = `toast${type === 'error' ? ' toast--error' : ''}`;
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => { t.classList.add('is-leaving'); setTimeout(() => t.remove(), 260); }, ms);
}

function bump(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

function art(recipe, cls = '') {
  if (recipe.photo) return `<img class="${cls}" src="${esc(recipe.photo)}" alt="${esc(recipe.name)}" loading="lazy" width="800" height="800">`;
  return cocktailSVG(recipe);
}
/** Miniatura: foto si existe, ilustración si no. */
function thumb(recipe) {
  if (recipe.photo) return `<img class="thumb-photo" src="${esc(recipe.photo)}" alt="" loading="lazy" width="800" height="800">`;
  return cocktailSVG(recipe, { bg: false });
}

const ICONS = {
  cumpleanos: '<path d="M5 21h14M6 21v-7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7M6 16c2 1.2 4 1.2 6 0s4-1.2 6 0M12 12V8M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5Z"/>',
  bodas: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="m10 4 2 3 2-3"/>',
  familiar: '<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><circle cx="12" cy="12" r="2"/><path d="M3.5 20a4.5 4.5 0 0 1 9 0M11.5 20a4.5 4.5 0 0 1 9 0"/>',
  corporativo: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  casa: '<path d="M3 11 12 4l9 7M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  otro: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
};
const icon = (name, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
const CAT_ICONS = {
  alcohol: ['#174E3A', '#DDF0DF', '<path d="M10 2h4v4l1.5 3V21h-7V9L10 6Z"/><path d="M8.5 13h7"/>'],
  frutas: ['#5E9E3E', '#E6F3D9', '<circle cx="12" cy="14" r="7"/><path d="M12 7c0-2 1-3.5 3-4"/>'],
  mezcladores: ['#2C8C9A', '#DDF0F2', '<path d="M7 3h10l-1 18H8Z"/><path d="M7.5 9h9"/>'],
  complementos: ['#C9791F', '#FCEBC0', '<path d="M9 3h6v3l2 3v12H7V9l2-3Z"/><path d="M7 14h10"/>'],
  hielo: ['#3E7FAE', '#E2EFF8', '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h2M8 13l3 3"/>'],
  decoracion: ['#C2503F', '#FCDDD8', '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/>'],
  utensilios: ['#7A6A4F', '#F1EBDD', '<path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M16 3c-2 2-2 6 0 8v10"/>']
};
function catIcon(id) {
  const [fg, bg, p] = CAT_ICONS[id] || CAT_ICONS.utensilios;
  return `<span class="cat-head__icon" style="background:${bg};color:${fg}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></span>`;
}

/* ---------------- Router ---------------- */
let currentView = 'inicio';

function canEnter(view) {
  const idx = VIEWS.indexOf(view);
  if (idx <= 1) return true;
  if (Object.keys(validateEvent(state.event)).length) return 'evento';
  if (view === 'cocteles') return true;
  if (!state.selection.length) return 'cocteles';
  return true;
}

function ensurePlan() {
  const key = planKey();
  if (plan && state.planKey === key) return true;
  try {
    const hadOverrides = Object.keys(state.overrides).length > 0;
    plan = runCalculation();
    if (state.planKey && state.planKey !== key && hadOverrides) {
      state.overrides = {};
      toast('Recalculamos la lista con los nuevos datos. Las cantidades editadas se restablecieron.');
    }
    state.planKey = key;
    save();
    return true;
  } catch (err) {
    toast(err.message, 'error');
    return false;
  }
}

function go(view, { replace = false } = {}) {
  if (!VIEWS.includes(view)) view = 'inicio';
  const ok = canEnter(view);
  if (ok !== true) {
    if (ok === 'evento') { showEventErrors(); toast('Revisa los datos del evento antes de continuar.', 'error'); }
    if (ok === 'cocteles') toast('Selecciona al menos un cóctel para continuar.', 'error');
    view = ok;
  }
  if ((view === 'resultados' || view === 'lista') && !ensurePlan()) view = 'proporciones';
  const hash = `#${view}`;
  if (location.hash !== hash) {
    if (replace) history.replaceState(null, '', hash); else history.pushState(null, '', hash);
  }
  show(view);
}

function show(view) {
  currentView = view;
  $$('[data-view]').forEach((s) => { s.hidden = s.dataset.view !== view; });
  document.body.classList.toggle('no-bar', view === 'inicio' || view === 'resultados' || view === 'lista');
  const idx = VIEWS.indexOf(view);
  $$('.stepper [data-go]').forEach((b) => {
    const i = VIEWS.indexOf(b.dataset.go);
    b.classList.toggle('is-current', i === idx);
    b.classList.toggle('is-done', i < idx);
    if (i === idx) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
  $('[data-progress]').style.width = idx <= 0 ? '0%' : `${(idx / (VIEWS.length - 1)) * 100}%`;
  if (view === 'evento') renderEventForm();
  if (view === 'cocteles') renderCatalog();
  if (view === 'proporciones') renderProportions();
  if (view === 'resultados') renderResults();
  if (view === 'lista') renderShop();
  if (view !== 'inicio') { state.started = true; save(); }
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  $('#main').focus({ preventScroll: true });
}

/* ---------------- Inicio ---------------- */
function renderHome() {
  $$('[data-logo]').forEach((el) => { el.innerHTML = logoSVG(36); });
  $$('[data-logo-sm]').forEach((el) => { el.innerHTML = logoSVG(30); });
  const picks = ['aperol_spritz', 'pina_colada', 'mojito'].map(recipeById);
  $('[data-hero-art]').innerHTML = `
    <div class="sun"></div>
    <svg class="leaf" viewBox="0 0 200 200" style="left:-12%;bottom:-8%;width:62%" aria-hidden="true"><path d="M30 190 C 20 120 60 50 150 20 C 140 90 110 160 30 190 Z" fill="#2E7A57"/><path d="M30 190 C 70 140 110 80 150 20" stroke="#174E3A" stroke-width="3" fill="none"/>${[40, 60, 80, 100, 120].map((p, i) => `<path d="M${40 + i * 22} ${180 - i * 34} l ${18 + i * 2} -${8 + i}" stroke="#174E3A" stroke-width="2"/>`).join('')}</svg>
    <svg class="leaf" viewBox="0 0 200 200" style="right:-14%;top:-6%;width:56%;transform:rotate(160deg)" aria-hidden="true"><path d="M30 190 C 20 120 60 50 150 20 C 140 90 110 160 30 190 Z" fill="#22644B"/><path d="M30 190 C 70 140 110 80 150 20" stroke="#174E3A" stroke-width="3" fill="none"/></svg>
    <svg class="leaf" viewBox="0 0 120 120" style="left:52%;top:42%;width:18%" aria-hidden="true"><circle cx="60" cy="60" r="34" fill="#F6A33B"/><circle cx="60" cy="60" r="28" fill="#FFE2B0"/><circle cx="60" cy="60" r="24" fill="#F8A93B"/></svg>
    <div class="hero__glasses">${picks.map((r) => cocktailSVG(r, { bg: false })).join('')}</div>
    <div class="hero__badge"><b>${formatNumber(estimateHero(), 0)}</b>cócteles para 50 invitados<br>en una fiesta de 4 h</div>`;
  $('[data-action="resume"]').hidden = !state.started;
}
const estimateHero = () => {
  const e = estimateServings({ guests: 50, hours: 4, type: 'cumpleanos', profile: 'moderado', alcoholPct: 80 }, mergeParams(), { hasAlcohol: true, hasNonAlcohol: true });
  return ceilSafe(e.alcohol) + ceilSafe(e.nonAlcohol);
};

/* ---------------- Paso 1: evento ---------------- */
function buildEventForm() {
  $('[data-types]').innerHTML = EVENT_TYPES.map((t) => `
    <button type="button" class="tile" role="radio" aria-checked="false" data-type="${t.id}">
      <span class="tile__icon">${icon(t.id)}</span><span class="tile__t">${t.name}</span>
    </button>`).join('');
  $('[data-types]').setAttribute('role', 'radiogroup');
  const pd = { bajo: 'Pocos tragos, ritmo tranquilo', moderado: 'Lo normal en una fiesta', alto: 'Fiesta larga y animada' };
  $('[data-profiles]').innerHTML = PROFILES.map((p, i) => `
    <button type="button" class="tile" role="radio" aria-checked="false" data-profile="${p.id}">
      <span><span class="tile__t">${p.name}</span><span class="tile__d" data-profile-desc="${p.id}">${pd[p.id]}</span></span>
      <span class="meter" aria-hidden="true">${[0, 1, 2].map((k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</span>
    </button>`).join('');
  $('[data-profiles]').setAttribute('role', 'radiogroup');

  const adv = [
    '<p class="advanced__group">Cócteles por persona cada 4 horas</p>',
    ...PROFILES.map((p) => numField(`rate_${p.id}`, `Perfil ${p.name.toLowerCase()}`, state.params.rates[p.id], 0, 20, 0.5)),
    '<p class="advanced__group">Ajuste por tipo de celebración (1 = sin ajuste)</p>',
    ...EVENT_TYPES.map((t) => numField(`factor_${t.id}`, t.name, state.params.eventFactors[t.id], 0.1, 3, 0.05)),
    '<p class="advanced__group">Extras</p>',
    numField('coolingIceKgPerGuest', 'Hielo para enfriar bebidas (kg/invitado)', state.params.coolingIceKgPerGuest, 0, 5, 0.1),
    numField('waterMlPerGuestPerHour', 'Agua (ml/invitado/hora)', state.params.waterMlPerGuestPerHour, 0, 2000, 50),
    numField('cupsPerGuest', 'Vasos por invitado', state.params.cupsPerGuest, 0, 20, 1),
    numField('napkinsPerDrink', 'Servilletas por cóctel', state.params.napkinsPerDrink, 0, 5, 1),
    numField('strawsPerDrink', 'Pajitas por cóctel', state.params.strawsPerDrink, 0, 5, 1)
  ];
  $('[data-advanced]').innerHTML = adv.join('');
}
function numField(key, label, value, min, max, step) {
  return `<div class="field"><label for="p-${key}">${esc(label)}</label><input id="p-${key}" type="number" inputmode="decimal" data-param="${key}" min="${min}" max="${max}" step="${step}" value="${value}" aria-describedby="err-p-${key}"><p class="error" id="err-p-${key}" role="alert"></p></div>`;
}

function renderEventForm() {
  const e = state.event;
  $('#ev-name').value = e.name;
  $('#ev-guests').value = e.guests;
  $('#ev-hours').value = e.hours;
  $('#ev-alcohol').value = e.alcoholPct;
  $('#ev-margin').value = e.marginPct;
  $$('[data-type]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.type === e.type)));
  $$('[data-profile]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.profile === e.profile)));
  $$('[data-param]').forEach((inp) => {
    const k = inp.dataset.param;
    inp.value = k.startsWith('rate_') ? state.params.rates[k.slice(5)] : k.startsWith('factor_') ? state.params.eventFactors[k.slice(7)] : state.params[k];
  });
  updateEventLive();
}

function updateEventLive() {
  const e = state.event;
  $$('[data-hours]').forEach((c) => c.classList.toggle('is-active', Number(c.dataset.hours) === e.hours));
  $('[data-out="alcoholPct"]').textContent = `${e.alcoholPct}%`;
  $('[data-out="marginPct"]').textContent = `${e.marginPct}%`;
  for (const id of ['ev-alcohol', 'ev-margin']) {
    const el = $(`#${id}`);
    el.style.setProperty('--p', `${((el.value - el.min) / (el.max - el.min)) * 100}%`);
  }
  for (const p of PROFILES) {
    const d = $(`[data-profile-desc="${p.id}"]`);
    if (d) d.textContent = `≈ ${formatNumber(state.params.rates[p.id], 1)} cócteles por persona cada 4 h`;
  }
  const ok = !Object.keys(validateEvent(e)).length && !Object.keys(validateParams(state.params)).length;
  const el = $('[data-live-drinks]');
  if (!ok) { el.textContent = '—'; return; }
  const types = new Set(state.selection.map((s) => recipeById(s.id)?.type));
  const flags = state.selection.length ? { hasAlcohol: types.has('alcohol'), hasNonAlcohol: types.has('sin') } : { hasAlcohol: true, hasNonAlcohol: true };
  const est = estimateServings(e, state.params, flags);
  const n = ceilSafe(est.alcohol) + ceilSafe(est.nonAlcohol);
  if (el.textContent !== formatNumber(n, 0)) { el.textContent = formatNumber(n, 0); bump(el); }
}

function showEventErrors() {
  const errs = validateEvent(state.event);
  for (const k of ['guests', 'hours', 'type', 'profile', 'alcoholPct', 'marginPct']) {
    const p = $(`#err-${k}`);
    if (p) p.textContent = errs[k] || '';
  }
  $('#ev-guests').setAttribute('aria-invalid', String(!!errs.guests));
  $('#ev-hours').setAttribute('aria-invalid', String(!!errs.hours));
  const perrs = validateParams(state.params);
  $$('[data-param]').forEach((inp) => {
    const k = inp.dataset.param;
    const p = $(`#err-p-${k}`);
    if (p) p.textContent = perrs[k] || '';
    inp.setAttribute('aria-invalid', String(!!perrs[k]));
  });
  if (Object.keys(perrs).length) $('.advanced').open = true;
  return { ...errs, ...perrs };
}

function bindEventForm() {
  const form = $('#event-form');
  form.addEventListener('submit', (e) => e.preventDefault());
  $('#ev-name').addEventListener('input', (e) => { state.event.name = e.target.value.slice(0, 60); save(); });
  $('#ev-guests').addEventListener('input', (e) => { state.event.guests = parseNum(e.target.value); onEventChange(); });
  $('#ev-hours').addEventListener('input', (e) => { state.event.hours = parseNum(e.target.value); onEventChange(); });
  $('#ev-alcohol').addEventListener('input', (e) => { state.event.alcoholPct = Number(e.target.value); onEventChange(); });
  $('#ev-margin').addEventListener('input', (e) => { state.event.marginPct = Number(e.target.value); onEventChange(); });
  $$('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const cur = Number.isFinite(state.event.guests) ? state.event.guests : 0;
    const d = Number(b.dataset.delta);
    const next = Math.min(5000, Math.max(1, d > 0 ? Math.floor(cur / 5) * 5 + 5 : Math.ceil(cur / 5) * 5 - 5));
    state.event.guests = next;
    $('#ev-guests').value = next;
    onEventChange();
  }));
  $('[data-hours-chips]').addEventListener('click', (e) => {
    const c = e.target.closest('[data-hours]');
    if (!c) return;
    state.event.hours = Number(c.dataset.hours);
    $('#ev-hours').value = state.event.hours;
    onEventChange();
  });
  $('[data-types]').addEventListener('click', (e) => {
    const t = e.target.closest('[data-type]');
    if (!t) return;
    state.event.type = t.dataset.type;
    $$('[data-type]').forEach((b) => b.setAttribute('aria-checked', String(b === t)));
    onEventChange();
  });
  $('[data-profiles]').addEventListener('click', (e) => {
    const t = e.target.closest('[data-profile]');
    if (!t) return;
    state.event.profile = t.dataset.profile;
    $$('[data-profile]').forEach((b) => b.setAttribute('aria-checked', String(b === t)));
    onEventChange();
  });
  // Navegación con flechas dentro de los grupos de opciones
  for (const group of ['[data-types]', '[data-profiles]']) {
    $(group).addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
      const items = $$('.tile', $(group));
      const i = items.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const n = items[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length];
      n.focus(); n.click();
    });
  }
  $('[data-advanced]').addEventListener('input', (e) => {
    const inp = e.target.closest('[data-param]');
    if (!inp) return;
    const k = inp.dataset.param;
    const v = parseNum(inp.value);
    if (k.startsWith('rate_')) state.params.rates[k.slice(5)] = v;
    else if (k.startsWith('factor_')) state.params.eventFactors[k.slice(7)] = v;
    else state.params[k] = v;
    onEventChange();
  });
  $('[data-action="reset-params"]').addEventListener('click', () => {
    state.params = mergeParams();
    renderEventForm();
    showEventErrors();
    save();
    toast('Restablecimos los valores de referencia.');
  });
}

function onEventChange() {
  save();
  updateEventLive();
  // Limpia errores a medida que el usuario corrige
  const errs = validateEvent(state.event);
  for (const k of Object.keys({ guests: 1, hours: 1, type: 1, profile: 1 })) {
    const p = $(`#err-${k}`);
    if (p && p.textContent && !errs[k]) p.textContent = '';
  }
  if (!errs.guests) $('#ev-guests').setAttribute('aria-invalid', 'false');
  if (!errs.hours) $('#ev-hours').setAttribute('aria-invalid', 'false');
  const perrs = validateParams(state.params);
  $$('[data-param]').forEach((inp) => {
    const p = $(`#err-p-${inp.dataset.param}`);
    if (p && p.textContent && !perrs[inp.dataset.param]) { p.textContent = ''; inp.setAttribute('aria-invalid', 'false'); }
  });
}

/* ---------------- Paso 2: cócteles ---------------- */
let catalogBuilt = false;
function buildCatalog() {
  const groups = [['alcohol', 'Cócteles con alcohol'], ['sin', 'Cócteles sin alcohol']];
  $('[data-catalog]').innerHTML = groups.map(([type, title]) => {
    const list = DATA.recipes.filter((r) => r.type === type);
    return `<h2 class="group-title" data-group="${type}">${title} <small>${list.length} recetas</small></h2>` + list.map((r) => `
      <article class="card" data-card="${r.id}" data-type-card="${r.type}" data-search-text="${esc(searchIndex(r, DATA.catalog))}">
        <div class="card__art ${r.photo ? 'card__art--photo' : ''}" style="background:linear-gradient(180deg, ${r.visual.top}33, ${r.visual.bottom}22)">
          ${art(r)}
          <span class="card__tag ${r.type === 'sin' ? 'card__tag--sin' : ''}">${r.type === 'alcohol' ? 'Con alcohol' : 'Sin alcohol'}</span>
          <span class="card__check" aria-hidden="true">${CHECK}</span>
        </div>
        <div class="card__body">
          <h3 class="card__name">${esc(r.name)}</h3>
          <p class="card__desc">${esc(r.description)}</p>
          <p class="card__meta">${esc(DATA.catalog.glasses[r.glass].name)} · ${r.ingredients.length} ingredientes</p>
          <div class="card__actions">
            <button type="button" class="btn btn--sm card__toggle" data-toggle="${r.id}" aria-pressed="false" aria-label="Agregar ${esc(r.name)}">Agregar</button>
            <button type="button" class="btn btn--text btn--sm" data-recipe="${r.id}">Ver receta</button>
          </div>
        </div>
      </article>`).join('');
  }).join('');
  catalogBuilt = true;
}

function renderCatalog() {
  if (!catalogBuilt) buildCatalog();
  $$('[data-card]').forEach((card) => {
    const id = card.dataset.card;
    const sel = isSelected(id);
    card.classList.toggle('is-selected', sel);
    const btn = $('[data-toggle]', card);
    btn.setAttribute('aria-pressed', String(sel));
    btn.textContent = sel ? 'Agregado' : 'Agregar';
    btn.setAttribute('aria-label', `${sel ? 'Quitar' : 'Agregar'} ${recipeById(id).name}`);
  });
  applyFilter();
  updateSelectionBar();
}

function applyFilter() {
  const q = norm(query.trim());
  let visible = 0;
  $$('[data-card]').forEach((card) => {
    const okType = filter === 'todos' || card.dataset.typeCard === filter;
    const okQ = !q || card.dataset.searchText.includes(q);
    card.hidden = !(okType && okQ);
    if (!card.hidden) visible++;
  });
  $$('[data-group]').forEach((g) => {
    g.hidden = !$$(`[data-type-card="${g.dataset.group}"]`).some((c) => !c.hidden);
  });
  $('[data-catalog-empty]').hidden = visible > 0;
}

function updateSelectionBar() {
  const n = state.selection.length;
  const alc = state.selection.filter((s) => recipeById(s.id)?.type === 'alcohol').length;
  const el = $('[data-sel-count]');
  if (el.textContent !== String(n)) { el.textContent = n; bump(el); }
  $('[data-sel-detail]').textContent = n ? `${alc} con alcohol · ${n - alc} sin alcohol` : 'seleccionados';
  if (n) $('#err-selection').textContent = '';
}

function toggleRecipe(id) {
  if (isSelected(id)) state.selection = state.selection.filter((s) => s.id !== id);
  else state.selection.push({ id, weight: 50 });
  save();
  renderCatalog();
}

function bindCatalog() {
  $('[data-catalog]').addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle]');
    if (t) return toggleRecipe(t.dataset.toggle);
    const r = e.target.closest('[data-recipe]');
    if (r) return openRecipe(r.dataset.recipe);
  });
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    filter = b.dataset.filter;
    $$('[data-filter]').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', String(x === b)); });
    applyFilter();
  }));
  $('[data-search]').addEventListener('input', (e) => { query = e.target.value; applyFilter(); });
}

function openRecipe(id) {
  const r = recipeById(id);
  const cat = DATA.catalog;
  const sel = isSelected(id);
  $('[data-recipe-body]').innerHTML = `
    <div class="rm__top" style="background:linear-gradient(180deg, ${r.visual.top}55, ${r.visual.bottom}22)">
      ${art(r)}
      <button type="button" class="rm__close" data-close aria-label="Cerrar">×</button>
    </div>
    <div class="rm__body">
      <div class="rm__head">
        <span class="pill ${r.type === 'sin' ? 'pill--sin' : ''}">${r.type === 'alcohol' ? 'Con alcohol' : 'Sin alcohol'}</span>
        <h2 id="rm-title" style="margin-top:10px">${esc(r.name)}</h2>
        <p>${esc(r.description)}</p>
      </div>
      <div class="rm__facts">
        <span class="tag">Vaso: <b>${esc(cat.glasses[r.glass].name)}</b></span>
        <span class="tag">Decoración: <b>${esc(r.garnish)}</b></span>
      </div>
      <div class="rm__cols">
        <div><h3>Ingredientes por trago</h3><ul class="rm__list">${r.ingredients.map((i) => `<li><span>${esc(cat.items[i.id].name)}</span><span>${formatPortion(i.qty, cat.items[i.id].unit)}</span></li>`).join('')}</ul></div>
        <div><h3>Preparación</h3><ol class="rm__steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          <p class="hint" style="margin-top:10px">Utensílios: ${r.tools.map((t) => esc(cat.equipment[t].name)).join(', ')}.</p></div>
      </div>
      <div class="rm__foot">
        <button type="button" class="btn ${sel ? 'btn--ghost' : 'btn--primary'}" data-modal-toggle="${r.id}">${sel ? 'Quitar de mi bar' : 'Agregar a mi bar'}</button>
        <button type="button" class="btn btn--ghost" data-close>Cerrar</button>
      </div>
    </div>`;
  const dlg = $('#recipe-modal');
  if (!dlg.open) dlg.showModal();
}

function bindModal() {
  const dlg = $('#recipe-modal');
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
    const t = e.target.closest('[data-modal-toggle]');
    if (t) {
      toggleRecipe(t.dataset.modalToggle);
      toast(isSelected(t.dataset.modalToggle) ? 'Cóctel agregado a tu bar.' : 'Cóctel quitado de tu bar.');
      dlg.close();
      if (currentView === 'proporciones') renderProportions();
    }
  });
}

/* ---------------- Paso 3: proporciones ---------------- */
function groupTotals() {
  const types = new Set(state.selection.map((s) => recipeById(s.id).type));
  const est = estimateServings(state.event, state.params, { hasAlcohol: types.has('alcohol'), hasNonAlcohol: types.has('sin') });
  return { alcohol: ceilSafe(est.alcohol), sin: ceilSafe(est.nonAlcohol) };
}

function renderProportions() {
  const totals = groupTotals();
  const groups = [['alcohol', 'Con alcohol'], ['sin', 'Sin alcohol']];
  const html = groups.map(([type, title]) => {
    const sel = state.selection.filter((s) => recipeById(s.id).type === type);
    if (!sel.length) return '';
    return `<section class="panel prop-group" data-prop-group="${type}">
      <div class="prop-group__head">
        <h2>${title}</h2>
        <span class="prop-group__total"><span data-group-total="${type}">${formatNumber(totals[type], 0)}</span> tragos</span>
      </div>
      <div class="prop-presets"><button type="button" class="btn btn--text" data-equal="${type}">Repartir en partes iguales</button></div>
      ${sel.map((s) => {
        const r = recipeById(s.id);
        return `<div class="prop-row">
          <div class="prop-row__art" style="background:${r.visual.top}44">${thumb(r)}</div>
          <div class="prop-row__name"><label for="w-${r.id}">${esc(r.name)}</label><span class="prop-row__val"><span data-portions="${r.id}">0</span> <small data-pct="${r.id}">0 %</small></span></div>
          <input id="w-${r.id}" type="range" min="0" max="100" step="5" value="${s.weight}" data-weight="${r.id}" aria-label="Popularidade de ${esc(r.name)}">
        </div>`;
      }).join('')}
    </section>`;
  }).join('');
  const warn = [];
  const hasAlc = state.selection.some((s) => recipeById(s.id).type === 'alcohol');
  const hasSin = state.selection.some((s) => recipeById(s.id).type === 'sin');
  if (hasAlc && !hasSin && state.event.alcoholPct < 100) warn.push('No elegiste cócteles sin alcohol: los invitados que no beben se quedarán sin opción. Te recomendamos agregar al menos uno.');
  if (hasAlc && state.event.alcoholPct === 0) warn.push('Indicaste que nadie beberá alcohol: los cócteles con alcohol quedarán con 0 tragos.');
  $('[data-proportions]').innerHTML = (warn.length ? `<aside class="note note--warn"><div class="note__icon" aria-hidden="true">!</div><div><strong>Antes de calcular</strong>${warn.map((w) => `<p>${w}</p>`).join('')}<p><button type="button" class="btn btn--text" data-go="cocteles">Volver y elegir cócteles</button></p></div></aside>` : '') + html;
  updateProportions();
}

function updateProportions() {
  const totals = groupTotals();
  let all = 0;
  for (const type of ['alcohol', 'sin']) {
    const sel = state.selection.filter((s) => recipeById(s.id).type === type);
    if (!sel.length) continue;
    const d = distribute(totals[type], sel.map((s) => ({ id: s.id, weight: s.weight })));
    for (const x of d) {
      const p = $(`[data-portions="${x.id}"]`); if (p) p.textContent = formatNumber(x.portions, 0);
      const pc = $(`[data-pct="${x.id}"]`); if (pc) pc.textContent = `${formatNumber(x.share * 100, 0)} %`;
      const inp = $(`[data-weight="${x.id}"]`); if (inp) inp.style.setProperty('--p', `${inp.value}%`);
    }
    all += totals[type];
  }
  $('[data-prop-total]').textContent = formatNumber(all, 0);
}

function bindProportions() {
  const box = $('[data-proportions]');
  box.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-weight]');
    if (!inp) return;
    const s = state.selection.find((x) => x.id === inp.dataset.weight);
    if (s) s.weight = Number(inp.value);
    save();
    updateProportions();
  });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-equal]');
    if (!b) return;
    state.selection.forEach((s) => { if (recipeById(s.id).type === b.dataset.equal) s.weight = 50; });
    save();
    renderProportions();
  });
}

/* ---------------- Cálculo ---------------- */
function planKey() {
  return JSON.stringify([state.event.guests, state.event.hours, state.event.type, state.event.profile, state.event.alcoholPct, state.event.marginPct, state.params, state.selection]);
}
function runCalculation() {
  return calculatePlan({
    event: { guests: state.event.guests, hours: state.event.hours, type: state.event.type, profile: state.event.profile, alcoholPct: state.event.alcoholPct, marginPct: state.event.marginPct },
    selection: state.selection, recipes: DATA.recipes, catalog: DATA.catalog, params: state.params
  });
}

async function onCalculate(btn) {
  const errs = showEventErrors();
  if (Object.keys(errs).length) { toast('Revisa los datos del evento.', 'error'); return go('evento'); }
  if (!state.selection.length) { $('#err-selection').textContent = 'Selecciona al menos un cóctel.'; return go('cocteles'); }
  btn.classList.add('is-loading'); btn.disabled = true;
  try {
    await sleep(450); // breve estado de carga para dar feedback
    const hadOverrides = Object.keys(state.overrides).length > 0;
    const key = planKey();
    plan = runCalculation();
    if (state.planKey !== key && hadOverrides) state.overrides = {};
    state.planKey = key;
    save();
    go('resultados');
  } catch (err) {
    toast(err instanceof PlanError ? err.message : 'Ocurrió un error inesperado al calcular.', 'error');
    console.error(err);
  } finally {
    btn.classList.remove('is-loading'); btn.disabled = false;
  }
}

/* ---------------- Paso 4: resultados ---------------- */
function renderResults() {
  if (!plan) return;
  const t = plan.totals;
  const e = plan.event;
  $('[data-result-sub]').innerHTML = `${state.event.name ? `<strong>${esc(state.event.name)}</strong> · ` : ''}${esc(typeName(e.type))} · ${formatNumber(e.guests, 0)} invitados · ${formatNumber(e.hours, 1)} h · consumo ${esc(profileName(e.profile).toLowerCase())} · margen ${e.marginPct}%`;
  const pctAlc = t.drinks ? (t.alcohol / t.drinks) * 100 : 0;
  const cats = DATA.catalog.categories.slice().sort((a, b) => a.order - b.order);

  const kpis = `<div class="kpis">
    <div class="kpi kpi--hero"><span class="kpi__label">Cócteles estimados</span><span class="kpi__value">${formatNumber(t.drinks, 0)}</span>
      <span class="kpi__sub">≈ ${formatNumber(plan.estimate.perPerson, 1)} por invitado que bebe, durante ${formatNumber(e.hours, 1)} h</span>
      <div class="split" aria-hidden="true"><span style="width:${pctAlc}%"></span><span style="width:${100 - pctAlc}%"></span></div>
      <div class="split-legend"><span><i style="background:var(--yellow)"></i>Con alcohol ${formatNumber(t.alcohol, 0)}</span><span><i style="background:var(--coral)"></i>Sin alcohol ${formatNumber(t.nonAlcohol, 0)}</span></div>
    </div>
    <div class="kpi"><span class="kpi__label">Con alcohol</span><span class="kpi__value">${formatNumber(t.alcohol, 0)}</span><span class="kpi__sub">${formatNumber(t.alcoholBottles, 0)} botellas de bebida</span></div>
    <div class="kpi"><span class="kpi__label">Sin alcohol</span><span class="kpi__value">${formatNumber(t.nonAlcohol, 0)}</span><span class="kpi__sub">cócteles</span></div>
    <div class="kpi"><span class="kpi__label">Hielo</span><span class="kpi__value">${formatNumber(t.iceKg, 1)} kg</span><span class="kpi__sub">${packagesLabel(t.iceBags, 'bolsa')} de 3 kg</span></div>
    <div class="kpi"><span class="kpi__label">Botellas</span><span class="kpi__value">${formatNumber(t.bottles, 0)}</span><span class="kpi__sub">bebidas, refrescos y jarabes</span></div>
    <div class="kpi"><span class="kpi__label">Latas</span><span class="kpi__value">${formatNumber(t.cans, 0)}</span><span class="kpi__sub">tónica, ginger beer y crema de coco</span></div>
    <div class="kpi"><span class="kpi__label">Paquetes</span><span class="kpi__value">${formatNumber(t.packs, 0)}</span><span class="kpi__sub">incluye hielo, frutas y desechables</span></div>
    <div class="kpi"><span class="kpi__label">Otros</span><span class="kpi__value">${formatNumber(t.others, 0)}</span><span class="kpi__sub">envases de jugo y frutas enteras</span></div>
  </div>`;

  const warnings = plan.warnings.length ? `<aside class="note note--warn" style="margin:0 0 18px"><div class="note__icon" aria-hidden="true">!</div><div><strong>Atención</strong>${plan.warnings.map((w) => `<p>${esc(w)}</p>`).join('')}</div></aside>` : '';

  const recipesPanel = `<section class="panel"><h2 class="panel__title">Tragos por receta</h2>
    <table class="recipe-table"><thead><tr><th>Cóctel</th><th class="num">Proporción</th><th class="num">Tragos</th></tr></thead><tbody>
    ${plan.perRecipe.map((r) => `<tr><td><div class="rname">${thumb(recipeById(r.id))}<div><button type="button" class="linkish" data-recipe="${r.id}">${esc(r.name)}</button><br><span class="pill ${r.type === 'sin' ? 'pill--sin' : ''}">${r.type === 'alcohol' ? 'Con alcohol' : 'Sin alcohol'}</span></div></div></td><td class="num">${formatNumber(r.share * 100, 0)}%</td><td class="num"><strong>${formatNumber(r.portions, 0)}</strong></td></tr>`).join('')}
    </tbody></table></section>`;

  const extras = `<section class="panel"><h2 class="panel__title">Cristalería sugerida</h2><div class="tags">${plan.glassware.map((g) => `<span class="tag">${esc(g.name)}<b>${formatNumber(g.count, 0)}</b></span>`).join('')}</div>
    <p class="hint" style="margin-top:10px">Tragos servidos por tipo de vaso. Si lavas durante el evento, necesitarás menos piezas.</p>
    <h2 class="panel__title" style="margin-top:22px">Equipo del bar</h2><div class="tags">${plan.equipment.map((x) => `<span class="tag">${esc(x.name)}</span>`).join('')}</div></section>`;

  const lists = cats.map((c) => {
    const items = plan.items.filter((i) => i.category === c.id);
    if (!items.length) return '';
    return `<section class="panel cat-block"><div class="cat-head">${catIcon(c.id)}<h3>${esc(c.name)}</h3><span class="cat-head__sub">${items.length} ${items.length === 1 ? 'producto' : 'productos'}</span></div>
      ${items.map((i) => `<div class="ing">
        <span class="ing__name">${esc(i.name)}</span>
        <span class="ing__buy">${packagesLabel(i.packages, i.packageKind)}</span>
        <span class="ing__detail">Necesitas ${formatQty(i.required, i.unit)}${i.approxKg ? ` (≈ ${formatNumber(i.approxKg, 1)} kg)` : ''} · ${esc(i.packageLabel)} · <button type="button" data-sources="${i.id}" aria-expanded="false">ver detalles</button></span>
        <ul class="ing__sources" data-sources-list="${i.id}" hidden>${i.sources.map((s) => `<li>${s.recipe ? `<strong>${esc(s.recipe)}</strong>: ` : ''}${esc(s.ingredient)} ${formatQty(s.qty, s.unit)}${s.rule ? ` <em>(${esc(s.rule)})</em>` : ''}</li>`).join('')}${plan.event.marginPct ? `<li>+ ${plan.event.marginPct}% de margen de seguridad</li>` : ''}</ul>
      </div>`).join('')}</section>`;
  }).join('');

  $('[data-results]').innerHTML = `${kpis}${warnings}
    <div class="results-grid">
      <div class="col">${lists}</div>
      <div class="col">${recipesPanel}${extras}
        <aside class="note note--responsible" style="margin-top:0"><div class="note__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></div>
          <div><strong>Son estimaciones, no garantías.</strong><p>El consumo real depende de tus invitados, del clima y del horario. Incluimos agua para todos (${formatQty(plan.items.find((i) => i.id === 'agua_hidratacion')?.required || 0, 'ml')}): tenla siempre a la vista y no sirvas alcohol a menores.</p></div></aside>
        <button class="btn btn--primary btn--lg" type="button" data-go="lista">Ir a compras y presupuesto</button>
      </div>
    </div>`;
}

function bindResults() {
  $('[data-results]').addEventListener('click', (e) => {
    const s = e.target.closest('[data-sources]');
    if (s) {
      const list = $(`[data-sources-list="${s.dataset.sources}"]`);
      list.hidden = !list.hidden;
      s.setAttribute('aria-expanded', String(!list.hidden));
      s.textContent = list.hidden ? 'ver detalles' : 'ocultar detalles';
    }
    const r = e.target.closest('[data-recipe]');
    if (r) openRecipe(r.dataset.recipe);
  });
}

/* ---------------- Paso 5: lista y presupuesto ---------------- */
function currencySymbol(code) {
  const c = currencyInfo(code);
  const parts = new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.code }).formatToParts(0);
  return parts.find((p) => p.type === 'currency')?.value || c.code;
}

function renderShop() {
  if (!plan) return;
  const sym = currencySymbol(state.currency);
  const cats = DATA.catalog.categories.slice().sort((a, b) => a.order - b.order);
  $('[data-shop]').innerHTML = cats.map((c) => {
    const items = plan.items.filter((i) => i.category === c.id);
    if (!items.length) return '';
    return `<section class="panel shop-cat" data-shop-cat="${c.id}">
      <div class="shop-cat__head">${catIcon(c.id)}<h3>${esc(c.name)}</h3><span class="shop-cat__sub"><span data-cat-sub="${c.id}">—</span><small data-cat-count="${c.id}"></small></span></div>
      ${items.map((i) => {
        const price = state.prices[i.id];
        const qty = effectivePackages(i, state.overrides);
        return `<div class="row ${state.bought[i.id] ? 'is-bought' : ''}" data-row="${i.id}">
          <label class="check"><input type="checkbox" data-bought="${i.id}" ${state.bought[i.id] ? 'checked' : ''} aria-label="Marcar ${esc(i.name)} como comprado"><span>${CHECK.replace('currentColor', '#fff')}</span></label>
          <div class="row__main">
            <div class="row__name">${esc(i.name)}</div>
            <div class="row__need">Necesitas ${formatQty(i.required, i.unit)} · ${esc(i.packageLabel)}</div>
            <div class="row__foot"><span data-edited="${i.id}"></span><span class="row__subtotal" data-row-sub="${i.id}"></span></div>
          </div>
          <div class="row__edit">
            <label>Cantidad<div class="mini-counter">
              <button type="button" data-qty-step="${i.id}" data-delta="-1" aria-label="Restar un envase de ${esc(i.name)}">−</button>
              <input type="number" inputmode="numeric" min="0" max="9999" step="1" value="${qty}" data-qty="${i.id}" aria-label="Cantidad de ${esc(i.packageLabel)} de ${esc(i.name)}">
              <button type="button" data-qty-step="${i.id}" data-delta="1" aria-label="Sumar un envase de ${esc(i.name)}">+</button>
            </div></label>
            <label>Precio por envase<div class="price-input"><span>${esc(sym)}</span>
              <input type="text" inputmode="decimal" placeholder="0" value="${price ?? ''}" data-price="${i.id}" aria-label="Precio de ${esc(i.packageLabel)} de ${esc(i.name)}"></div></label>
          </div>
        </div>`;
      }).join('')}
    </section>`;
  }).join('');
  updateShop();
}

function updateShop() {
  if (!plan) return;
  const b = computeBudget(plan, state.prices, state.overrides, DATA.catalog);
  const cur = state.currency;
  for (const item of plan.items) {
    const l = b.lines[item.id];
    const sub = $(`[data-row-sub="${item.id}"]`);
    if (sub) sub.textContent = l.price === null ? 'Sin precio' : formatMoney(l.cost, cur);
    const ed = $(`[data-edited="${item.id}"]`);
    if (ed) ed.innerHTML = l.edited ? `<span class="row__edited">Editado (calculado: ${item.packages})</span> <button type="button" class="row__reset" data-reset="${item.id}">Restablecer</button>` : `${packagesLabel(l.packages, item.packageKind)}`;
  }
  for (const c of b.categories) {
    const el = $(`[data-cat-sub="${c.id}"]`);
    if (el) el.textContent = c.priced ? formatMoney(c.cost, cur) : '—';
    const cnt = $(`[data-cat-count="${c.id}"]`);
    if (cnt) cnt.textContent = `${c.priced} de ${c.items} con precio`;
  }
  const boughtN = plan.items.filter((i) => state.bought[i.id]).length;
  const pct = plan.items.length ? (boughtN / plan.items.length) * 100 : 0;
  $('[data-summary]').innerHTML = `
    <span class="kpi__label">Costo total estimado</span>
    <div class="summary__total">${formatMoney(b.total, cur)}</div>
    <div class="summary__row"><span>Por invitado</span><b>${formatMoney(b.perGuest, cur)}</b></div>
    <div class="summary__row"><span>Por cóctel</span><b>${formatMoney(b.perDrink, cur)}</b></div>
    <div class="summary__row"><span>Productos con precio</span><b>${b.priced} de ${b.count}</b></div>
    <div class="summary__progress"><div class="summary__row" style="border:0;padding:0"><span>Comprado</span><b>${boughtN} de ${plan.items.length}</b></div><div class="bar"><span style="width:${pct}%"></span></div></div>
    <p class="summary__note">${b.missing ? 'Completa los precios que faltan para un presupuesto más preciso. ' : ''}El costo por cóctel incluye hielo, agua y desechables.</p>`;
}

function bindShop() {
  const box = $('[data-shop]');
  box.addEventListener('change', (e) => {
    const c = e.target.closest('[data-bought]');
    if (c) {
      if (c.checked) state.bought[c.dataset.bought] = true; else delete state.bought[c.dataset.bought];
      c.closest('.row').classList.toggle('is-bought', c.checked);
      save(); updateShop();
    }
  });
  box.addEventListener('input', (e) => {
    const q = e.target.closest('[data-qty]');
    if (q) {
      const v = parseNum(q.value);
      const item = plan.items.find((i) => i.id === q.dataset.qty);
      if (Number.isFinite(v) && v >= 0 && v <= 9999 && Number.isInteger(v)) {
        if (v === item.packages) delete state.overrides[item.id]; else state.overrides[item.id] = v;
        q.removeAttribute('aria-invalid');
      } else q.setAttribute('aria-invalid', 'true');
      save(); updateShop();
    }
    const p = e.target.closest('[data-price]');
    if (p) {
      const raw = p.value.trim();
      const v = parseNum(raw);
      if (!raw) { delete state.prices[p.dataset.price]; p.removeAttribute('aria-invalid'); }
      else if (Number.isFinite(v) && v >= 0) { state.prices[p.dataset.price] = v; p.removeAttribute('aria-invalid'); }
      else p.setAttribute('aria-invalid', 'true');
      save(); updateShop();
    }
  });
  box.addEventListener('focusout', (e) => {
    const q = e.target.closest('[data-qty]');
    if (q && q.getAttribute('aria-invalid') === 'true') {
      q.value = effectivePackages(plan.items.find((i) => i.id === q.dataset.qty), state.overrides);
      q.removeAttribute('aria-invalid');
      toast('La cantidad debe ser un número entero entre 0 y 9999.', 'error');
    }
    const p = e.target.closest('[data-price]');
    if (p && p.getAttribute('aria-invalid') === 'true') toast('Escribe el precio solo con números, por ejemplo 15 o 15,50.', 'error');
  });
  box.addEventListener('click', (e) => {
    const s = e.target.closest('[data-qty-step]');
    if (s) {
      const item = plan.items.find((i) => i.id === s.dataset.qtyStep);
      const next = Math.max(0, Math.min(9999, effectivePackages(item, state.overrides) + Number(s.dataset.delta)));
      if (next === item.packages) delete state.overrides[item.id]; else state.overrides[item.id] = next;
      $(`[data-qty="${item.id}"]`).value = next;
      save(); updateShop();
    }
    const r = e.target.closest('[data-reset]');
    if (r) {
      delete state.overrides[r.dataset.reset];
      const item = plan.items.find((i) => i.id === r.dataset.reset);
      $(`[data-qty="${item.id}"]`).value = item.packages;
      save(); updateShop();
    }
  });
  const sel = $('[data-currency]');
  sel.innerHTML = CURRENCIES.map((c) => `<option value="${c.code}">${c.code} · ${c.name}</option>`).join('');
  sel.value = state.currency;
  sel.addEventListener('change', () => { state.currency = sel.value; save(); renderShop(); toast(`Moneda: ${currencyInfo(sel.value).name}. Se conservaron los precios ingresados.`); });
}

/* ---------------- Exportación ---------------- */
const fileBase = () => {
  const n = norm(state.event.name || 'meu-evento').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'meu-evento';
  return `cocktail-planner-${n}`;
};

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function makePDF() {
  const budget = computeBudget(plan, state.prices, state.overrides, DATA.catalog);
  const bytes = buildPlanPDF({
    plan, budget, catalog: DATA.catalog, recipesById: DATA.recipesById,
    eventName: state.event.name, eventTypeName: typeName(plan.event.type), profileName: profileName(plan.event.profile),
    currency: state.currency, overrides: state.overrides, bought: state.bought
  });
  return new Blob([bytes], { type: 'application/pdf' });
}

async function onPDF(btn) {
  btn.classList.add('is-loading'); btn.disabled = true;
  try {
    await sleep(250);
    download(makePDF(), `${fileBase()}.pdf`);
    toast('PDF generado. Revisa tus descargas.');
  } catch (err) {
    console.error(err);
    toast('No se pudo generar el PDF. Prueba la opción Imprimir.', 'error');
  } finally { btn.classList.remove('is-loading'); btn.disabled = false; }
}

function onCSV() {
  const csv = buildCSV(plan, { prices: state.prices, overrides: state.overrides, bought: state.bought, currency: state.currency, catalog: DATA.catalog, eventName: state.event.name });
  download(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `${fileBase()}.csv`);
  toast('CSV descargado. Ábrelo en Excel o en Google Sheets.');
}

function onPrint() {
  const b = computeBudget(plan, state.prices, state.overrides, DATA.catalog);
  const cur = state.currency;
  const e = plan.event;
  const cats = DATA.catalog.categories.slice().sort((a, x) => a.order - x.order);
  $('#print-report').innerHTML = `
    <div class="pr-head">${logoSVG(44)}<div><h1>Cocktail Planner Pro</h1><p>Plan del bar y lista de compras</p></div>
      <div class="pr-date"><p>${esc(state.event.name || 'Mi evento')}</p><p>${new Intl.DateTimeFormat('es', { dateStyle: 'long' }).format(new Date())}</p></div></div>
    <div class="pr-grid">
      <div><small>Tipo</small><b>${esc(typeName(e.type))}</b></div><div><small>Invitados</small><b>${formatNumber(e.guests, 0)}</b></div>
      <div><small>Duración</small><b>${formatNumber(e.hours, 1)} h</b></div><div><small>Perfil</small><b>${esc(profileName(e.profile))}</b></div>
      <div><small>Cócteles</small><b>${formatNumber(plan.totals.drinks, 0)}</b></div><div><small>Con / sin alcohol</small><b>${plan.totals.alcohol} / ${plan.totals.nonAlcohol}</b></div>
      <div><small>Hielo</small><b>${formatNumber(plan.totals.iceKg, 1)} kg</b></div><div><small>Margen</small><b>${e.marginPct}%</b></div>
    </div>
    <h2>Cócteles seleccionados</h2>
    <table><thead><tr><th>Cóctel</th><th>Tipo</th><th>Vaso</th><th class="num">Proporción</th><th class="num">Tragos</th></tr></thead><tbody>
      ${plan.perRecipe.map((r) => `<tr><td><b>${esc(r.name)}</b></td><td>${r.type === 'alcohol' ? 'Con alcohol' : 'Sin alcohol'}</td><td>${esc(DATA.catalog.glasses[r.glass].name)}</td><td class="num">${formatNumber(r.share * 100, 0)}%</td><td class="num"><b>${r.portions}</b></td></tr>`).join('')}
    </tbody></table>
    <h2>Lista de compras</h2>
    <table><thead><tr><th></th><th>Producto</th><th>Necesario</th><th>Envase</th><th class="num">Comprar</th><th class="num">Precio</th><th class="num">Subtotal</th></tr></thead><tbody>
      ${cats.map((c) => {
        const items = plan.items.filter((i) => i.category === c.id);
        if (!items.length) return '';
        const cb = b.categories.find((x) => x.id === c.id);
        return `<tr class="pr-cat"><td colspan="6">${esc(c.name)}</td><td class="num">${cb?.priced ? formatMoney(cb.cost, cur) : '—'}</td></tr>` + items.map((i) => {
          const l = b.lines[i.id];
          return `<tr><td><span class="pr-box ${state.bought[i.id] ? 'on' : ''}"></span></td><td><b>${esc(i.name)}</b></td><td>${formatQty(i.required, i.unit)}</td><td>${esc(i.packageLabel)}</td><td class="num"><b>${l.packages}</b></td><td class="num">${l.price === null ? '—' : formatMoney(l.price, cur)}</td><td class="num">${l.price === null ? '—' : formatMoney(l.cost, cur)}</td></tr>`;
        }).join('');
      }).join('')}
    </tbody></table>
    <div class="pr-total"><span>Total: <b>${formatMoney(b.total, cur)}</b></span><span>Por invitado: <b>${formatMoney(b.perGuest, cur)}</b></span><span>Por cóctel: <b>${formatMoney(b.perDrink, cur)}</b></span></div>
    <h2>Cristalería y equipo</h2>
    <p>${plan.glassware.map((g) => `${esc(g.name)}: ${g.count}`).join(' · ')}</p>
    <p>${plan.equipment.map((x) => esc(x.name)).join(' · ')}</p>
    <p class="pr-foot">Las cantidades son estimaciones para planificar las compras, no una garantía de consumo. Ofrece agua y opciones sin alcohol, no sirvas alcohol a menores y organiza el regreso seguro de tus invitados.</p>`;
  window.print();
}

async function onShare() {
  const text = buildShareText(plan, { overrides: state.overrides, catalog: DATA.catalog, eventName: state.event.name });
  const title = `Lista de compras${state.event.name ? ` — ${state.event.name}` : ''}`;
  try {
    if (navigator.share) {
      let file = null;
      try { file = new File([makePDF()], `${fileBase()}.pdf`, { type: 'application/pdf' }); } catch { file = null; }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ title, text, files: [file] });
      else await navigator.share({ title, text });
      return;
    }
  } catch (err) {
    if (err?.name === 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(text);
    toast('Copiamos la lista al portapapeles. Pégala en WhatsApp o en un correo.');
  } catch {
    toast('Tu navegador no permite compartir. Descarga el PDF o el CSV.', 'error');
  }
}

function onRestart() {
  const dlg = $('#confirm-modal');
  dlg.returnValue = '';
  dlg.showModal();
  dlg.addEventListener('close', () => {
    if (dlg.returnValue !== 'ok') return;
    state = defaultState();
    plan = null;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* sin almacenamiento */ }
    renderCatalog();
    renderHome();
    go('evento');
    toast('Listo, empezamos un plan nuevo.');
  }, { once: true });
}

/* ---------------- Arranque ---------------- */
function bindGlobal() {
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); if ($('#recipe-modal').open) $('#recipe-modal').close(); return go(g.dataset.go); }
    const a = e.target.closest('[data-action]');
    if (!a) return;
    switch (a.dataset.action) {
      case 'start': return go('evento');
      case 'resume': return go(state.planKey ? 'resultados' : state.selection.length ? 'proporciones' : 'evento');
      case 'to-cocktails': {
        const errs = showEventErrors();
        if (Object.keys(errs).length) {
          toast(Object.values(errs)[0], 'error');
          const first = $('[aria-invalid="true"]') || $('.error:not(:empty)');
          first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        return go('cocteles');
      }
      case 'to-proportions':
        if (!state.selection.length) { $('#err-selection').textContent = 'Selecciona al menos un cóctel para continuar.'; toast('Selecciona al menos un cóctel.', 'error'); return; }
        return go('proporciones');
      case 'calculate': return onCalculate(a);
      case 'pdf': return onPDF(a);
      case 'csv': return onCSV();
      case 'print': return onPrint();
      case 'share': return onShare();
      case 'restart': return onRestart();
    }
  });
  window.addEventListener('popstate', () => go(location.hash.slice(1) || 'inicio', { replace: true }));
}

async function init() {
  load();
  try {
    DATA = await loadCatalogs();
  } catch (err) {
    console.error(err);
    $('#main').innerHTML = `<div class="panel" style="margin-top:40px"><h1>No se pudieron cargar las recetas</h1><p class="lead">Abre la aplicación desde la dirección web (no con doble clic en el archivo). Consulta el README para usar un servidor local.</p></div>`;
    return;
  }
  // Limpia selecciones de recetas que ya no existen
  state.selection = state.selection.filter((s) => DATA.recipesById[s.id]);
  renderHome();
  buildEventForm();
  bindEventForm();
  bindCatalog();
  bindModal();
  bindProportions();
  bindResults();
  bindShop();
  bindGlobal();
  go(location.hash.slice(1) || 'inicio', { replace: true });
}

init();

return {  };
})();
})();
