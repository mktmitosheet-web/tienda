# Scripts de la tienda online (Indonesiashop)

Código que agrega funciones a la tienda de Tiendanube (tema Cali).
Se publica con GitHub Pages en `https://mktmitosheet-web.github.io/tienda/`.

En Tiendanube (Configuración > Códigos externos > Códigos de tracking para la tienda)
solo queda esta línea, que carga todo lo demás:

```html
<script src="https://mktmitosheet-web.github.io/tienda/cargador.js"></script>
```

## Archivos

| Archivo | Qué hace |
|---|---|
| `cargador.js` | Lista de qué scripts se cargan (ACTIVOS) y cuáles solo en modo prueba (PRUEBA). |
| `gocuotas.js` | Muestra las cuotas de GoCuotas en producto, listado y en la ventana de medios de pago. La cantidad es `CUOTAS` (6 desde 29/12/2026), aunque GOcuotas informe otra. Si cambia, cambiarla también en `cuotas-carrito.js`, `lo-mas-vendido.js`, `looks-active-nuevo.js` y `looks.js`. Logos en `img/`. |
| `stock-locales-v2.js` | **Activo desde 21/12/2026.** Botón "Ver stock en locales" en la página de producto (consulta a Hub Mito), con recuadro de borde e ícono rojo para que se note. Los cambios del stock en locales se hacen en este archivo. |
| `stock-locales.js` | Versión anterior (botón entre dos rayitas). Ya no se carga; queda por si hay que volver atrás. |
| `talles.js` | Talle argentino en los botones de talle (todos iguales, el elegido en negro), globito con US/UK/EUR/CM según la guía, y carrito (guías Pocket). Trae en `MAPA` una copia de qué guía tiene cada producto. **Excepción: no se carga con `cargador.js`, va pegado en Tiendanube** (ver abajo). Guarda en el navegador qué guía tiene cada producto. |
| `talles-tiendanube.css` | Forma de los botones de talle desde que abre la página, para que no salten. **Va pegado al final del CSS del diseño de Tiendanube**, no se carga con `cargador.js`. Si se cambian tamaños en `talles.js`, cambiar también acá y volver a pegar los dos. |
| `talles-prueba.js` | Ya no se usa (fue la prueba del 29/12/2026). Se puede borrar. |
| `sin-salto-talle.js` | En computadora, al elegir un talle la página ya no sube sola hasta la foto (lo hacía el tema). Al elegir un color sigue yendo a la foto de ese color. Activo desde 29/12/2026. |
| `envio-gratis.js` | Etiqueta "Envío gratis" a partir de un precio mínimo (`MINIMO`). |
| `comprar-ahora.js` | Recuadro + botón "Comprar ahora" al pasar el mouse por las tarjetas (PC). |
| `barra-fija.js` | Barra fija "Comprar ahora" abajo en el celular (botón rojo desde 21/12/2026) + carrito al 85%. |
| `lo-mas-vendido.js` | Botón rojo "LO MÁS VENDIDO" abajo a la izquierda (solo en la home) que abre una hoja con 5 productos TOP 1-5. Los productos se cambian en `PRODUCTOS`; precio y stock se leen de la tienda al tocar el botón y los que no tienen stock se ocultan solos. En celular se desliza (con puntitos). |
| `galeria-miniaturas.js` | En el celular, en la página de producto: tira de miniaturas debajo de la foto (en lugar del "‹ 1 / 5 ›") y la foto a todo el ancho, sin la siguiente asomando. **Excepción, igual que `talles.js`: no se carga con `cargador.js`, va pegado en Tiendanube** (desde el 12/12/2026) para que aparezca antes. |
| `bolsas-regalo.js` | En el carrito (panel lateral y página del carrito), debajo de los productos: sección "¿Es para regalo?" (diseño sobrio, sin recuadro de color; frizelina con su foto, papel con un dibujo) con bolsa de papel (gratis), con cantidad a elección. La bolsa de friselina ($1.000) está desactivada por falta de stock desde 24/12/2026. Las bolsas son productos de Tiendanube: sus IDs se cargan en `BOLSAS`; si no hay IDs, no aparece nada. Activo desde 17/12/2026. |
| `envio-barra.js` | En el carrito (panel lateral y página del carrito), arriba de los productos: "Te faltan $X para el envío gratis" con una barrita que se llena; al llegar, "¡Ya tenés envío gratis!" en verde. Abajo, una línea con el mínimo de Córdoba Capital. Mínimos en `MINIMO` (igual que en `envio-gratis.js`) y `MINIMO_CORDOBA`. Activo desde 17/12/2026. |
| `retiro-compacto.js` | En el carrito, al poner el código postal: los locales de retiro quedan en una línea cada uno con nombre corto, la fecha de retiro una sola vez bajo el título "Retiro gratis en un local de Indonesia", y los horarios solo en el local elegido. Saca el cartel "¡Elegí GoCuota!" de entre los envíos. No cambia precios ni opciones. Activo desde 17/12/2026. |
| `remeras-4x3.js` | En el carrito, arriba de los productos: aviso de la promo "Llevá 4 y pagá 3" según cuántas remeras de la promo hay ("Sumá 1 remera más y te la llevás gratis", "¡Promo 4x3 aplicada!"). Qué remeras entran lo lee del cartel de promo de cada producto en Tiendanube. Link en `CATEGORIA`. Activo desde 17/12/2026. |
| `cuotas-carrito.js` | Debajo del total del carrito: logo GO + "o 6 cuotas sin interés de $X con débito". Cuotas en `CUOTAS` (igual que en `gocuotas.js`). Activo desde 17/12/2026. |
| `nombre-limpio-marcas.js` | Muestra el nombre corto de la marca en el título grande y en el camino ("Inicio > ...") de 20 categorías, también en las fichas. Marca nueva: sumar una línea en `N` con el link y el nombre. Activo desde 31/12/2026. |
| `reyes-magos.js` | Reyes: los Reyes Magos en camello (con gorras Zimith), solo en el inicio. En PC siguen el cursor y dejan estrellas (se van a los 35 s y vuelven al mover el mouse); en celular cruzan en diagonal cada 20 s. Usa la imagen `reyes-magos.png`; si no carga, dibuja la misma caravana desde el código. **Sacar de ACTIVOS después del 6 de enero de 2027.** |
| `papanoel.js` | (Apagado desde el 26/12/2026, reemplazado por `reyes-magos.js`) Navidad: Papá Noel en trineo con renos, solo en el inicio. En PC sigue el cursor y deja estrellas (se va a los 35 s y vuelve al mover el mouse); en celular cruza en diagonal cada 20 s. Usa la imagen `papanoel.png` (renos con gorras); si no carga, dibuja la versión en aerosol del código. |
| `ocultar-shop-the-look.js` | Oculta en el inicio la sección de la app Shop the Look (appsnube). La página `/shop-the-look/` sigue funcionando porque la usan los botones de la landing Active. Para volver a mostrarla, sacarlo de ACTIVOS. Activo desde 28/12/2026. |
| `looks-active.js` | **Reemplazado por `looks-active-nuevo.js` desde 28/12/2026.** Queda por si hay que volver atrás. Looks de Captain Fin Active (foto + prendas, total y cuotas) en el inicio, arriba de "NEW IN", y en `/activewear/`, debajo del video de la landing (la landing, en Vercel, deja el hueco cuando la tienda se lo pide; si no responde, van arriba). Al tocar un look se eligen los talles y va todo junto al carrito. Precio, talles y stock se leen de la tienda; si se agota la remera o el short, el look se oculta solo. Los looks se cambian en `LOOKS`; cuotas en `CUOTAS` (igual que en `gocuotas.js`) y envío gratis en `ENVIO_GRATIS` (igual que en `envio-gratis.js`). Fotos en `img/looks-active/`. Activo desde 28/12/2026. |
| `looks-active-nuevo.js` | **Activo desde 28/12/2026 (home nueva, opción A).** Versión nueva de `looks-active.js`: suma "Armá tu look" (4 looks de varias marcas, solo en el inicio), formato corto con botón COMPRAR LOOK, y en el panel se elige también el color. Cambia los looks de `/activewear/`. Looks en `ARMA` y `ACTIVE`, prendas en `PRENDAS`. Fotos y logos en `img/looks-home/`. |
| `home-nueva.js` | **Activo desde 28/12/2026 (home nueva, opción A).** Orden y aspecto del inicio: beneficios, categorías, banners, New in, Renová tus remeras y deportes. Usa las secciones que ya existen en Tiendanube. Los banners 5x4 boxers y 4x3 kids se arman en `PROMOS`, con fotos de `img/promos/`. |
| `barra-pie.js` | **Activo desde 28/12/2026 (home nueva, opción A).** En todas las páginas: pie negro (`PIE`). No toca la barra de arriba ni el menú. |
| `looks.js` | Navidad: looks armados (foto del modelo + 4 prendas con precio y stock reales) dentro de la tienda, en lugar del inicio. Solo aparece con `?look=paths`, `?look=arken` o `?look=arty` al final de la dirección; sin eso no hace nada. Fotos en `img/looks/`. Lo usan los botones del email de Navidad (Perfit). Activo desde 17/12/2026. |

## Cómo agregar algo nuevo

1. Subir el archivo nuevo (Add file > Upload files).
2. En `cargador.js`, agregar el nombre en **PRUEBA**.
3. Entrar a la tienda con `?prueba=1` al final de la dirección y revisar que funcione.
   (Solo lo ve ese navegador. Para salir: `?prueba=0`.)
4. Si está bien, pasarlo de PRUEBA a **ACTIVOS**.

Para cambiar algo que **ya está activo** sin que lo vean los clientes: subir la versión nueva con otro
nombre (ej. `envio-gratis-nuevo.js`), anotarla en **REEMPLAZOS** de `cargador.js` (`"envio-gratis.js": "envio-gratis-nuevo.js"`),
probar con `?prueba=1`, y cuando está bien, pasar su contenido al archivo original, vaciar REEMPLAZOS
y borrar el archivo `-nuevo`.

Los cambios tardan 1 o 2 minutos en publicarse, y hasta 10 minutos en llegar a todos los clientes (caché).

### Las excepciones: `talles.js` y `galeria-miniaturas.js`
Van pegados completos en Tiendanube (Códigos externos > "Códigos de tracking para la tienda"), cada uno dentro de
una etiqueta script, antes de la línea de `cargador.js` (primero talles, después la galería). Así corren apenas
se lee la página, sin esperar descargas, y aparecen unas décimas antes (si se cargan desde GitHub se ve el salto
de "3.5" a "36 AR" y el cambio de la galería).
- Los archivos de acá son el original: se cambian acá y después se vuelven a pegar enteros en Tiendanube.
- No puede contener la palabra de cierre de script ni comentarios HTML, porque cortaría el campo.
- Si se carga dos veces (por ejemplo, alguien lo vuelve a poner en ACTIVOS), la segunda no hace nada.
- Tiendanube tarda hasta ~10 minutos en mostrar en la tienda lo que se guarda en ese campo.

## Reglas

- Nunca subir contraseñas, claves, códigos de recuperación ni datos de clientes: este repositorio es público.
- Cada cambio con una descripción clara ("Envío gratis: mínimo a $170.000").
- Si algo se rompe: en el archivo, **History**, elegir la versión anterior y restaurarla.
