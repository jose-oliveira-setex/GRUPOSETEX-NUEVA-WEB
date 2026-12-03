# Web de Grupo Setex

La web se genera como HTML estático a partir de las plantillas y datos de `js/app.js`. Node.js solo es necesario para generar las páginas; el alojamiento no necesita Node.js.

Los HTML generados permanecen en la raíz para conservar sus direcciones. `css` contiene los estilos, `js` los scripts y las herramientas de generación y prueba, `js/vendor` las bibliotecas y datos del globo, y `assets` las imágenes y demás recursos. `cosas viejas` conserva la web anterior, las entregas originales y los documentos de referencia; no es necesaria para publicar.

Inicio y Administraciones Públicas se generan a partir de `plantillas/inicio.html` y `plantillas/administraciones-publicas.html`, con sus propios estilos y animaciones (`css/inicio.css`, `js/inicio.js`, `css/administraciones.css` y `js/administraciones.js`). `css/maquetas.css` y `js/maquetas.js` contienen ajustes compartidos. Las demás páginas se generan desde `js/app.js`, con `css/styles.css` y `css/interiores.css`; `css/aviso.css` aplica el aviso y el fondo del pie a todas las páginas.

El carrusel de colaboradores del inicio usa nombres de ejemplo. Se desplaza automáticamente, se puede arrastrar con el ratón o recorrer con el teclado y respeta la preferencia de movimiento reducido. Sustituir los ejemplos cuando se confirme la relación de colaboradores.

Los estilos de las páginas interiores y los botones de llamada a la acción siguen la referencia de Inicio. El verde de las maquetas es `#7AB82A` y sus valores hexadecimal y RGB deben mantenerse sincronizados.

El globo de Dónde operamos utiliza MapLibre GL JS y el estilo claro Bright de la instancia pública de OpenFreeMap, con datos de OpenStreetMap, para permitir zoom hasta las calles; necesita conexión a internet y WebGL. Las ubicaciones son aproximadas y de ejemplo. Si la biblioteca, WebGL o el estilo del mapa no están disponibles se muestra el globo local anterior, sin cartografía de calles; si falla la carga de parte de la cartografía aparece un aviso. MapLibre muestra automáticamente las atribuciones del mapa. El navegador solicita los recursos cartográficos a OpenFreeMap y la biblioteca a unpkg; antes de publicar, revisar sus condiciones, privacidad y disponibilidad: la instancia pública permite uso comercial, pero no ofrece garantías de servicio. Conviene servir la web por HTTP o HTTPS.

## Generar y probar

Desde esta carpeta:

```powershell
node js/build.js
node --test js/app.test.js
python -m http.server 8000
```

Abrir `http://localhost:8000/`. Hay que volver a ejecutar `node js/build.js` después de modificar las plantillas o los datos de las páginas. No editar directamente los HTML generados.

Para generar las URL canónicas y el sitemap antes de publicar, usar el dominio definitivo, incluyendo la subcarpeta si corresponde y terminando en `/`:

```powershell
$env:SITE_URL = "https://www.ejemplo.com/"
node js/build.js
```

Publicar los HTML generados, las carpetas `css`, `js` (incluida `js/vendor`), `assets` y `sitemap.xml`; no es necesario publicar `js/build.js`, `js/app.test.js`, las plantillas ni `cosas viejas`. Las maquetas utilizan fuentes y bibliotecas de animación externas; si las bibliotecas no están disponibles, el contenido y la navegación siguen funcionando sin animaciones. No publicar las páginas generadas con el dominio de ejemplo. Sin `SITE_URL`, el generador no crea ni actualiza el sitemap: si existe uno de una generación anterior, hay que regenerarlo con el dominio correcto antes de publicar.

Las URLs con fragmentos de la versión anterior se redirigen mediante JavaScript a las páginas correspondientes. Si esas URLs ya se publicaron, comprobar también la migración en el alojamiento definitivo.

ZBE y movilidad inteligente comparten `movilidad-inteligente.html`; la dirección anterior `zonas-bajas-emisiones.html` redirige a esa página. Las seis tecnologías tienen páginas de detalle con contenido pendiente de validación. La presencia en Costa Rica no incluye ciudad ni servicios hasta que se confirmen. Los enlaces al dosier llevan a la página de contenido pendiente hasta disponer del documento.

## Pendiente antes de publicar

- Validar y sustituir todos los textos, cifras, ubicaciones, ofertas, imágenes y casos de ejemplo; también los datos de contacto.
- Recibir de los departamentos el listado de servicios, ubicaciones y características de aparcamientos, cifras, casos, certificaciones, documentación, partners y contenidos definitivos. Confirmar si se presta el servicio ZBE. Las cifras mostradas son ejemplos inventados; las páginas de documentación y legales están en construcción.
- Conectar y probar los formularios con un servicio adecuado, incluida la protección de datos. Actualmente no envían información.
- Completar los documentos y enlaces pendientes. Toda la maqueta lleva `noindex` y no se incluye en el sitemap; revisar `js/build.js` únicamente después de validar el contenido y autorizar la publicación. Retirar también el aviso fijo de demostración.
- Configurar el dominio, HTTPS, página 404 y redirecciones en el proveedor de alojamiento. Generar el sitemap con la URL definitiva y enviarlo a Search Console.
- Verificar indexación, accesibilidad y rendimiento en el entorno de producción.
