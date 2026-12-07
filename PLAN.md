# TriRig Chile: plan

Sitio del distribuidor de TriRig en Chile (tririg.com es la marca original, en EE. UU.). TriRig hace componentes aero para triatlón y contrarreloj: hidratación entre los brazos (BTA) y detrás del sillín (Beta System), apoyabrazos Scoops, manubrio Alpha Prime, potencia Sigma, frenos Omega, portacaramagiolas Kappa y accesorios. Lo que no está resuelto aparece en "Pendientes".

## 1. Problema y para quién

- **Quién compra:** triatletas y ciclistas de contrarreloj en Chile, desde quienes preparan su primer 70.3 hasta quienes van por un Ironman. Llegan desde Instagram, WhatsApp y grupos de entrenamiento, o sea, mayoritariamente desde el celular.
- **El dolor:** hoy hay que comprar en tririg.com en dólares, pagar envío internacional e impuestos, y adivinar qué piezas son compatibles con tu bici. Sin nadie en Chile a quien preguntar.
- **Lo que ofrece el sitio:** el catálogo oficial explicado en español, una forma visual de entender **dónde va cada pieza en la bici** ("Arma tu bici") y una lista para cotizar en pesos con despacho en Chile.

## 2. Riesgos que cambian el diseño

| # | Riesgo | Cómo lo rodea el diseño hoy |
|---|---|---|
| R1 | Precios en pesos, stock y tiempos de entrega no están definidos. | No se muestra ningún monto: "Precio por confirmar". Una prueba automática falla si aparece un precio en pesos. |
| R2 | Pagos: falta elegir pasarela (Webpay, Mercado Pago, Flow…) y abrir cuenta de comercio. | No hay carro de pago. Hay "Tu lista": se arma, se copia y se manda para cotizar. |
| R3 | Ley 19.496 del Consumidor: compras a distancia (retracto, garantía legal, información de despacho). Las políticas de TriRig EE. UU. (30 días de devolución, 1 año de garantía) no se trasladan solas a Chile. | Las políticas de Chile quedan pendientes, a redactar con el distribuidor y revisar con un abogado antes de vender en línea. |
| R4 | Uso de marca: el usuario confirmó que son distribuidores. | Se usan el nombre, el logo y las fotos oficiales. Falta el kit de marca (logo en alta, fotos) para alojarlo en el sitio en vez de enlazarlo desde tririg.com. |
| R5 | Afirmaciones técnicas (watts ahorrados, pesos, compatibilidades). | Solo se dice lo que TriRig publica, y cuando es una cifra de rendimiento se atribuye ("según TriRig…"). Compatibilidad de Super-X por modelo de bici, tal como la vende TriRig. |
| R6 | Portada y "Cinco zonas" usan material oficial de TriRig (video de lanzamiento del Beta System y foto de la bici armada) enlazado desde su tienda; la banda "Cómo comprar" aún usa un clip gratuito de Mixkit. | Funciona, pero depende de que TriRig no cambie esos archivos. Con el kit de marca, alojarlos en el proyecto. |
| R6b | El único video oficial nativo (no YouTube) de TriRig es el del Beta System, de 7 s. La portada lo usa completo y sincroniza los textos con sus dos tomas. Los videos largos de TriRig (Kona, Queen K) solo están en YouTube, y como fondo mostraban la interfaz de YouTube: se descartaron. | Pedirle a TriRig los archivos originales de sus videos (Kona '26, Scoops EVO, Kappa Bullet) para sumar más escenas a la portada, alojadas en el sitio. |
| R7 | Reseñas: TriRig tiene reseñas reales en su tienda de EE. UU. | No se copian como si fueran de Chile. Se agregarán reseñas de clientes chilenos cuando existan. |

## 3. Identidad

- **Marca:** logo oficial TriRig + "Chile" en la tipografía del sitio (no imitamos el logo).
- **Paleta "Carbono + Señal":** base carbono (#0E1311, nunca negro puro), tiza (#F1EFE6), y un solo acento lima de alta visibilidad (#D4FF3A) para lo que se toca. Fotos de producto sobre vitrina blanca, como las publica TriRig.
- Alternativas para comparar sobre el mismo sitio: `?tema=arcilla`, `?tema=alpino`, `?tema=velodromo` (`?tema=carbono` vuelve a la original).
- **Tipografía:** Archivo, ancha y en 800 para títulos (combina con el logo itálico y ancho de TriRig), normal para texto.

## 4. Milestones

- **M1 (este):** sitio navegable. Pantalla de carga con el logo, portada con videos que cuentan el triatlón en tres tiempos (Sales del agua → Te pones aero → Y llegas entero a correr) con las distancias Ironman, lanzamiento Beta System, "Cinco zonas, un solo sistema" (la bici se ilumina por zonas al bajar), destacados, cómo cotizar, categorías, tienda con filtros, ficha con fotos y versiones, "Arma tu bici" con puntos tocables y lista para cotizar. Celular tipo app (barra inferior).
- **M2:** precios en pesos, stock y canal de contacto (WhatsApp/correo) para que la lista se envíe directo. Kit de marca alojado en el sitio. Repositorio y publicación en Vercel.
- **M3:** pagos reales con la pasarela elegida, despacho, correos de confirmación, políticas legales revisadas.
- **M4:** asesoría de posición / compatibilidad (agenda) y reseñas de clientes en Chile.

## 5. Pendientes explícitos

1. Lista de precios en CLP, stock y tiempos de entrega.
2. ~~WhatsApp~~ listo: la lista se envía al +56 9 8818 6974 (lib/contact.ts) con el mensaje ya escrito. Falta correo, Instagram y dirección si hay tienda física.
3. Kit de marca de TriRig (logo, fotos, videos) para alojarlo en el sitio.
4. Políticas de cambios, garantía y despacho en Chile, con revisión de abogado.
5. Pasarela de pago y cuenta de comercio.
6. Repositorio en GitHub y proyecto en Vercel (pedir confirmación antes de crearlos).
7. Dominio (.cl) y revisión en INAPI.
8. Probar en iPhone y Android reales, y dentro de Instagram.
