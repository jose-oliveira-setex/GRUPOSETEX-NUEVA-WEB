const test = require("node:test");
const assert = require("node:assert/strict");
const { routeUrl, renderPage } = require("./app.js");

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
