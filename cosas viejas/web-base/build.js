const fs = require("node:fs");
const { pageFiles, detailFiles, renderPage } = require("./app.js");

const pages = {
  home: ["Movilidad urbana y estacionamiento", "Soluciones de movilidad, estacionamiento y gestión urbana para administraciones públicas y grandes infraestructuras."],
  about: ["Quiénes somos", "Conoce la trayectoria, las personas y la experiencia de Grupo Setex en movilidad y servicios urbanos."],
  admin: ["Soluciones para administraciones públicas", "Servicios de movilidad, estacionamiento y gestión urbana para ayuntamientos y administraciones públicas."],
  contact: ["Contacto", "Contacta con Grupo Setex para consultas sobre servicios, colaboración y empleo."],
  parking: ["Parking Miguel Hernández", "Información de ubicación y características del Parking Miguel Hernández en Madrid.", true],
  where: ["Dónde operamos", "Consulta las ubicaciones de muestra de los servicios de movilidad y estacionamiento de Grupo Setex.", true],
  jobs: ["Empleo", "Conoce la cultura de Grupo Setex y consulta las oportunidades de empleo disponibles.", true],
  ora: ["Estacionamiento regulado", "Gestión integral del estacionamiento regulado en vía pública y servicios de atención al usuario."],
  parkings: ["Gestión de aparcamientos", "Operación y gestión de aparcamientos públicos y privados para ciudades y grandes infraestructuras."],
  tow: ["Grúa municipal y depósitos", "Servicios de retirada, traslado y custodia de vehículos para administraciones públicas."],
  suppliers: ["Proveedores y colaboradores", "Información para proveedores y colaboradores tecnológicos de Grupo Setex."],
  user: ["Servicios para usuarios", "Consulta los servicios de estacionamiento, aparcamiento y grúa por municipio.", true],
  userTow: ["Usuarios de grúa municipal", "Consulta información sobre servicios de grúa municipal y depósitos.", true],
  userParking: ["Usuarios de aparcamientos", "Consulta ubicaciones e información básica de aparcamientos.", true],
  mobility: ["Movilidad inteligente", "Información sobre movilidad inteligente de Grupo Setex.", true],
  zbe: ["Zonas de bajas emisiones", "Información sobre zonas de bajas emisiones y control de accesos.", true],
  infrastructure: ["Grandes infraestructuras", "Información sobre servicios para grandes infraestructuras.", true],
  technology: ["Tecnología", "Información sobre tecnología para la movilidad urbana.", true],
  sustainability: ["Sostenibilidad", "Información sobre sostenibilidad y certificaciones de Grupo Setex.", true]
};

const siteUrl = process.env.SITE_URL;
let baseUrl;
if (siteUrl) {
  baseUrl = new URL(siteUrl);
  if (!["http:", "https:"].includes(baseUrl.protocol) || baseUrl.search || baseUrl.hash || !baseUrl.pathname.endsWith("/")) {
    throw new Error("SITE_URL debe ser una URL HTTP(S) absoluta, sin parámetros ni fragmento, y terminar en /.");
  }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

const indexable = [];
function writePage(file, page, query, title, description, noindex) {
  const canonical = baseUrl ? new URL(file === "index.html" ? "./" : file, baseUrl).href : "";
  const globeScripts = page === "where" ? `  <script src="assets/d3-array.min.js" defer></script>
  <script src="assets/d3-geo.min.js" defer></script>
  <script src="assets/world-countries.js" defer></script>\n` : "";
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#5b7389">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)} | Grupo Setex</title>
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : ""}${canonical ? `  <link rel="canonical" href="${escapeHtml(canonical)}">\n` : ""}  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
${globeScripts}  <script src="app.js" defer></script>
</head>
<body data-page="${page}">
  <div id="app">${renderPage(page, query)}</div>
</body>
</html>
`;
  fs.writeFileSync(file, html);
  if (!noindex && canonical) indexable.push(canonical);
}

for (const [page, file] of Object.entries(pageFiles)) {
  const [title, description, noindex = false] = pages[page];
  writePage(file, page, "", title, description, noindex);
}
for (const [type, files] of Object.entries(detailFiles)) {
  for (const [id, file] of Object.entries(files)) {
    const query = new URLSearchParams({ [type === "case" ? "id" : "offer"]: id }).toString();
    const title = type === "case" ? `Caso de éxito: ${id.replace(/-/g, " ")}` : `Oferta de empleo: ${id.replace(/-/g, " ")}`;
    writePage(file, type, query, title, "Contenido de ejemplo pendiente de validación.", true);
  }
}
if (baseUrl) {
  const urls = indexable.map(url => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n");
  fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
console.log(`Generadas ${Object.keys(pageFiles).length + Object.values(detailFiles).reduce((sum, files) => sum + Object.keys(files).length, 0)} páginas HTML${baseUrl ? " y sitemap.xml" : " (sin dominio ni sitemap)"}.`);
