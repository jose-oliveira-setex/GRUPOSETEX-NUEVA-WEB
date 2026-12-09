const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { routeUrl, renderPage, pageFiles, detailFiles, createGlobeRotation } = require("./app.js");
const root = path.resolve(__dirname, "..");

test("las rutas internas conservan secciones y parámetros sin usar fragmentos de aplicación", () => {
  assert.equal(routeUrl("admin/certificaciones"), "administraciones-publicas.html#certificaciones");
  assert.equal(routeUrl("contact?profile=suppliers"), "contacto.html?profile=suppliers");
  assert.equal(routeUrl("case?id=vigo-grua"), "caso-vigo-grua.html");
  assert.throws(() => routeUrl("case?id=desconocido"), /Ruta desconocida/);
});

test("las páginas renderizadas incluyen contenido y enlaces sin JavaScript", () => {
  const html = renderPage("parkings");
  assert.match(html, /<h1>Aparcamientos<\/h1>/);
  assert.match(html, /Aparcamientos públicos/);
  assert.match(html, /href="usuarios\.html\?service=parking"/);
  assert.doesNotMatch(html, /href="#\//);
});

test("las variantes de usuarios y contacto respetan sus parámetros", () => {
  assert.match(renderPage("user", "service=tow"), /Vigo · Servicio grúa Vigo/);
  assert.match(renderPage("contact", "profile=suppliers"), /<option value="suppliers" selected>/);
});

test("las páginas interiores comparten la navegación y el pie de las maquetas", () => {
  for (const page of ["about", "parkings", "user", "contact", "legal"]) {
    const html = renderPage(page);
    assert.match(html, /href="estacionamiento-regulado\.html"/, page);
    assert.match(html, /href="tecnologias\.html">Tecnologías<\/a>/, page);
    assert.match(html, /Usuario de los servicios/, page);
    assert.match(html, /Colaboraciones y alianzas/, page);
    assert.match(html, /class="footer-legal"/, page);
    assert.match(html, /href="politica-privacidad\.html"/, page);
  }
});

test("las páginas utilizan el logotipo completo adecuado a cada fondo", () => {
  const home = fs.readFileSync(path.join(root, "plantillas", "inicio.html"), "utf8");
  const admin = fs.readFileSync(path.join(root, "plantillas", "administraciones-publicas.html"), "utf8");
  assert.match(home, /class="brand-logo"[^>]*>\s*<img src="assets\/logo-letras-blancas\.png"/);
  assert.match(home, /class="brand-logo footer-logo"[^>]*>\s*<img src="assets\/logo-letras-setex\.png"/);
  assert.equal((admin.match(/src="assets\/logo-letras-setex\.png"/g) || []).length, 2);
  const interior = renderPage("parkings");
  assert.equal((interior.match(/src="assets\/logo-letras-setex\.png"/g) || []).length, 2);
  for (const html of [home, admin, interior]) assert.doesNotMatch(html, /setex-logo-mark\.png/);
});

test("el inicio omite las secciones retiradas y muestra ocho distintivos de prueba", () => {
  const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(home, /solutions-pinned|partners-banner-section|Confían\s*<\/span>/);
  assert.equal((home.match(/class="footer-certification-image"/g) || []).length, 8);
  assert.match(home, /cert-demo-iso-9001\.svg/);
  assert.match(home, /cert-demo-ens-high\.svg/);
  const interior = renderPage("parkings");
  assert.equal((interior.match(/class="footer-certification-image"/g) || []).length, 8);
  for (const asset of [
    "cert-demo-iso-9001.svg",
    "cert-demo-iso-14001.svg",
    "cert-demo-iso-45001.svg",
    "cert-demo-iso-27001.svg",
    "cert-demo-iso-50001.svg",
    "cert-demo-iso-39001.svg",
    "cert-demo-ens-medium.svg",
    "cert-demo-ens-high.svg"
  ]) {
    assert.ok(fs.existsSync(path.join(root, "assets", asset)), asset);
  }
});

test("las tecnologías tienen sus seis páginas de detalle y aparecen en los servicios", () => {
  const names = ["CRD", "FOTOGRUA", "ARKI", "GESTORA", "CORESETEX PLUS", "GESTDEPOSITO"];
  for (const page of ["technology", "ora", "tow"]) {
    const html = renderPage(page);
    for (const name of names) assert.ok(html.includes(name), `${page}: ${name}`);
    if (page === "technology") for (const file of Object.values(detailFiles.tech)) assert.ok(html.includes(`href="${file}"`), `${page}: ${file}`);
    else {
      assert.ok(html.includes('href="tecnologias.html"'), page);
      for (const file of Object.values(detailFiles.tech)) assert.ok(!html.includes(`href="${file}"`), `${page}: ${file}`);
    }
  }
  for (const id of Object.keys(detailFiles.tech)) {
    assert.match(renderPage("tech", `id=${id}`), /pendiente de validación/);
  }
  assert.throws(() => renderPage("tech", "id=desconocido"), /Tecnología desconocida/);
});

test("las páginas de marcador no repiten el bloque de imagen", () => {
  const html = renderPage("infrastructure");
  assert.match(html, /Áreas de trabajo/);
  assert.doesNotMatch(html, /sample-page-image/);
});

test("usuarios solo muestra el portal y Costa Rica no aparece como municipio español", () => {
  for (const page of ["user", "userTow", "userParking"]) {
    const html = renderPage(page);
    assert.match(html, /Portal del servicio/);
    assert.doesNotMatch(html, /Ampliar información/);
  }
  const wherePages = [renderPage("where"), fs.readFileSync(path.join(root, "donde-operamos.html"), "utf8")];
  for (const where of wherePages) {
    assert.doesNotMatch(where, /PRESENCIA SETEX|Servicios urbanos representados/);
    assert.doesNotMatch(where, /href="#internacional"|id="internacional"/);
  }
  assert.doesNotMatch(renderPage("user"), /Costa Rica/);
});

test("los casos de experiencia alternan su presentación", () => {
  for (const page of ["ora", "tow", "parkings"]) {
    const html = renderPage(page);
    assert.equal((html.match(/class="two-col experience-row/g) || []).length, 3, page);
    assert.match(html, /experience-row image-first/, page);
  }
});

test("las páginas interiores usan la llamada a contacto y el globo detallado", () => {
  const html = renderPage("parkings");
  assert.match(html, /class="cta-band"/);
  assert.match(html, /<span>Contáctanos<\/span><span class="arrow"/);
  const where = renderPage("where");
  assert.match(where, /id="detailed-globe"/);
  assert.match(where, /Pausar rotación/);
  assert.match(where, /puntos mostrados son ejemplos aproximados/);
});

test("el mapa detallado usa OpenFreeMap y conserva la atribución de MapLibre", () => {
  const source = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
  assert.match(source, /style: "https:\/\/tiles\.openfreemap\.org\/styles\/bright"/);
  assert.doesNotMatch(source, /tile\.openstreetmap\.org/);
  assert.doesNotMatch(source, /attributionControl:\s*false/);
});

test("la rotación espera tres segundos tras la interacción y respeta la pausa y el zoom", t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let globalView = true;
  const rotation = createGlobeRotation(false, () => globalView, () => {});
  rotation.begin();
  t.mock.timers.tick(4000);
  assert.equal(rotation.isRotating(), false);
  rotation.end();
  t.mock.timers.tick(2999);
  assert.equal(rotation.isRotating(), false);
  t.mock.timers.tick(1);
  assert.equal(rotation.isRotating(), true);
  rotation.toggle();
  rotation.begin();
  rotation.end();
  t.mock.timers.tick(3000);
  assert.equal(rotation.isRotating(), false);
  rotation.toggle();
  rotation.begin();
  globalView = false;
  rotation.end();
  t.mock.timers.tick(3000);
  assert.equal(rotation.isRotating(), false);
  globalView = true;
  rotation.begin();
  rotation.end();
  t.mock.timers.tick(3000);
  assert.equal(rotation.isRotating(), true);
  rotation.dispose();

  const reduced = createGlobeRotation(true, () => true, () => {});
  reduced.begin();
  reduced.end();
  t.mock.timers.tick(3000);
  assert.equal(reduced.isRotating(), false);
  reduced.dispose();
});

test("las maquetas enlazan a archivos y secciones existentes", () => {
  for (const template of ["inicio.html", "administraciones-publicas.html"]) {
    const html = fs.readFileSync(path.join(root, "plantillas", template), "utf8");
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (/^(https?:|mailto:)/.test(href) || href === "#") continue;
      const [file, fragment] = href.split("#");
      if (file) assert.ok(fs.existsSync(path.join(root, file.split("?")[0])), `${template}: ${href}`);
      if (!file && fragment) assert.ok(html.includes(`id="${fragment}"`), `${template}: ${href}`);
    }
  }
});

test("las cifras de ejemplo y los documentos pendientes están identificados", () => {
  const home = fs.readFileSync(path.join(root, "plantillas", "inicio.html"), "utf8");
  const admin = fs.readFileSync(path.join(root, "plantillas", "administraciones-publicas.html"), "utf8");
  assert.match(home, /Relación de colaboradores pendiente/);
  assert.match(home, /class="partners-marquee-wrapper" tabindex="0"/);
  assert.match(home, /class="partners-marquee-group" aria-hidden="true"/);
  assert.match(home, /Ejemplos ilustrativos de nuestra capacidad/);
  assert.match(admin, /data-target="4000000"/);
  assert.match(admin, /Los documentos están pendientes de recibir y validar/);
  assert.match(admin, /href="dossier-corporativo\.html"/);
  assert.match(renderPage("dossier"), /Página en construcción/);
  assert.match(renderPage("legal"), /Página en construcción/);
});

test("todas las páginas generadas identifican la maqueta y evitan su indexación", () => {
  const files = [...Object.values(pageFiles), ...Object.values(detailFiles).flatMap(group => Object.values(group))];
  for (const file of files) {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    assert.match(html, /class="draft-notice"/, file);
    assert.match(html, /<meta name="robots" content="noindex, follow">/, file);
  }
});

test("todas las páginas interiores generadas incluyen el estilo y la navegación comunes", () => {
  const files = [...Object.entries(pageFiles).filter(([page]) => page !== "home" && page !== "admin").map(([, file]) => file), ...Object.values(detailFiles).flatMap(group => Object.values(group))];
  for (const file of files) {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    assert.match(html, /href="css\/interiores\.css"/, file);
    assert.match(html, /Usuario de los servicios/, file);
    assert.doesNotMatch(html, /movilidad-inteligente\.html/, file);
    assert.match(html, /class="footer-legal"/, file);
  }
});

test("los recursos locales de las páginas y los estilos existen en sus nuevas rutas", () => {
  const files = [...Object.values(pageFiles), ...Object.values(detailFiles).flatMap(group => Object.values(group))];
  for (const file of files) {
    const html = fs.readFileSync(path.join(root, file), "utf8");
    for (const [tag] of html.matchAll(/<(?:link|script|img|source)\b[^>]*>/gi)) {
      const match = tag.match(/\b(?:href|src)="([^"]+)"/i);
      if (!match || /^(?:https?:|data:|\/\/)/i.test(match[1])) continue;
      assert.ok(fs.existsSync(path.resolve(root, match[1].split(/[?#]/)[0])), `${file}: ${match[1]}`);
    }
  }
  for (const file of fs.readdirSync(path.join(root, "css")).filter(name => name.endsWith(".css"))) {
    const css = fs.readFileSync(path.join(root, "css", file), "utf8");
    for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
      if (/^(?:https?:|data:|\/\/|#)/i.test(url)) continue;
      assert.ok(fs.existsSync(path.resolve(root, "css", url.trim().split(/[?#]/)[0])), `${file}: ${url}`);
    }
  }
});
