const fs = require("node:fs");
const path = require("node:path");
const { pageFiles, detailFiles, renderPage } = require("./app.js");
const root = path.resolve(__dirname, "..");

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
  mobility: ["Movilidad inteligente y ZBE", "Información sobre movilidad inteligente, zonas de bajas emisiones y control de accesos.", true],
  zbe: ["Movilidad inteligente y ZBE", "Información sobre movilidad inteligente, zonas de bajas emisiones y control de accesos.", true],
  infrastructure: ["Grandes infraestructuras", "Información sobre servicios para grandes infraestructuras.", true],
  technology: ["Tecnologías", "Información sobre tecnología para la movilidad urbana.", true],
  sustainability: ["Sostenibilidad", "Información sobre sostenibilidad y certificaciones de Grupo Setex.", true],
  legal: ["Aviso legal", "Aviso legal en construcción.", true],
  privacy: ["Política de privacidad", "Política de privacidad en construcción.", true],
  cookies: ["Política de cookies", "Política de cookies en construcción.", true],
  dossier: ["Dossier corporativo", "Dossier corporativo en construcción.", true],
  solvencyDocument: ["Memoria de solvencia", "Memoria de solvencia en construcción.", true],
  technologyCatalog: ["Catálogo tecnológico", "Catálogo tecnológico en construcción.", true],
  certificationsDocument: ["Certificaciones ISO", "Certificaciones ISO en construcción.", true]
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
function writePage(file, page, query, title, description) {
  const canonical = baseUrl ? new URL(file === "index.html" ? "./" : page === "zbe" ? pageFiles.mobility : file, baseUrl).href : "";
  const noindex = true;
  if (page === "home" || page === "admin") {
    const template = page === "home" ? "plantillas/inicio.html" : "plantillas/administraciones-publicas.html";
    let html = fs.readFileSync(path.join(root, template), "utf8");
    const metadata = `  <meta name="description" content="${escapeHtml(description)}">\n  <meta name="robots" content="noindex, follow">\n${canonical ? `  <link rel="canonical" href="${escapeHtml(canonical)}">\n` : ""}`;
    html = html.replace("  <title>", `${metadata}  <title>`);
    fs.writeFileSync(path.join(root, file), html);
    return;
  }
  const globeStyles = page === "where" ? '  <link rel="stylesheet" href="https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.css">\n' : "";
  const globeScripts = page === "where" ? `  <script src="https://unpkg.com/maplibre-gl@5.6.1/dist/maplibre-gl.js" defer></script>
  <script src="js/vendor/d3-array.min.js" defer></script>
  <script src="js/vendor/d3-geo.min.js" defer></script>
  <script src="js/vendor/world-countries.js" defer></script>\n` : "";
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#5b7389">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)} | Grupo Setex</title>
${page === "zbe" ? '  <meta http-equiv="refresh" content="0;url=movilidad-inteligente.html">\n' : ""}${noindex ? '  <meta name="robots" content="noindex, follow">\n' : ""}${canonical ? `  <link rel="canonical" href="${escapeHtml(canonical)}">\n` : ""}  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
${globeStyles}  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="css/interiores.css">
  <link rel="stylesheet" href="css/aviso.css">
${globeScripts}  <script src="js/app.js" defer></script>
</head>
<body data-page="${page}">
  <div class="draft-notice">Maqueta de presentación: la información y las cifras son inventadas o están pendientes de validación.</div>
  <div id="app">${renderPage(page, query)}</div>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, file), html);
  if (!noindex && canonical) indexable.push(canonical);
}

for (const [page, file] of Object.entries(pageFiles)) {
  const [title, description] = pages[page];
  writePage(file, page, "", title, description);
}
for (const [type, files] of Object.entries(detailFiles)) {
  for (const [id, file] of Object.entries(files)) {
    const query = new URLSearchParams({ [type === "job" ? "offer" : "id"]: id }).toString();
    const title = type === "case" ? `Caso de éxito: ${id.replace(/-/g, " ")}` : type === "job" ? `Oferta de empleo: ${id.replace(/-/g, " ")}` : `Tecnología: ${id.replace(/-/g, " ")}`;
    writePage(file, type, query, title, "Contenido de ejemplo pendiente de validación.");
  }
}
if (baseUrl) {
  const urls = indexable.map(url => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n");
  fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
console.log(`Generadas ${Object.keys(pageFiles).length + Object.values(detailFiles).reduce((sum, files) => sum + Object.keys(files).length, 0)} páginas HTML${baseUrl ? " y sitemap.xml" : " (sin dominio ni sitemap)"}.`);
