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
| `gocuotas.js` | Muestra las cuotas de GoCuotas en producto y listado. Logos en `img/`. |
| `stock-locales.js` | Botón "Ver stock en locales" en la página de producto (consulta a Hub Mito). |
| `talles.js` | Talle argentino en los botones de talle, globito y carrito (guías Pocket). Al terminar pone la clase `ar-listos` en el body (hoy no se usa: ocultar los botones desde Tiendanube llega tarde y parpadea). Guarda en el navegador qué guía tiene cada producto. |
| `envio-gratis.js` | Etiqueta "Envío gratis" a partir de un precio mínimo (`MINIMO`). |
| `comprar-ahora.js` | Recuadro + botón "Comprar ahora" al pasar el mouse por las tarjetas (PC). |
| `barra-fija.js` | Barra fija "Comprar ahora" abajo en el celular + carrito al 85%. |
| `papanoel.js` | Navidad: Papá Noel en trineo con renos, solo en el inicio. En PC sigue el cursor y deja estrellas (se va a los 35 s y vuelve al mover el mouse); en celular cruza en diagonal cada 20 s. Usa la imagen `papanoel.png` (renos con gorras); si no carga, dibuja la versión en aerosol del código. |

## Cómo agregar algo nuevo

1. Subir el archivo nuevo (Add file > Upload files).
2. En `cargador.js`, agregar el nombre en **PRUEBA**.
3. Entrar a la tienda con `?prueba=1` al final de la dirección y revisar que funcione.
   (Solo lo ve ese navegador. Para salir: `?prueba=0`.)
4. Si está bien, pasarlo de PRUEBA a **ACTIVOS**.

Para cambiar algo que **ya está activo** sin que lo vean los clientes: subir la versión nueva con otro
nombre (ej. `talles-nuevo.js`), anotarla en **REEMPLAZOS** de `cargador.js` (`"talles.js": "talles-nuevo.js"`),
probar con `?prueba=1`, y cuando está bien, pasar su contenido al archivo original, vaciar REEMPLAZOS
y borrar el archivo `-nuevo`.

Los cambios tardan 1 o 2 minutos en publicarse, y hasta 10 minutos en llegar a todos los clientes (caché).

## Reglas

- Nunca subir contraseñas, claves, códigos de recuperación ni datos de clientes: este repositorio es público.
- Cada cambio con una descripción clara ("Envío gratis: mínimo a $170.000").
- Si algo se rompe: en el archivo, **History**, elegir la versión anterior y restaurarla.
