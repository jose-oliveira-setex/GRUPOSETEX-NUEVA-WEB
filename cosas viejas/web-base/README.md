# Web de Grupo Setex

La web se genera como HTML estático a partir de las plantillas y datos de `app.js`. Node.js solo es necesario para generar las páginas; el alojamiento no necesita Node.js.

Los archivos HTML, JavaScript y CSS están en esta carpeta; `assets` contiene los recursos de la web y `referencias` reúne las pantallas, documentos y archivo originales. Los materiales de referencia no son necesarios para publicar la web.

Los colores corporativos de referencia son verde `#76B729`, azul `#5B7389` y amarillo `#F0E40B`. Los acentos verdes se definen en `styles.css`; sus valores hexadecimal y RGB deben mantenerse sincronizados. Los botones verdes usan texto oscuro para asegurar la legibilidad.

## Generar y probar

Desde esta carpeta:

```powershell
node build.js
node --test app.test.js
python -m http.server 8000
```

Abrir `http://localhost:8000/`. Hay que volver a ejecutar `node build.js` después de modificar las plantillas o los datos de las páginas. No editar directamente los HTML generados.

Para generar las URL canónicas y el sitemap antes de publicar, usar el dominio definitivo, incluyendo la subcarpeta si corresponde y terminando en `/`:

```powershell
$env:SITE_URL = "https://www.ejemplo.com/"
node build.js
```

Publicar los HTML generados, `app.js`, `styles.css`, `assets` y `sitemap.xml`. No publicar las páginas generadas con el dominio de ejemplo. Sin `SITE_URL`, el generador no crea ni actualiza el sitemap: si existe uno de una generación anterior, hay que regenerarlo con el dominio correcto antes de publicar.

Las URLs con fragmentos de la versión anterior se redirigen mediante JavaScript a las páginas correspondientes. Si esas URLs ya se publicaron, comprobar también la migración en el alojamiento definitivo.

## Pendiente antes de publicar

- Validar y sustituir todos los textos, cifras, ubicaciones, ofertas, imágenes y casos de ejemplo; también los datos de contacto.
- Conectar y probar los formularios con un servicio adecuado, incluida la protección de datos. Actualmente no envían información.
- Completar los documentos y enlaces pendientes. Las páginas incompletas o basadas en ejemplos llevan `noindex`; retirarlo en `build.js` solo después de validar su contenido.
- Configurar el dominio, HTTPS, página 404 y redirecciones en el proveedor de alojamiento. Generar el sitemap con la URL definitiva y enviarlo a Search Console.
- Verificar indexación, accesibilidad y rendimiento en el entorno de producción.
