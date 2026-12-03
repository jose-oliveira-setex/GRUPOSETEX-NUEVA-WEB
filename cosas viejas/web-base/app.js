const routes = {
  home: "Inicio",
  about: "Quiénes somos",
  admin: "Soy una administración pública",
  contact: "Contacto",
  parking: "Descripción de aparcamiento",
  where: "Dónde operamos",
  jobs: "Empleo",
  ora: "Estacionamiento regulado",
  parkings: "Aparcamientos",
  tow: "Grúa municipal y depósitos",
  suppliers: "Soy un proveedor",
  user: "Soy un usuario del servicio",
  userTow: "Servicio grúa municipal",
  userParking: "Usuarios del servicio aparcamiento",
  mobility: "Movilidad inteligente",
  zbe: "ZBE y control de accesos",
  infrastructure: "Grandes infraestructuras",
  technology: "Tecnologías",
  sustainability: "Sostenibilidad y certificaciones",
  case: "Caso de éxito",
  job: "Oferta de empleo"
};
const pageFiles = {
  home: "index.html",
  about: "quienes-somos.html",
  admin: "administraciones-publicas.html",
  contact: "contacto.html",
  parking: "parking-miguel-hernandez.html",
  where: "donde-operamos.html",
  jobs: "empleo.html",
  ora: "estacionamiento-regulado.html",
  parkings: "aparcamientos.html",
  tow: "grua-municipal.html",
  suppliers: "proveedores.html",
  user: "usuarios.html",
  userTow: "usuarios-grua.html",
  userParking: "usuarios-aparcamientos.html",
  mobility: "movilidad-inteligente.html",
  zbe: "zonas-bajas-emisiones.html",
  infrastructure: "grandes-infraestructuras.html",
  technology: "tecnologia.html",
  sustainability: "sostenibilidad.html"
};
const detailFiles = {
  case: {
    "madrid-ora": "caso-madrid-ora.html",
    "vigo-grua": "caso-vigo-grua.html",
    infraestructuras: "caso-infraestructuras.html"
  },
  job: {
    "controlador-madrid": "oferta-controlador-madrid.html",
    "controlador-madrid-2": "oferta-controlador-madrid-2.html",
    "controlador-palencia": "oferta-controlador-palencia.html",
    "controlador-palencia-2": "oferta-controlador-palencia-2.html",
    "tecnico-calidad": "oferta-tecnico-calidad.html",
    "tecnico-calidad-2": "oferta-tecnico-calidad-2.html"
  }
};

function routeUrl(id) {
  const [path, query = ""] = id.split("?");
  const [page, section] = path.split("/");
  const params = new URLSearchParams(query);
  if (page === "case" || page === "job") {
    const key = page === "case" ? "id" : "offer";
    const file = detailFiles[page][params.get(key)];
    if (!file) throw new Error(`Ruta desconocida: ${id}`);
    return file;
  }
  const file = pageFiles[page];
  if (!file) throw new Error(`Ruta desconocida: ${id}`);
  return `${file}${query ? `?${query}` : ""}${section ? `#${section}` : ""}`;
}
const solutionLinks = [
  ["Estacionamiento regulado", "ora"],
  ["Aparcamientos", "parkings"],
  ["Grúa municipal y depósitos", "tow"]
];
const corporateLinks = [
  ["Sobre Setex", [
    ["Quiénes somos", "about/quienes-somos"],
    ["Cultura corporativa", "about/cultura"],
    ["Personas", "about/personas"],
    ["Presencia internacional", "about/presencia-internacional"],
    ["Solvencia y experiencia", "about/solvencia"],
    ["Nuestro recorrido", "about/recorrido"],
    ["Dónde operamos", "where"]
  ]],
  ["Soluciones y tecnología", [
    ["Estacionamiento regulado", "ora"],
    ["Aparcamientos", "parkings"],
    ["Grúa municipal y depósitos", "tow"],
    ["Movilidad inteligente", "mobility"],
    ["ZBE y control de accesos", "zbe"],
    ["Grandes infraestructuras", "infrastructure"],
    ["Tecnologías", "technology"]
  ]],
  ["Compromiso", [["Sostenibilidad y certificaciones", "sustainability"]]]
];
const adminLinks = [["Solvencia acreditada","admin/solvencia"],["Certificaciones","admin/certificaciones"],["Casos de éxito","admin/casos-de-exito"],["Tecnología","admin/tecnologia"],["Licitaciones","admin/licitaciones"],["Documentación descargable","admin/documentacion"]];
const supplierLinks = [["Áreas de colaboración","suppliers/colaboracion"],["Alianzas","suppliers/alianzas"],["Integraciones tecnológicas","suppliers/integraciones"],["Compras","suppliers/compras"]];
const jobLinks = [["Qué ofrecemos","jobs/que-ofrecemos"],["Cultura corporativa","jobs/cultura"],["Vacantes","jobs/vacantes"]];
const milestones = [
  ["1984","Fundación de la compañía","Se constituye la sociedad y comienza la trayectoria de Grupo Setex."],
  ["1995","Expansión territorial","La compañía amplía su presencia y sus servicios."],
  ["2005","Nuevos servicios tecnológicos","La tecnología se integra en la operación y gestión urbana."],
  ["2015","Transformación digital","Se impulsa la transformación digital de los servicios."],
  ["2025","Movilidad inteligente","Innovación y experiencia al servicio de la movilidad del futuro."]
];
const homeSolutions = [
  ["Estacionamiento regulado ON-STREET","Rotación, control inteligente e integración con plataformas digitales.","ora","city-parking"],
  ["Aparcamientos OFF-STREET","Gestión integral de aparcamientos públicos y privados.","parkings","garage"],
  ["Grúa municipal y depósito","Retirada, custodia y trazabilidad completa con coordinación policial.","tow","tow-truck"],
  ["ZBE y control de accesos","Cámaras OCR, gestión de autorizaciones y cumplimiento normativo.","zbe","city-night"],
  ["Grandes infraestructuras","Operación 24/7 en aeropuertos, hospitales y grandes complejos.","infrastructure","airport"],
  ["Movilidad inteligente","Analítica avanzada, cuadros de mando y optimización operativa.","mobility","technology"]
];
const locations = {
  ora: { name: "Servicio ORA en Ciudad Rodrigo", location: "Ciudad Rodrigo", map: "Ciudad Rodrigo", text: "Toda la información específica del servicio en tu ciudad —como tarifas vigentes, horarios, regulación por zonas, abonos o trámites operativos— podrás consultarla directamente en el portal municipal correspondiente.", list: "Listado de Servicio de estacionamiento regulado", faq: ["¿Cómo pagar o anular una denuncia de estacionamiento regulado (ORA)?", "¿Cómo consultar tarifas, horarios?"] },
  tow: { name: "Servicio grúa Vigo", location: "Vigo", map: "Vigo", text: "Toda la información específica del servicio en tu ciudad —como tarifas vigentes, horarios, regulación por zonas, abonos o trámites operativos— podrás consultarla directamente en el portal municipal correspondiente.", list: "Listado de Servicio de Grúa y retirada de vehículos", faq: ["¿Dónde está mi vehículo?", "¿Qué documentación necesito para retirarlo?"] },
  parking: { name: "Aparcamiento Miguel Hernández", location: "Madrid", map: "Madrid", text: "Av. de la Albufera, 300, Puente de Vallecas, 28018 Madrid. Consulta información del aparcamiento y accede al portal del servicio.", list: "Nuestros aparcamientos", faq: ["¿Cómo consultar tarifas y horarios?", "¿Cómo contratar un abono?"] }
};
const operatingSites = [
  { id:"madrid", city:"Madrid", region:"Comunidad de Madrid", coordinates:[-3.7038,40.4168], mapPosition:[57,45], services:["parking"], serviceName:"Aparcamientos", detail:"Parking Miguel Hernández", route:"user?service=parking" },
  { id:"vigo", city:"Vigo", region:"Galicia", coordinates:[-8.72,42.24], mapPosition:[31,27], services:["tow"], serviceName:"Grúa municipal", detail:"Servicio grúa Vigo", route:"user?service=tow" },
  { id:"ciudad-rodrigo", city:"Ciudad Rodrigo", region:"Castilla y León", coordinates:[-6.5377,40.599], mapPosition:[42,42], services:["ora"], serviceName:"Estacionamiento regulado", detail:"Servicio ORA", route:"user?service=ora" }
];

function link(id, label, cls = "") {
  return `<a class="${cls}" href="${routeUrl(id)}">${label}</a>`;
}
function logo() {
  return `<a href="${routeUrl("home")}" class="brand" aria-label="Grupo Setex, inicio"><img class="brand-symbol" src="assets/setex-logo-mark.png" alt=""><span class="brand-name">Grupo<br>Setex</span></a>`;
}
function dropdown(title, items, wide = false) {
  const contents = wide
    ? items.map(([heading, links]) => `<div class="dropdown-column"><strong>${heading}</strong>${links.map(([name,id]) => link(id,name)).join("")}</div>`).join("")
    : items.map(([name,id]) => link(id,name)).join("");
  return `<div class="nav-group"><button class="nav-link" type="button" aria-expanded="false">${title}<span class="chevron">⌄</span></button><div class="dropdown ${wide ? "dropdown-wide" : ""}">${contents}</div></div>`;
}
function profileDropdown(title, page, items) {
  return `<div class="nav-group nav-profile">${link(page,title,"nav-link")}<button class="nav-link" type="button" aria-label="Secciones de ${title}" aria-expanded="false"><span class="chevron">⌄</span></button><div class="dropdown">${items.map(([name,id]) => link(id,name)).join("")}</div></div>`;
}
function header(page) {
  const hero = page === "home";
  return `<header class="site-header ${hero ? "over-hero" : ""}" id="site-header">
    ${logo()}
    <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false">☰</button>
    <nav class="main-nav" aria-label="Navegación principal">
      ${dropdown("Grupo Setex", corporateLinks, true)}
      ${profileDropdown("Soy una administración pública", "admin", adminLinks)}
      ${dropdown("Soy usuario del servicio", [["Estacionamiento regulado","user"],["Aparcamientos","userParking"],["Grúa municipal y depósitos","userTow"]])}
      ${profileDropdown("Soy un proveedor", "suppliers", supplierLinks)}
      ${profileDropdown("Empleo", "jobs", jobLinks)}
      ${link("contact","Contacto →","mobile-contact")}
    </nav>
    ${link("contact","Contacto →","header-contact")}
  </header>`;
}
function hero(title, subtitle, actions = "", extra = "") {
  return `<section class="page-hero ${extra}"><div class="page-hero-content"><h1>${title}</h1><p>${subtitle}</p>${actions ? `<div class="hero-actions">${actions}</div>` : ""}</div></section>`;
}
function cta() {
  return `<section class="section-sm"><div class="container"><div class="cta-band"><h2>Soluciones inteligentes para la movilidad urbana</h2>${link("contact","Consúltanos","button button-green")}</div></div></section>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container"><div class="footer-grid">
    <div class="footer-brand">${logo()}<p>Más de 40 años desarrollando soluciones de movilidad, estacionamiento y gestión urbana.</p>${link("about","⬇ Dossier Corporativo (ES/EN) →","button button-small")}</div>
    <div class="footer-col"><strong>Soluciones</strong>${solutionLinks.map(([n,id])=>link(id,n)).join("")}</div>
    <div class="footer-col"><strong>Perfiles y Corporativo</strong>${[["Soy Administración","admin"],["Soy Usuario del Servicio","user"],["Soy Proveedor","suppliers"],["Empleo","jobs"],["Dónde Operamos","where"],["Grupo Setex","about"]].map(([n,id])=>link(id,n)).join("")}</div>
    <div class="footer-col"><strong>Atención Operativa Usuarios</strong><p>Para pagos, anulaciones o retirada de vehículos en depósito, accede directamente al portal de tu municipio.</p>${link("user","Ir a Usuarios / Buscar municipio →","button button-small")}</div>
  </div><div class="footer-bottom">© Grupo Setex · Aviso Legal · Política de Privacidad · Canal Ético<br>Fotografías ilustrativas de muestra, no representan necesariamente instalaciones ni personal de Setex.</div></div></footer>`;
}
function shell(page, body) {
  return `${header(page)}<main tabindex="-1">${body}</main>${footer()}<button type="button" class="back-to-top" aria-label="Volver al inicio de la página" hidden>↑ <span>Volver arriba</span></button>`;
}
function sectionHeading(title, copy = "") {
  return `<div class="section-heading"><h2>${title}</h2>${copy ? `<p>${copy}</p>` : ""}</div>`;
}
function solutionsShowcase() {
  return `<section class="solutions-showcase" aria-labelledby="solutions-title"><div class="container">
    <div class="solutions-intro"><span class="solutions-kicker">MOVILIDAD EN MOVIMIENTO</span><h2 id="solutions-title">Soluciones para ciudades que avanzan</h2><p>Descubre nuestras soluciones mientras recorres la página.</p><button class="showcase-skip" type="button" data-skip-showcase>Saltar recorrido ↓</button></div>
    <div class="solutions-layout">
      <div class="solutions-visual" aria-hidden="true">
        ${homeSolutions.map(([title,text,id,image],i)=>`<img class="solutions-image ${i===0?"is-active":""}" src="assets/sample-${image}.jpg" alt="" loading="lazy">`).join("")}
        <div class="solutions-orbit"></div><div class="solutions-marker"></div>
        <div class="solutions-visual-label"><span>GRUPO SETEX · SOLUCIONES</span><strong id="solution-visual-title">${homeSolutions[0][0]}</strong><span id="solution-visual-count">01 / 06</span></div>
        <div class="solutions-progress"><span></span></div>
      </div>
      <div class="solutions-steps">${homeSolutions.map(([title,text,id],i)=>`<article class="solution-step ${i===0?"is-active":""}" data-solution-step><div class="solution-step-card"><span class="solution-number">0${i+1} / 0${homeSolutions.length}</span><h3>${title}</h3><p>${text}</p>${link(id,"Ver solución →","button button-small")}</div></article>`).join("")}</div>
    </div>
  </div></section>`;
}
function techGrid() {
  const tech = ["OCR","Fotogrúa","arki","Gestora","Coresetex plus"].map(name => [name,"Descripción de la tecnología pendiente de validación."]);
  return `<div class="tech-grid">${tech.map(([n,t],i)=>`<article class="tech-card"><span class="tech-icon">${i===0?"▣":"⊕"}</span><h3>${n}</h3><p>${t}</p></article>`).join("")}</div>`;
}
// Video: Max Avans via Pexels, licensed under the Pexels License.
function home() {
  return shell("home", `<section class="home-hero"><video class="hero-video" autoplay muted loop playsinline preload="auto" poster="assets/urban-traffic-poster.jpg" aria-hidden="true"><source src="assets/urban-traffic.mp4" type="video/mp4"></video><div class="home-hero-content"><h1>Gestionamos hoy la movilidad de las ciudades del mañana</h1><p>Más de 40 años desarrollando soluciones de movilidad, estacionamiento y gestión urbana para administraciones públicas y grandes infraestructuras.</p><div class="hero-actions">${link("ora","Conocer nuestras soluciones →","button button-green")}${link("admin","Administraciones públicas","button button-outline")}</div></div></section>
  <section class="section"><div class="container">${sectionHeading("Acceso rápido por perfiles")}<div class="tabs" role="tablist">${[["Administración Pública","admin"],["Usuario del servicio","user"],["Proveedor o partner","suppliers"],["Trabajar en Setex","jobs"]].map(([n,id],i)=>`<button class="tab-button ${i===0?"active":""}" data-profile="${id}" role="tab" aria-selected="${i===0}">${n}</button>`).join("")}</div><div class="profile-panel" id="profile-panel"><h3>Soluciones integrales para Ayuntamientos y Entidades Públicas</h3><p>Consultoría de movilidad, modernización de gestión, licitaciones y tecnología para una gestión integral de estacionamiento regulado con cuadros de mando en tiempo real.</p>${link("admin","Acceder al portal para Administraciones Públicas →","button button-green button-small")}</div></div></section>
  ${solutionsShowcase()}
  <section id="cifras" class="section anchor-section"><div class="container">${sectionHeading("Cifras que avalan nuestra experiencia","Experiencia, tecnología y presencia al servicio de la movilidad urbana.")}<div class="kpi-layout"><div class="kpi-card"><strong>+40 años</strong><span>de experiencia</span></div><div class="kpi-card"><strong>+200</strong><span>Municipios gestionados</span></div><div class="kpi-card"><strong>+142.000</strong><span>Plazas ORA operadas</span></div><div class="kpi-card"><strong>ISO Certificada</strong><span>Principales certificaciones de calidad y seguridad</span></div><div class="kpi-card"><strong>70%</strong><span>Reducción de emisiones CO₂</span></div></div></div></section>
  <section class="section section-blue"><div class="container">${sectionHeading("Solvencia y confianza institucional")}<ul class="trust-list"><li>Años de experiencia: Más de 40 años de trayectoria en movilidad y gestión urbana.</li><li>Cobertura geográfica: Más de 100 municipios gestionados y proyección internacional.</li><li>Certificaciones: Estándares internacionales de calidad, seguridad y medio ambiente.</li><li>Grandes contratos: +145.000 plazas gestionadas y 77 grúas operativas.</li><li>Casos destacados: Concesiones municipales de referencia y tecnología propia.</li><li>Presencia en grandes infraestructuras: Red aeroportuaria nacional, hospitales y grandes complejos urbanos.</li></ul></div></section>
  <section class="section section-lavender"><div class="container">${sectionHeading("La tecnología es el eje de todos nuestros servicios.","Impulsamos la movilidad urbana mediante plataformas propias e integraciones abiertas con ecosistemas municipales y digitales.")}${techGrid()}<div class="center" style="margin-top:22px">${link("technology","Explorar Tecnología →","button button-small")}</div></div></section>`);
}

function adminPage() {
  const certs = [["Certificado ISO 9001:2015","Gestión de Calidad"],["Certificado ISO 14001","Gestión Ambiental"],["Certificado ISO 45001","Seguridad y Salud"],["Certificado ISO 27001","Seguridad de la Información"]];
  return shell("admin", `${hero("Solvencia técnica, jurídica y operativa para administraciones públicas","Más de 40 años colaborando con ayuntamientos y organismos públicos en la gestión eficiente de la movilidad.",`${link("contact?profile=admin","Consultar licitaciones y contratos →","button button-green button-small")}${link("about","Descargar Dossier →","button button-outline button-small")}`)}
  <section id="solvencia" class="section-sm anchor-section"><div class="container">${sectionHeading("Solvencia acreditada")}<div class="badge-row"><span class="badge">• Experiencia acumulada: +40 años en servicio público</span><span class="badge">• Cifras clave: +245.000 plazas y 77 grúas</span><span class="badge">• Cobertura territorial: +100 municipios</span></div></div></section>
  <section id="experiencia" class="section anchor-section"><div class="container two-col"><div class="text-content"><h2 class="admin-subheading">Experiencia acumulada</h2><p>Con más de 40 años de trayectoria en el sector servicios urbanos, Grupo Setex cuenta con una sólida experiencia en servicios urbanos de movilidad, estacionamiento y gestión de vehículos retirados. Operamos servicios con conocimiento local y experiencia en contratos de gestión municipal, proporcionando soluciones integrales para mejorar la movilidad y la calidad de vida.</p></div><div class="placeholder"></div></div></section>
  <section id="cifras-clave" class="section-sm anchor-section"><div class="container content-split"><div class="stat-grid">${["+142.000"," +142.000","+142.000","+142.000"].map((n)=>`<div class="stat-small"><strong>${n}</strong><span>Plazas ORA operadas</span></div>`).join("")}</div><div class="text-content"><h2 class="admin-subheading">Cifras clave</h2><p>Con más de 40 años de trayectoria en la gestión de servicios urbanos, Grupo Setex ofrece una sólida capacidad operativa y experiencia en contratos municipales.</p></div></div></section>
  <section id="cobertura-territorial" class="section anchor-section"><div class="container two-col"><div class="text-content"><h2 class="admin-subheading">Cobertura territorial</h2><p>Con amplia experiencia en la gestión de servicios urbanos, Grupo Setex cuenta con una sólida presencia territorial y conocimiento de las necesidades locales.</p></div><div class="placeholder"></div></div></section>
  <section id="certificaciones" class="section section-lavender anchor-section"><div class="container">${sectionHeading("Certificaciones","Nuestro objetivo es garantizar la excelencia en la gestión, la seguridad y la sostenibilidad.")}<div class="card-grid">${certs.map(([n,t])=>`<article class="card"><span class="tech-icon">⊕</span><h3>${n}</h3><p>${t}. En Grupo Setex aplicamos un sistema integrado de gestión.</p><button class="button button-small">Ver certificación →</button></article>`).join("")}</div><div class="badge-row" style="margin-top:14px"><span class="badge">Política de seguridad de la información de Grupo Setex　 Ver documento →</span><span class="badge">Política de calidad, prevención y medio ambiente　 Ver documento →</span></div></div></section>
  <section id="casos-de-exito" class="section anchor-section"><div class="container">${sectionHeading("Casos de éxito")}<div class="two-col" style="margin-bottom:20px"><div class="placeholder image-city"></div><div class="text-content"><strong>Estacionamiento regulado</strong><h3>Madrid</h3><p>Gestión integral con tecnología avanzada y atención al usuario.</p>${link("case?id=madrid-ora","Más información →","button button-small")}</div></div><div class="two-col" style="margin-bottom:20px"><div class="placeholder image-tow"></div><div class="text-content"><strong>Grúa municipal</strong><h3>Vigo</h3><p>Retirada y custodia de vehículos para una movilidad más ordenada.</p>${link("case?id=vigo-grua","Más información →","button button-small")}</div></div><div class="two-col"><div class="placeholder image-airport"></div><div class="text-content"><strong>Grandes superficies</strong><h3>AENA y hospitales</h3><p>Gestión de aparcamientos y grandes infraestructuras.</p>${link("case?id=infraestructuras","Más información →","button button-small")}</div></div></div></section>
  <section id="tecnologia" class="section section-lavender anchor-section"><div class="container">${sectionHeading("La tecnología es el eje de todos nuestros servicios.")}${techGrid()}<div class="center" style="margin-top:18px">${link("technology","Explorar Tecnología →","button button-small")}</div></div></section>
  <section id="licitaciones" class="section-sm anchor-section"><div class="container"><div class="tenders-callout"><span class="tenders-kicker">ADMINISTRACIONES PÚBLICAS</span><h2>¿Te interesan nuestras licitaciones?</h2><p>Contacta con nuestro equipo para consultar licitaciones y contratos.</p>${link("contact?profile=admin","Consultar licitaciones →","button button-green tenders-button")}</div></div></section><section id="documentacion" class="section-sm anchor-section"><div class="container"><h2>Documentación descargable</h2><div class="mini-list"><a href="#">⬇ Dossier Corporativo (ES/EN)</a><a href="#">⬇ Certificados</a><a href="#">⬇ Fichas de servicios</a><a href="#">⬇ Políticas corporativas</a></div></div></section>`);
}

function contactPage(query = "") {
  const requestedProfile = new URLSearchParams(query).get("profile");
  const profile = ["admin","suppliers","jobs"].includes(requestedProfile) ? requestedProfile : "admin";
  return shell("contact", `${hero("Contacto","Déjanos tu consulta y nuestro equipo te responderá a la mayor brevedad.")}
  <section class="split-form"><div class="form-side"><div style="max-width:540px"><h3>Sede central</h3><p>Calle Maria Molina 7<br>28010, Madrid<br>+ XXX XXX XXX</p><label for="contact-profile">Selecciona tu perfil</label><select id="contact-profile">${[["admin","Administración pública"],["suppliers","Proveedor"],["jobs","Empleo"]].map(([id,title])=>`<option value="${id}" ${id===profile?"selected":""}>${title}</option>`).join("")}</select>
  ${[["admin","Administración pública","Entidad"],["suppliers","Proveedor","Empresa"],["jobs","Empleo","Puesto de interés"]].map(([id,title,entity])=>`<form class="form contact-form" data-form data-contact-profile="${id}" ${id===profile?"":"hidden"}><h3>${title}</h3><label>Nombre y apellidos *<input required></label><label>${entity} *<input required></label><label>Email *<input required type="email"></label><label>Mensaje *<textarea required></textarea></label><button class="button" type="submit">Enviar consulta →</button><p class="success-message">Validación completada. El envío aún no está conectado.</p></form>`).join("")}</div></div><div class="form-map" aria-label="Mapa de ubicación"><div class="map-art"><span class="map-label">Madrid</span><span class="map-location">Sede central</span></div></div></section>
  <section class="section section-blue center"><div class="container"><h2>Actualidad y Corporativo: Sigue nuestras certificaciones, hitos y adjudicaciones relevantes en LinkedIn oficial.</h2><div style="font-size:30px;margin-top:22px">in</div></div></section>`);
}

function wherePage() {
  const filters = [["Todos","all"],["Estacionamiento regulado","ora"],["Aparcamientos","parking"],["Grúa municipal","tow"],["ZBE","zbe"],["Otros servicios","other"]];
  return shell("where", `${hero("Dónde Operamos","Nuestra presencia transforma la movilidad urbana día a día.")}
  <section class="section section-pale"><div class="container">
    ${sectionHeading("Nuestra cobertura geográfica","Explora el globo, gira para recorrer el mapa y consulta los servicios representados en cada zona.")}
    <div class="globe-toolbar">
      <div class="globe-filters" role="group" aria-label="Filtrar por servicio">${filters.map(([name,id])=>`<button type="button" class="tab-button ${id==="all"?"active":""}" data-location-filter="${id}" aria-pressed="${id==="all"}">${name}</button>`).join("")}</div>
      <form class="search-box globe-search" data-globe-search><input aria-label="Buscar municipio o zona" placeholder="Buscar municipio o zona"><button class="button" type="submit">Buscar →</button></form>
    </div>
    <div class="globe-layout">
      <div class="globe-visual">
        <div class="globe-heading"><span class="globe-kicker">PRESENCIA SETEX</span><strong>España</strong><span>Servicios urbanos representados</span></div>
        <div class="globe-container">
          <canvas id="operations-globe" tabindex="0" role="application" aria-label="Globo interactivo. Arrastra para girar, usa las flechas del teclado para rotar y selecciona un punto para ver el servicio."></canvas>
          <div class="globe-tooltip" id="globe-tooltip" hidden></div>
          <div class="globe-loading" id="globe-loading">Preparando el mapa 3D…</div>
        </div>
        <div class="globe-controls" role="group" aria-label="Controles del globo">
          <button type="button" class="globe-control" data-globe="zoom-out" aria-label="Alejar el globo">−</button>
          <button type="button" class="globe-control" data-globe="zoom-in" aria-label="Acercar el globo">+</button>
          <button type="button" class="globe-control globe-control-text" data-globe="toggle" aria-pressed="true">Pausar rotación</button>
          <button type="button" class="globe-control globe-control-text" data-globe="reset">Volver a España</button>
        </div>
        <p class="globe-hint" id="globe-hint" aria-live="polite">Arrastra para rotar · rueda o botones para acercar · selecciona un punto para ver el servicio.</p>
      </div>
      <section class="globe-results" aria-labelledby="globe-list-title">
        <div class="globe-results-heading"><div><span class="globe-kicker">ZONAS CON SERVICIO</span><h2 id="globe-list-title">Municipios</h2></div><span class="globe-count" id="globe-count">3</span></div>
        <div class="globe-location-list" id="globe-location-list"></div>
      </section>
    </div>
    <p class="globe-disclaimer">Los municipios mostrados son ejemplos presentes en las pantallas de referencia. Se pueden sustituir o ampliar con el inventario real de zonas operativas de Setex.</p>
    <p class="globe-attribution">Cartografía: Natural Earth · Proyección geográfica: D3-geo.</p>
  </div></section>`);
}

let globeFrame = 0;
let globeResizeObserver;
let globeGeneration = 0;

function stopOperationsGlobe() {
  globeGeneration += 1;
  if (globeFrame) cancelAnimationFrame(globeFrame);
  if (globeResizeObserver) globeResizeObserver.disconnect();
  globeFrame = 0;
  globeResizeObserver = null;
}

function renderGlobeLocations(container, sites, selectedId, onSelect) {
  const count = document.getElementById("globe-count");
  if (count) count.textContent = String(sites.length);
  if (!sites.length) {
    container.innerHTML = `<p class="globe-empty">No hay municipios de ejemplo para este filtro. Prueba otro servicio.</p>`;
    return;
  }
  container.innerHTML = sites.map(site => `<article class="globe-location-card ${site.id===selectedId?"selected":""}">
    <button type="button" class="globe-location-select" data-site-select="${site.id}" aria-label="Enfocar ${site.city} en el globo" ${onSelect ? "" : "disabled"}>
      <span class="globe-location-dot"></span><span><strong>${site.city}</strong><small>${site.region}</small></span><span class="globe-card-arrow">↗</span>
    </button>
    <p>${site.serviceName} · ${site.detail}</p>${link(site.route,"Ver servicio →","globe-service-link")}
  </article>`).join("");
  container.querySelectorAll("[data-site-select]").forEach(button => button.addEventListener("click", () => {
    const site = sites.find(item => item.id === button.dataset.siteSelect);
    if (site && onSelect) onSelect(site);
  }));
}

function setupOperationsGlobe() {
  const canvas = document.getElementById("operations-globe");
  const loading = document.getElementById("globe-loading");
  const list = document.getElementById("globe-location-list");
  const hint = document.getElementById("globe-hint");
  const tooltip = document.getElementById("globe-tooltip");
  const showUnavailable = message => {
    if (loading) loading.textContent = message;
    if (hint) hint.textContent = "El mapa 3D no está disponible en este momento.";
    if (list) renderGlobeLocations(list,operatingSites,"",null);
    document.querySelectorAll("[data-location-filter], [data-globe], [data-globe-search] input, [data-globe-search] button").forEach(control => {
      control.disabled = true;
    });
  };
  if (!canvas || !list || !window.d3 || !window.d3.geoOrthographic) {
    showUnavailable("No se pudo iniciar el mapa 3D. Revisa que la librería cartográfica esté disponible.");
    console.error("Fallo al iniciar el mapa de Dónde Operamos: falta el elemento o la librería cartográfica.");
    return;
  }

  const generation = globeGeneration;
  const ctx = canvas.getContext("2d");
  const d3 = window.d3;
  const corporateGreen = getComputedStyle(document.documentElement).getPropertyValue("--green").trim();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const initialRotation = [4,-40,0];
  let rotation = [...initialRotation];
  let zoom = 1;
  let autoRotate = !reducedMotion;
  let dragging = false;
  let dragged = false;
  let lastPointer = [0,0];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let projection;
  let path;
  let world;
  let spain;
  let visibleSites = [...operatingSites];
  let activeFilter = "all";
  let searchTerm = "";
  let selectedId = "";
  let lastFrameTime = 0;

  const statusText = message => {
    if (hint) hint.textContent = message;
  };
  const updateProjection = () => {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1,bounds.width);
    height = Math.max(1,bounds.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1,2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    projection = d3.geoOrthographic()
      .translate([width / 2,height / 2])
      .scale(Math.min(width,height) * .43 * zoom)
      .rotate(rotation)
      .clipAngle(90)
      .precision(.35);
    path = d3.geoPath(projection,ctx);
  };
  const sitePosition = site => {
    const center = projection.invert([width / 2,height / 2]);
    if (d3.geoDistance(site.coordinates,center) > Math.PI / 2 - .025) return null;
    return projection(site.coordinates);
  };
  const draw = timestamp => {
    if (!world || generation !== globeGeneration || !canvas.isConnected) return;
    ctx.clearRect(0,0,width,height);
    const radius = Math.min(width,height) * .43 * zoom;
    const glow = ctx.createRadialGradient(width*.35,height*.28,Math.max(3,radius*.08),width*.5,height*.5,radius*1.12);
    glow.addColorStop(0,"#253d50");
    glow.addColorStop(.72,"#132a3c");
    glow.addColorStop(1,"#091724");
    ctx.beginPath();
    ctx.arc(width/2,height/2,radius,0,Math.PI*2);
    ctx.fillStyle = glow;
    ctx.shadowColor = "rgba(10,30,45,.38)";
    ctx.shadowBlur = 35;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.save();
    ctx.beginPath();
    ctx.arc(width/2,height/2,radius,0,Math.PI*2);
    ctx.clip();
    ctx.beginPath();
    path(d3.geoGraticule10());
    ctx.strokeStyle = "rgba(184,210,220,.19)";
    ctx.lineWidth = .55;
    ctx.stroke();
    const otherCountries = world.features.filter(feature => feature !== spain);
    ctx.beginPath();
    path({ type:"FeatureCollection", features:otherCountries });
    ctx.fillStyle = "#6e8797";
    ctx.strokeStyle = "rgba(220,233,238,.5)";
    ctx.lineWidth = .42;
    ctx.fill();
    ctx.stroke();
    if (spain) {
      ctx.beginPath();
      path(spain);
      ctx.fillStyle = corporateGreen;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.15;
      ctx.fill();
      ctx.stroke();
    }
    visibleSites.forEach(site => {
      const position = sitePosition(site);
      if (!position) return;
      const pulse = reducedMotion ? 0 : (Math.sin((timestamp || 0)/450 + site.coordinates[0]) + 1) * 1.8;
      const isSelected = selectedId === site.id;
      ctx.beginPath();
      ctx.arc(position[0],position[1],7+pulse,0,Math.PI*2);
      ctx.fillStyle = isSelected ? "#ffffff" : corporateGreen;
      ctx.globalAlpha = .25;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(position[0],position[1],isSelected?5.4:4.2,0,Math.PI*2);
      ctx.fillStyle = isSelected ? "#ffffff" : corporateGreen;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
    ctx.beginPath();
    path({ type:"Sphere" });
    ctx.strokeStyle = "rgba(196,225,235,.48)";
    ctx.lineWidth = 1;
    ctx.stroke();
  };
  const updateList = () => renderGlobeLocations(list,visibleSites,selectedId,selectSite);
  const selectSite = site => {
    selectedId = site.id;
    rotation = [-site.coordinates[0],-site.coordinates[1],0];
    updateProjection();
    draw(performance.now());
    updateList();
    statusText(`${site.city}, ${site.region} · ${site.serviceName}`);
  };
  const applyFilters = () => {
    visibleSites = operatingSites.filter(site => {
      const matchesFilter = activeFilter === "all" || site.services.includes(activeFilter);
      const haystack = `${site.city} ${site.region} ${site.serviceName}`.toLocaleLowerCase("es");
      return matchesFilter && (!searchTerm || haystack.includes(searchTerm));
    });
    if (selectedId && !visibleSites.some(site => site.id === selectedId)) selectedId = "";
    updateList();
    draw(performance.now());
    statusText(visibleSites.length
      ? `${visibleSites.length} ${visibleSites.length===1?"ubicación representada":"ubicaciones representadas"} · arrastra para girar el globo.`
      : "No hay municipios de ejemplo para esta búsqueda o servicio.");
  };
  const nearestSite = (x,y) => {
    let nearest = null;
    let nearestDistance = 18;
    visibleSites.forEach(site => {
      const position = sitePosition(site);
      if (!position) return;
      const distance = Math.hypot(position[0]-x,position[1]-y);
      if (distance < nearestDistance) {
        nearest = site;
        nearestDistance = distance;
      }
    });
    return nearest;
  };
  const showTooltip = (site,x,y) => {
    if (!tooltip) return;
    if (!site) {
      tooltip.hidden = true;
      return;
    }
    tooltip.textContent = `${site.city} · ${site.serviceName}`;
    tooltip.style.left = `${Math.min(Math.max(8,x+14),width-190)}px`;
    tooltip.style.top = `${Math.max(8,y-18)}px`;
    tooltip.hidden = false;
  };

  try {
    world = window.setexWorldCountries;
    if (!world || !Array.isArray(world.features)) throw new Error("La cartografía local no está disponible.");
    if (generation !== globeGeneration || !canvas.isConnected) return;
    spain = world.features.find(feature => feature.properties && feature.properties.ADMIN === "Spain");
    updateProjection();
    if (loading) loading.hidden = true;
    updateList();
    draw(performance.now());

    globeResizeObserver = new ResizeObserver(() => {
      updateProjection();
      draw(performance.now());
    });
    globeResizeObserver.observe(canvas);
    canvas.addEventListener("pointerdown", event => {
      dragging = true;
      dragged = false;
      lastPointer = [event.clientX,event.clientY];
      canvas.classList.add("is-dragging");
      canvas.setPointerCapture(event.pointerId);
      showTooltip(null);
    });
    canvas.addEventListener("pointermove", event => {
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (dragging) {
        const dx = event.clientX - lastPointer[0];
        const dy = event.clientY - lastPointer[1];
        dragged = dragged || Math.abs(dx)+Math.abs(dy) > 2;
        rotation[0] += dx * .34;
        rotation[1] = Math.max(-78,Math.min(78,rotation[1]-dy*.28));
        lastPointer = [event.clientX,event.clientY];
        updateProjection();
        draw(performance.now());
        return;
      }
      const site = nearestSite(x,y);
      canvas.classList.toggle("is-pointing",Boolean(site));
      showTooltip(site,x,y);
    });
    const endDrag = event => {
      if (!dragging) return;
      dragging = false;
      canvas.classList.remove("is-dragging");
      if (!dragged) {
        const bounds = canvas.getBoundingClientRect();
        const site = nearestSite(event.clientX-bounds.left,event.clientY-bounds.top);
        if (site) selectSite(site);
      }
      dragged = false;
    };
    canvas.addEventListener("pointerup",endDrag);
    canvas.addEventListener("pointercancel",endDrag);
    canvas.addEventListener("wheel",event => {
      event.preventDefault();
      zoom = Math.max(.78,Math.min(1.7,zoom+(event.deltaY<0?.08:-.08)));
      updateProjection();
      draw(performance.now());
    },{ passive:false });
    canvas.addEventListener("keydown",event => {
      const changes = { ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,8],ArrowDown:[0,-8] };
      if (!changes[event.key]) return;
      event.preventDefault();
      rotation[0] += changes[event.key][0];
      rotation[1] = Math.max(-78,Math.min(78,rotation[1]+changes[event.key][1]));
      updateProjection();
      draw(performance.now());
    });
    document.querySelectorAll("[data-location-filter]").forEach(button => button.addEventListener("click",() => {
      activeFilter = button.dataset.locationFilter;
      document.querySelectorAll("[data-location-filter]").forEach(item => {
        const isActive = item === button;
        item.classList.toggle("active",isActive);
        item.setAttribute("aria-pressed",String(isActive));
      });
      selectedId = "";
      applyFilters();
    }));
    document.querySelector("[data-globe-search]").addEventListener("submit",event => {
      event.preventDefault();
      searchTerm = event.currentTarget.querySelector("input").value.trim().toLocaleLowerCase("es");
      const match = operatingSites.find(site => `${site.city} ${site.region} ${site.serviceName}`.toLocaleLowerCase("es").includes(searchTerm));
      if (match) {
        rotation = [-match.coordinates[0],-match.coordinates[1],0];
        selectedId = match.id;
        updateProjection();
      }
      applyFilters();
    });
    document.querySelectorAll("[data-globe]").forEach(button => button.addEventListener("click",() => {
      const action = button.dataset.globe;
      if (action === "toggle") {
        autoRotate = !autoRotate;
        button.textContent = autoRotate ? "Pausar rotación" : "Reanudar rotación";
        button.setAttribute("aria-pressed",String(autoRotate));
      } else if (action === "reset") {
        rotation = [...initialRotation];
        zoom = 1;
        selectedId = "";
      } else if (action === "zoom-in") {
        zoom = Math.min(1.7,zoom+.12);
      } else if (action === "zoom-out") {
        zoom = Math.max(.78,zoom-.12);
      }
      updateProjection();
      draw(performance.now());
      updateList();
    }));
    const search = document.querySelector("[data-globe-search] input");
    search.addEventListener("input",() => {
      if (!search.value.trim() && searchTerm) {
        searchTerm = "";
        applyFilters();
      }
    });
    let last = performance.now();
    const animate = now => {
      if (generation !== globeGeneration || !canvas.isConnected) return;
      const delta = Math.min((now-last)/1000,.05);
      last = now;
      if (autoRotate && !dragging) {
        rotation[0] += delta*2.1;
        updateProjection();
        draw(now);
      } else if (!reducedMotion && now-lastFrameTime > 48) {
        draw(now);
      }
      lastFrameTime = now;
      globeFrame = requestAnimationFrame(animate);
    };
    const toggleButton = document.querySelector('[data-globe="toggle"]');
    if (reducedMotion && toggleButton) {
      toggleButton.disabled = true;
      toggleButton.textContent = "Rotación automática pausada";
      toggleButton.setAttribute("aria-pressed","false");
    }
    globeFrame = requestAnimationFrame(animate);
  } catch (error) {
    if (generation !== globeGeneration || !canvas.isConnected) return;
    showUnavailable("No se pudo cargar la cartografía. Recarga la página para volver a intentarlo.");
    console.error("Fallo al cargar la cartografía de Dónde Operamos:",error);
  }
}

function jobsPage() {
  const jobs = [["controlador-madrid","Controlador","Madrid · Operaciones"],["controlador-madrid-2","Controlador","Madrid · Operaciones"],["controlador-palencia","Controlador","Palencia · Operaciones"],["controlador-palencia-2","Controlador","Palencia · Operaciones"],["tecnico-calidad","Técnico de calidad","Madrid · Calidad"],["tecnico-calidad-2","Técnico de calidad","Madrid · Calidad"]];
  return shell("jobs", `${hero("Trabaja con nosotros","Únete a un grupo sólido en plena transformación tecnológica y con presencia en todo el país.")}
  <section id="que-ofrecemos" class="section anchor-section"><div class="container"><div class="card-grid" style="margin-bottom:36px"><div class="placeholder image-person"></div><div class="placeholder image-technology"></div><div class="placeholder image-city"></div></div>${sectionHeading("Qué ofrecemos")}<div class="feature-line"><span>Estabilidad</span><span>Desarrollo profesional</span><span>Presencia nacional</span><span>Proyectos tecnológicos</span></div><div id="cultura" class="section-sm center anchor-section"><h2>Cultura corporativa</h2><p class="service-description">En Grupo Setex fomentamos entornos de trabajo seguros, colaborativos y orientados al crecimiento profesional continuo. Creemos en el talento de las personas como motor de nuestra evolución, impulsando la formación constante, el trabajo en equipo entre áreas operativas y tecnológicas y el desarrollo de carreras sólidas dentro de una organización con presencia en todo el territorio nacional.</p></div></div></section>
  <section id="vacantes" class="section section-pale anchor-section"><div class="container">${sectionHeading("Vacantes")}<div class="job-grid">${jobs.map(([id,n,l])=>`<article class="job-card"><div><strong>${n}</strong><span>${l}</span></div>${link(`job?offer=${id}`,"Ver oferta →","button button-small")}</article>`).join("")}</div></div></section>
  <section id="candidatura" class="section section-pale anchor-section" style="padding-top:0"><div class="container"><div class="job-cta"><h2>¿No ves una vacante que encaje contigo ahora mismo?</h2><p>En Grupo Setex siempre buscamos talento para impulsar la movilidad del futuro. Envíanos tu candidatura espontánea y te tendremos en cuenta para próximas oportunidades.</p><button class="button button-light" data-spontaneous>Enviar mi CV ahora →</button></div><form class="form" id="job-form" data-form style="display:none;max-width:600px;margin:24px auto"><h3>Formulario de candidatura</h3><label>Nombre y apellidos *<input required></label><label>Email *<input type="email" required></label><label>Teléfono<input type="tel"></label><label>Mensaje<textarea></textarea></label><button class="button" type="submit">Enviar candidatura</button><p class="success-message">Validación completada. El envío aún no está conectado.</p></form></div></section>`);
}

function solutionPage(page) {
  const serviceFilter = page === "parkings" ? "parking" : page;
  const userCta = `<section class="section-sm"><div class="container"><div class="service-user-cta"><div><h2>¿Eres usuario del servicio?</h2><p>Encuentra el servicio de tu ciudad y accede a su información.</p></div>${link(`user?service=${serviceFilter}`,"Soy usuario del servicio →","button button-green")}</div></div></section>`;
  if (page === "parkings") return shell(page, `${hero("Aparcamientos","Operación y explotación integral de aparcamientos públicos y privados con tecnología digital avanzada.",link("about","Descargar Dossier →","button button-outline button-small"))}
    <section class="section"><div class="container">
      <div class="two-col parking-solution-row"><div><h2>Aparcamientos públicos</h2><p class="text-content">Gestionamos aparcamientos públicos con una operación pensada para facilitar el día a día de la ciudad y de sus usuarios. Integramos la explotación, el control de accesos y la atención al público con herramientas digitales que permiten supervisar la actividad, mantener las instalaciones y ofrecer información clara. Adaptamos cada servicio a las necesidades de la administración y a las características de su entorno.</p></div><div class="placeholder image-parking"></div></div>
      <div class="two-col parking-solution-row" style="margin-top:70px"><div><h2>Aparcamientos privados</h2><p class="text-content">Acompañamos a propietarios y operadores en la gestión integral de sus instalaciones:</p><ul class="text-content parking-services"><li><strong>Operación:</strong> coordinación diaria y mantenimiento del servicio.</li><li><strong>Explotación:</strong> seguimiento de actividad y rendimiento.</li><li><strong>Control de accesos:</strong> gestión de entradas, salidas y sistemas de acceso.</li><li><strong>Digitalización:</strong> herramientas conectadas para una gestión ágil.</li><li><strong>Gestión comercial:</strong> atención a clientes, tarifas y modalidades de uso.</li></ul></div><div class="placeholder image-parking"></div></div>
    </div></section>
    <section class="section section-pale"><div class="container"><h2>Nuestra experiencia nos avala</h2><div class="two-col"><div class="placeholder image-airport"></div><div class="text-content"><h3>Grandes infraestructuras · AENA y hospitales</h3><p>Operación de aparcamientos y servicios en entornos de alta actividad, adaptada a las necesidades de cada instalación.</p>${link("case?id=infraestructuras","Más información →","button button-small")}</div></div></div></section>
    <section class="section section-pale"><div class="container"><h2>Nuestros aparcamientos</h2><div class="mini-list">${Array.from({length:9},(_,i)=>link("parking",`Municipio ${i+1} →`)).join("")}</div></div></section><section class="section-sm"><div class="container" id="documentacion"><h2>Documentación descargable</h2><div class="mini-list"><a href="#">Dossier Corporativo (ES/EN)</a><a href="#">Certificados</a><a href="#">Fichas de servicios</a><a href="#">Políticas corporativas</a></div></div></section>${userCta}`);
  const crane = page === "tow";
  const name = crane ? "Grúa municipal y depósito" : "Estacionamiento regulado";
  const intro = crane ? "Retirada y custodia de vehículos para una movilidad más ordenada y segura." : "Soluciones integrales para la gestión eficiente del estacionamiento en vía pública.";
  const serviceItems = crane ? ["Retirada de vehículos","Gestión de depósitos","Custodia"] : ["Gestión operativa integral","Gestión administrativa","Atención al usuario"];
  return shell(page, `${hero(name,intro,link("about","Descargar Dossier →","button button-outline button-small"))}
    <section class="section"><div class="container">${sectionHeading(crane?"Servicios":"Qué hacemos")}<div class="feature-line">${serviceItems.map(x=>`<span>• ${x}</span>`).join("")}</div>
    ${crane?`<section class="differential-block"><h2>Valor diferencial</h2><div class="differential-grid">${[["◉","Trazabilidad"],["▣","Fotogrúa"],["◌","Videovigilancia"],["⇄","Coordinación con Policía"]].map(([icon,label])=>`<article><span aria-hidden="true">${icon}</span><h3>${label}</h3></article>`).join("")}</div></section>`:""}
    <div class="two-col" style="margin-top:55px"><div class="text-content"><p>${crane?"Garantizamos una gestión integral de la retirada, traslado y custodia de vehículos, ofreciendo un servicio ágil, seguro y eficiente que contribuye al correcto funcionamiento de la movilidad urbana.":"La solución en vía pública, el estacionamiento inteligente y la gestión administrativa facilitan una operación eficiente y transparente para las ciudades."}</p><p>${crane?"Nuestro equipo actúa con rapidez ante situaciones que afectan a la circulación, la seguridad vial o el cumplimiento de la normativa de estacionamiento.":"La tecnología conecta los servicios, las operaciones y la información para facilitar la toma de decisiones."}</p></div><div class="placeholder ${crane?"image-tow":"image-city"}"></div></div></div></section>
    <section class="section section-lavender"><div class="container">${sectionHeading("La tecnología es el eje de todos nuestros servicios.")}${techGrid()}</div></section>
    <section class="section"><div class="container">${sectionHeading("Nuestra experiencia nos avala","Casos de éxito destacados")}<div class="two-col"><div class="placeholder ${crane?"image-tow":"image-city"}"></div><div class="text-content"><h3>${crane?"Grúa municipal · Vigo":"Estacionamiento regulado · Ciudad Rodrigo"}</h3><p>Gestión de servicios urbanos con tecnología avanzada y atención al usuario.</p>${link(`case?id=${crane?"vigo-grua":"madrid-ora"}`,"Más información →","button button-small")}</div></div></div></section>
    <section class="section section-pale"><div class="container"><h2>Nuestra presencia en ${name}</h2><div class="mini-list">${Array.from({length:8},(_,i)=>link("where",`Municipio ${i+1} →`)).join("")}</div></div></section>
    ${crane?"":`<section class="section section-blue"><div class="container two-col"><div class="placeholder image-technology"></div><div><h2>Indicadores relevantes</h2><p>Indicadores de la operación y la gestión del servicio.</p></div></div></section>`}
    <section class="section"><div class="container"><h2>Documentación descargable</h2><div class="mini-list"><a href="#">Dossier Corporativo (ES/EN)</a><a href="#">Certificados</a><a href="#">Fichas de servicios</a><a href="#">Políticas corporativas</a></div></div></section>${userCta}`);
}

function supplierPage() {
  return shell("suppliers", `${hero("Alianzas sólidas para transformar la movilidad urbana","Aliados tecnológicos para ofrecer soluciones eficientes y seguras en más de 100 municipios e infraestructuras críticas.",`${link("contact?profile=suppliers","Contactar →","button button-green")}${link("about","Descargar Dossier →","button button-outline")}`)}
    <section id="colaboracion" class="section anchor-section"><div class="container">${sectionHeading("Áreas de colaboración")}
    ${[["Alianzas","Colaboraciones","Establecemos acuerdos estratégicos y operativos para abordar proyectos de movilidad urbana, grandes infraestructuras y licitaciones complejas.","Alianzas para proyectos y concesiones · Operadores locales y servicios auxiliares · Ingeniería, obra civil y equipamiento urbano · Proyectos de innovación y movilidad sostenible"],["Ecosistema Digital","Integraciones tecnológicas","Conectamos nuestras plataformas propias con fabricantes, desarrolladores y proveedores tecnológicos líderes.","Integración vía APIs · Aplicaciones de pago · Sistemas OCR · Sensores IoT · Plataformas Smart City · Control de accesos"],["Suministros","Compras","Gestionamos nuestra cadena de suministro bajo criterios objetivos de calidad, solvencia técnica, cumplimiento normativo y sostenibilidad.","Equipamiento operativo · Señalización y flota · Suministros tecnológicos · Mantenimiento · Servicios auxiliares"]].map((x,i)=>`<div id="${["alianzas","integraciones","compras"][i]}" class="two-col anchor-section ${i===1?"reverse":""}" style="margin-bottom:52px"><div class="placeholder ${["image-person","image-technology","image-airport"][i]}"></div><div class="text-content"><p>${x[0]}</p><h2>${x[1]}</h2><p>${x[2]}</p><p>${x[3]}</p>${link("contact?profile=suppliers",i===0?"Proponer colaboración →":i===1?"Proponer tecnología →":"Acreditarme como proveedor →","button button-small")}</div></div>`).join("")}
    </div></section><section class="section section-pale"><div class="container"><h2>Documentación descargable</h2><div class="mini-list"><a href="#">Dossier Corporativo (ES/EN)</a><a href="#">Certificados</a><a href="#">Políticas corporativas</a></div></div></section>`);
}

function userPage(page, query = "") {
  const fixedService = page === "userTow" ? "tow" : page === "userParking" ? "parking" : null;
  const requestedService = new URLSearchParams(query).get("service");
  const allowedServices = ["ora","parking","tow"];
  const activeService = fixedService || (allowedServices.includes(requestedService) ? requestedService : "all");
  const visibleSites = activeService === "all" ? operatingSites : operatingSites.filter(site => site.services.includes(activeService));
  const selectedSite = visibleSites[0];
  const data = locations[selectedSite.services[0]];
  const title = page === "userTow" ? "Grúa Municipal y Depósitos" : page === "userParking" ? "Aparcamientos" : "Accede a los servicios de movilidad de tu ciudad";
  const subtitle = page === "userTow" ? "Servicio integral de retirada, traslado y custodia de vehículos." : page === "userParking" ? "Consulta los aparcamientos disponibles, su ubicación e información básica." : "Selecciona un servicio y una ciudad para consultar la información y acceder al portal correspondiente.";
  const serviceFilters = [["Todos","all"],["Estacionamiento regulado","ora"],["Aparcamientos","parking"],["Grúa municipal","tow"]];
  const filterTabs = page === "user" ? `<div class="user-service-filters" role="group" aria-label="Filtrar por servicio">${serviceFilters.map(([label,id])=>`<button type="button" class="tab-button ${activeService===id?"active":""}" data-user-filter="${id}" aria-pressed="${activeService===id}">${label}</button>`).join("")}</div>` : "";
  const siteMarkers = visibleSites.map(site=>`<button type="button" class="user-map-marker ${site.id===selectedSite.id?"is-selected":""}" style="left:${site.mapPosition[0]}%;top:${site.mapPosition[1]}%" data-user-site="${site.id}" aria-label="Seleccionar ${site.city}" aria-pressed="${site.id===selectedSite.id}"><span></span></button>`).join("");
  const siteOptions = visibleSites.map(site=>`<button type="button" class="user-site-option ${site.id===selectedSite.id?"is-selected":""}" data-user-site="${site.id}" aria-pressed="${site.id===selectedSite.id}"><strong>${site.city}</strong><span>${site.serviceName} · ${site.region}</span></button>`).join("");
  const infoLink = selectedSite.services[0] === "parking" ? "parking" : selectedSite.services[0];
  return shell(page, `${hero(title,subtitle,"","compact")}
  <section class="section"><div class="container"><div class="user-service-tools">${filterTabs}<form class="search-box user-city-search" data-user-search><input aria-label="Buscar ciudad" placeholder="Introduce ciudad o zona"><button class="button" type="submit">Buscar →</button></form></div><p class="user-search-status" id="user-search-status" role="status" aria-live="polite"></p><div class="user-service-map">
    <div class="user-map-panel"><div class="user-map-title"><span>MAPA DE SERVICIOS</span><strong>España</strong></div><div class="map-art user-map-canvas"><span class="map-label">Ubicaciones de muestra</span>${siteMarkers}</div><div class="user-site-list" aria-label="Selecciona una ciudad">${siteOptions}</div></div>
    <article class="result-card user-service-details" id="user-service-details" data-selected-site="${selectedSite.id}">
      <span class="globe-kicker">${selectedSite.serviceName}</span><h2 id="location-title">${selectedSite.city} · ${data.name}</h2>
      <p id="location-copy">${data.text}</p>
      <div class="user-service-actions">${link(selectedSite.route,"Portal del servicio →","button button-green")}${link(infoLink,"Ampliar información →","button button-outline")}</div>
    </article>
  </div></div></section>
  <section class="section section-pale"><div class="container"><div class="user-faq-heading"><h2>Preguntas frecuentes</h2><span id="faq-service-label">${selectedSite.city} · ${selectedSite.serviceName}</span></div><div class="faq-list" id="user-faq-list">${data.faq.map(q=>`<div class="faq-item"><button class="faq-question">${q}</button><div class="faq-answer">Para obtener información actualizada, accede al portal del servicio de tu municipio.</div></div>`).join("")}</div><div class="user-service-actions user-faq-actions" id="user-faq-actions">${link(selectedSite.route,"Portal del servicio →","button button-green")}${link(infoLink,"Ampliar información →","button button-outline")}</div></div></section>`);
}

const caseStudies = {
  "madrid-ora": { title:"Estacionamiento regulado · Madrid", service:"Estacionamiento regulado", city:"Madrid", image:"image-city", challenge:"Gestionar el estacionamiento en vía pública requiere ordenar la rotación, facilitar el uso de las plazas y atender las necesidades cotidianas de la ciudad.", response:"La operación combina control del servicio, atención al usuario y herramientas tecnológicas para coordinar la actividad y ofrecer información útil a la administración.", result:"Un servicio de estacionamiento regulado integrado en la movilidad urbana, con seguimiento operativo y orientación al usuario." },
  "vigo-grua": { title:"Grúa municipal · Vigo", service:"Grúa municipal", city:"Vigo", image:"image-tow", challenge:"La retirada y custodia de vehículos exige una respuesta coordinada ante incidencias que afectan a la circulación y la seguridad vial.", response:"El servicio organiza la retirada, el traslado y la custodia, con trazabilidad operativa y coordinación con los responsables municipales.", result:"Una gestión ordenada de las incidencias y de la información necesaria para la administración y las personas usuarias." },
  "infraestructuras": { title:"Aparcamientos en grandes infraestructuras", service:"Aparcamientos", city:"AENA y hospitales", image:"image-airport", challenge:"Los entornos de alta actividad necesitan aparcamientos disponibles, accesibles y coordinados con las necesidades de cada instalación.", response:"La gestión integra operación, control de accesos y atención al usuario, adaptándose a la actividad del recinto.", result:"Un servicio organizado para acompañar el funcionamiento diario de infraestructuras complejas." }
};

function caseStudyPage(query) {
  const id = new URLSearchParams(query).get("id");
  const study = Object.prototype.hasOwnProperty.call(caseStudies,id) ? caseStudies[id] : caseStudies["madrid-ora"];
  const service = study.service === "Aparcamientos" ? "parking" : study.service === "Grúa municipal" ? "tow" : "ora";
  return shell("case", `${hero(study.title,`${study.service} · ${study.city}`)}
    <section class="section"><div class="container case-study-layout"><div class="placeholder ${study.image}"></div><div class="text-content"><span class="story-kicker">CASO DE ÉXITO · ${study.city.toUpperCase()}</span><h2>Retos del servicio</h2><p>${study.challenge}</p></div></div></section>
    <section class="section section-lavender"><div class="container two-col"><div class="text-content"><h2>Cómo respondimos</h2><p>${study.response}</p></div><div class="text-content"><h2>El resultado</h2><p>${study.result}</p></div></div></section>
    <section class="section-sm"><div class="container center"><h2>¿Buscas el servicio de tu ciudad?</h2>${link(`user?service=${service}`,"Soy usuario del servicio →","button button-green")}</div></section>`);
}

function jobDetailPage(query) {
  const offers = {
    "controlador-madrid":["Controlador/a","Madrid · Operaciones"],
    "controlador-madrid-2":["Controlador/a","Madrid · Operaciones"],
    "controlador-palencia":["Controlador/a","Palencia · Operaciones"],
    "controlador-palencia-2":["Controlador/a","Palencia · Operaciones"],
    "tecnico-calidad":["Técnico/a de calidad","Madrid · Calidad"],
    "tecnico-calidad-2":["Técnico/a de calidad","Madrid · Calidad"]
  };
  const id = new URLSearchParams(query).get("offer");
  const offer = Object.prototype.hasOwnProperty.call(offers,id) ? offers[id] : offers["controlador-madrid"];
  return shell("job", `${hero(offer[0],offer[1])}
    <section class="section"><div class="container job-detail"><div><span class="story-kicker">OFERTA DE EMPLEO</span><h2>Descripción del puesto</h2><p>Buscamos incorporar una persona al equipo de Grupo Setex para contribuir a la prestación de servicios urbanos. La posición requiere responsabilidad, orientación al servicio y capacidad para trabajar en coordinación con el equipo.</p><h3>Funciones y requisitos</h3><ul><li>Realizar las tareas propias del puesto y seguir los procedimientos establecidos.</li><li>Colaborar con el equipo y ofrecer una atención respetuosa a las personas usuarias.</li><li>Se valorará experiencia relacionada y disponibilidad para el ámbito indicado.</li></ul></div><form class="form" data-form><h2>Inscribirme a la oferta</h2><label>Nombre y apellidos *<input required></label><label>Email *<input required type="email"></label><label>Teléfono<input type="tel"></label><label>Mensaje<textarea></textarea></label><button type="submit" class="button button-green">Enviar candidatura →</button><p class="success-message">Validación completada. El envío aún no está conectado.</p></form></div></section>`);
}

function parkingDetail() {
  return shell("parking", `${hero("Parking Miguel Hernández 24 horas","Av. de la Albufera, 300, Puente de Vallecas, 28018 Madrid","","compact")}
  <div class="placeholder image-parking" style="border-radius:0;min-height:300px"></div>
  <section class="section section-pale"><div class="container"><div class="center"><h2>Ubicación del parking</h2></div><div class="map-art" style="margin:26px 0"><span class="map-label">Madrid · Puente de Vallecas</span><span class="map-location">Parking Miguel Hernández</span><a class="button directions" href="https://maps.google.com/?q=Av.+de+la+Albufera+300+Madrid" target="_blank" rel="noreferrer">Cómo llegar →</a></div><div class="parking-feature"><h2>Características principales del parking</h2><div class="feature-list"><span>24 horas abierto</span><span>Acceso y pago por matrícula</span><span>Cobertura telefonía móvil</span><span>Movilidad reducida</span><span>Tarjetas de crédito</span></div><p style="margin:20px 0 6px"><strong>⚠ Altura máxima permitida: 2.6 metros</strong></p><h2>Descripción del parking</h2><p>El Parking Miguel Hernández ofrece una opción de estacionamiento para quienes visitan esta zona de Madrid. Consulta su ubicación y las características disponibles antes de planificar tu visita.</p></div></div></section>`);
}

function aboutPage() {
  return shell("about", `${hero("Experiencia e innovación","Grupo Setex es una empresa familiar con más de 40 años de experiencia en el sector, especializada en soluciones tecnológicas para la movilidad. Nuestra misión es mejorar la gestión del transporte y contribuir al desarrollo de ciudades más eficientes, sostenibles e inteligentes.")}
  <section class="section"><div class="container"><div class="card-grid">${[["Personas","Equipo humano","image-person"],["Ciudades","Movilidad urbana","image-city"],["Innovación","Tecnología","image-technology"]].map(([a,b,image])=>`<article class="placeholder ${image}" style="display:flex;align-items:end;padding:18px;color:white"><div><h3>${a}</h3><p>${b}</p></div></article>`).join("")}</div></div></section>
  <section class="section"><div class="container">${[["quienes-somos","Quiénes somos","Actualmente gestionamos miles de plazas de estacionamiento regulado en diferentes municipios, ofreciendo una operación moderna, transparente y adaptada a las necesidades de cada entorno urbano."],["cultura","Cultura corporativa","Actualmente gestionamos servicios urbanos con compromiso con las personas, el trabajo en equipo y la innovación."],["presencia-internacional","Presencia internacional","Información sobre nuestra presencia internacional próximamente."],["solvencia","Solvencia y experiencia","Contamos con una sólida trayectoria en soluciones de movilidad y gestión urbana. La experiencia del equipo y el conocimiento local permiten ofrecer servicios eficientes y alineados con las necesidades de cada ciudad."]].map(([id,h,t])=>`<div id="${id}" class="two-col anchor-section" style="margin-bottom:34px"><h2>${h}</h2><p class="text-content">${t}</p></div>`).join("")}</div></section>
  <section id="personas" class="section anchor-section"><div class="container">${sectionHeading("Conoce parte de nuestro equipo")}<div class="team-grid">${["Jaime López de Aguilar","Mercedes de Mingo","Empleado","Empleado"].map((n,i)=>`<article class="team-card"><div class="placeholder image-person"></div><h3>${n}</h3><p>${i===0?"CEO & Founder":"VP of Product"}</p><p>Información del perfil pendiente de validación.</p></article>`).join("")}</div></div></section>
  <section id="recorrido" class="story-section anchor-section"><div class="container">
    <div class="story-intro"><span class="story-kicker">NUESTRO RECORRIDO</span><h2>Nuestro recorrido</h2><p>Descubre los hitos que han marcado la evolución de Grupo Setex.</p><small>Hitos de referencia pendientes de validación.</small></div>
    <div class="story-layout">
      <div class="story-visual" aria-hidden="true"><div class="story-landscape"></div><div class="story-orbit story-orbit-one"></div><div class="story-orbit story-orbit-two"></div><div class="story-visual-copy"><span>GRUPO SETEX · NUESTRO RECORRIDO</span><strong id="story-year">1984</strong><span id="story-caption">Fundación de la compañía</span></div><div class="story-progress"><span></span></div></div>
      <div class="story-steps">${milestones.map(([year,title,text],i)=>`<article class="story-step" id="recorrido-${year}" data-story-step="${year}"><div class="story-step-card"><span class="story-number">0${i+1} / 0${milestones.length}</span><p class="story-step-year">${year}</p><h3>${title}</h3><p>${text}</p></div></article>`).join("")}</div>
    </div>
  </div></section>`);
}

function placeholderPage(page) {
  const images = { mobility:"technology", zbe:"city-night", infrastructure:"airport", technology:"technology", sustainability:"city-parking" };
  return shell(page, `${hero(routes[page], "Información próximamente.")}
    <section class="section section-pale"><div class="container"><div class="sample-page-image" style="background-image:linear-gradient(90deg,rgba(18,42,55,.74),rgba(18,42,55,.15)),url('assets/sample-${images[page]}.jpg')"><div><span class="solutions-kicker">GRUPO SETEX</span><h2>${routes[page]}</h2><p>Imagen ilustrativa. Contenido pendiente de desarrollo.</p></div></div></div></section>`);
}

let scrollHandler;
let revealObserver;
let storyFrame = 0;

function scrollToDestination(section) {
  const target = section && document.getElementById(section);
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  if (target) target.scrollIntoView({ behavior, block:"start" });
  else window.scrollTo({ top:0, behavior });
}

function closeNavigation() {
  const nav = document.querySelector(".main-nav");
  const toggle = document.querySelector(".menu-toggle");
  if (nav) nav.classList.remove("open");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  document.querySelectorAll(".nav-group.open").forEach(group => {
    group.classList.remove("open");
    group.querySelector(":scope > button").setAttribute("aria-expanded", "false");
  });
}

function getScrollProgress(steps) {
  const positions = steps.map(step => {
    const bounds = step.getBoundingClientRect();
    return bounds.top + bounds.height / 2;
  });
  const center = window.innerHeight * .58;
  const index = positions.reduce((best, position, i) => Math.abs(position-center) < Math.abs(positions[best]-center) ? i : best, 0);
  const progress = Math.max(0, Math.min(1, (center-positions[0]) / (positions[positions.length-1]-positions[0])));
  return { index, progress };
}

function setupSolutionsShowcase() {
  const layout = document.querySelector(".solutions-layout");
  if (!layout) return null;
  const steps = [...layout.querySelectorAll("[data-solution-step]")];
  const images = [...layout.querySelectorAll(".solutions-image")];
  const title = document.getElementById("solution-visual-title");
  const count = document.getElementById("solution-visual-count");
  document.querySelector("[data-skip-showcase]").addEventListener("click", () => scrollToDestination("cifras"));
  let activeIndex = -1;
  return () => {
    const { index, progress } = getScrollProgress(steps);
    if (index !== activeIndex) {
      activeIndex = index;
      title.textContent = homeSolutions[index][0];
      count.textContent = `0${index+1} / 0${homeSolutions.length}`;
      images.forEach((image, i) => image.classList.toggle("is-active", i === index));
      steps.forEach((step, i) => step.classList.toggle("is-active", i === index));
    }
    layout.style.setProperty("--solutions-progress", `${progress * 100}%`);
    layout.style.setProperty("--solutions-shift", `${progress * 70}px`);
    layout.style.setProperty("--solutions-image-shift", `${-progress * 24}px`);
  };
}

function setupStory() {
  const layout = document.querySelector(".story-layout");
  if (!layout) return null;
  const steps = [...layout.querySelectorAll("[data-story-step]")];
  const buttons = [...document.querySelectorAll("[data-year]")];
  const year = document.getElementById("story-year");
  const caption = document.getElementById("story-caption");
  let activeIndex = -1;

  buttons.forEach((button, index) => button.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    steps[index].scrollIntoView({ behavior, block:"start" });
  }));
  return () => {
    const { index, progress } = getScrollProgress(steps);
    if (index !== activeIndex) {
      activeIndex = index;
      year.textContent = milestones[index][0];
      caption.textContent = milestones[index][1];
      steps.forEach((step, i) => step.classList.toggle("is-active", i === index));
      buttons.forEach((button, i) => {
        button.classList.toggle("active", i === index);
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    }
    layout.style.setProperty("--story-progress", `${progress * 100}%`);
    layout.style.setProperty("--story-move", `${-progress * 18}px`);
    layout.style.setProperty("--story-shift", `${progress * 50}px`);
    layout.style.setProperty("--story-rotation", `${progress * 90}deg`);
  };
}

function setupRevealAnimations() {
  if (revealObserver) revealObserver.disconnect();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    document.body.classList.remove("motion-ready");
    return;
  }

  document.body.classList.add("motion-ready");
  const selector = [
    "main .page-hero-content",
    "main .section-heading",
    "main .two-col",
    "main .content-split",
    "main .filter-row",
    "main .map-layout > *",
    "main .parking-feature",
    "main .kpi-layout > *",
    "main .tech-grid > *",
    "main .card-grid > *",
    "main .job-grid > *",
    "main .team-grid > *",
    "main .faq-list > *",
    "main .badge-row > *",
    "main .feature-line > *",
    "main .timeline-content",
    "main .form-side",
    "main .form-map",
    "main .cta-band",
    "footer .footer-grid > *"
  ].join(",");
  const targets = document.querySelectorAll(selector);
  const siblingIndexes = new Map();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold:0.08, rootMargin:"0px 0px -5% 0px" });

  targets.forEach(target => {
    if (target.closest(".reveal")) return;
    target.classList.add("reveal");
    const parent = target.parentElement;
    const index = siblingIndexes.get(parent) || 0;
    siblingIndexes.set(parent, index + 1);
    target.style.setProperty("--reveal-delay", `${Math.min(index * 75, 375)}ms`);
    revealObserver.observe(target);
  });
}

function renderPage(page, query = "") {
  const renderers = { home, admin:adminPage, contact:()=>contactPage(query), where:wherePage, jobs:jobsPage, ora:()=>solutionPage("ora"), parkings:()=>solutionPage("parkings"), tow:()=>solutionPage("tow"), suppliers:supplierPage, user:()=>userPage("user",query), userTow:()=>userPage("userTow",query), userParking:()=>userPage("userParking",query), parking:parkingDetail, about:aboutPage, case:()=>caseStudyPage(query), job:()=>jobDetailPage(query), mobility:()=>placeholderPage("mobility"), zbe:()=>placeholderPage("zbe"), infrastructure:()=>placeholderPage("infrastructure"), technology:()=>placeholderPage("technology"), sustainability:()=>placeholderPage("sustainability") };
  if (!Object.prototype.hasOwnProperty.call(renderers, page)) throw new Error(`Página desconocida: ${page}`);
  return renderers[page]();
}

function redirectLegacyRoute() {
  if (!location.hash.startsWith("#/")) return false;
  try {
    location.replace(routeUrl(location.hash.slice(2)));
    return true;
  } catch (error) {
    console.error("No se pudo resolver la ruta anterior:", error);
    return false;
  }
}

function bindInteractions(page) {
  const headerEl = document.getElementById("site-header");
  const hero = document.querySelector(".home-hero");
  const heroVideo = hero && hero.querySelector(".hero-video");
  if (heroVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.addEventListener("playing", () => hero.classList.add("video-ready"), { once:true });
    heroVideo.addEventListener("error", () => hero.classList.add("video-fallback"), { once:true });
    const playback = heroVideo.play();
    if (playback) playback.catch(() => hero.classList.add("video-fallback"));
  }
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (page === "where") setupOperationsGlobe();
  if (menuToggle && nav) menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-group > button").forEach(button => button.addEventListener("click", () => {
    const group = button.parentElement;
    const open = !group.classList.contains("open");
    document.querySelectorAll(".nav-group.open").forEach(item => {
      item.classList.remove("open");
      item.querySelector(":scope > button").setAttribute("aria-expanded", "false");
    });
    group.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  }));
  document.querySelectorAll(".main-nav a").forEach(anchor => anchor.addEventListener("click", () => {
    if (anchor.pathname === location.pathname && anchor.hash) closeNavigation();
  }));
  if (scrollHandler) window.removeEventListener("scroll", scrollHandler);
  const backToTop = document.querySelector(".back-to-top");
  const visualUpdates = [setupStory(), setupSolutionsShowcase()].filter(Boolean);
  scrollHandler = () => {
    if (headerEl) headerEl.classList.toggle("is-solid", window.scrollY > 10);
    backToTop.hidden = window.scrollY < Math.max(500, window.innerHeight * .7);
    if (visualUpdates.length && !storyFrame) storyFrame = requestAnimationFrame(() => {
      storyFrame = 0;
      visualUpdates.forEach(update => update());
    });
  };
  window.addEventListener("scroll", scrollHandler, { passive:true });
  scrollHandler();
  backToTop.addEventListener("click", () => {
    document.querySelector("main").focus({ preventScroll:true });
    scrollToDestination();
  });
  document.querySelectorAll(".faq-list").forEach(list => list.addEventListener("click", event => {
    const button = event.target.closest(".faq-question");
    if (button) button.parentElement.classList.toggle("open");
  }));
  const userDetails = document.getElementById("user-service-details");
  if (userDetails) {
    const updateSite = site => {
      const data = locations[site.services[0]];
      userDetails.dataset.selectedSite = site.id;
      userDetails.querySelector(".globe-kicker").textContent = site.serviceName;
      document.getElementById("location-title").textContent = `${site.city} · ${data.name}`;
      document.getElementById("location-copy").textContent = data.text;
      const links = userDetails.querySelectorAll("a");
      links[0].href = routeUrl(site.route);
      links[1].href = routeUrl(site.services[0] === "parking" ? "parking" : site.services[0]);
      const faqLinks = document.querySelectorAll("#user-faq-actions a");
      faqLinks[0].href = routeUrl(site.route);
      faqLinks[1].href = routeUrl(site.services[0] === "parking" ? "parking" : site.services[0]);
      document.getElementById("faq-service-label").textContent = `${site.city} · ${site.serviceName}`;
      document.getElementById("user-faq-list").innerHTML = data.faq.map(question => `<div class="faq-item"><button class="faq-question">${question}</button><div class="faq-answer">Para obtener información actualizada, accede al portal del servicio de tu municipio.</div></div>`).join("");
      document.querySelectorAll("[data-user-site]").forEach(item => {
        const selected = item.dataset.userSite === site.id;
        item.classList.toggle("is-selected",selected);
        item.setAttribute("aria-pressed",String(selected));
      });
    };
    document.querySelectorAll("[data-user-filter]").forEach(button => button.addEventListener("click",() => {
      const service = button.dataset.userFilter;
      location.href = routeUrl(service === "all" ? "user" : `user?service=${service}`);
    }));
    document.querySelectorAll("[data-user-site]").forEach(button => button.addEventListener("click",() => {
      const site = operatingSites.find(item => item.id === button.dataset.userSite);
      if (site) updateSite(site);
    }));
    document.querySelector("[data-user-search]").addEventListener("submit",event => {
      event.preventDefault();
      const term = event.currentTarget.querySelector("input").value.trim().toLocaleLowerCase("es");
      const status = document.getElementById("user-search-status");
      if (!term) {
        status.textContent = "Introduce una ciudad o zona para buscar.";
        return;
      }
      const visibleSiteIds = new Set([...document.querySelectorAll("[data-user-site]")].map(item => item.dataset.userSite));
      const match = operatingSites.find(site => {
        const searchable = `${site.city} ${site.region} ${site.serviceName}`.toLocaleLowerCase("es");
        return visibleSiteIds.has(site.id) && searchable.includes(term);
      });
      if (match) {
        updateSite(match);
        status.textContent = `Servicio localizado en ${match.city}.`;
      } else {
        status.textContent = "No hay ubicaciones de muestra que coincidan con la búsqueda y el servicio seleccionados.";
      }
    });
  }
  document.querySelectorAll("[data-form]").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    const message = form.querySelector(".success-message");
    if (message) message.classList.add("visible");
    form.reset();
  }));
  const contactProfile = document.getElementById("contact-profile");
  if (contactProfile) contactProfile.addEventListener("change", () => {
    document.querySelectorAll("[data-contact-profile]").forEach(form => {
      form.hidden = form.dataset.contactProfile !== contactProfile.value;
    });
  });
  document.querySelectorAll("[data-profile]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-profile]").forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    const profiles = {
      admin:["Soluciones integrales para Ayuntamientos y Entidades Públicas","Consultoría de movilidad, modernización de gestión, licitaciones y tecnología para una gestión integral de estacionamiento regulado con cuadros de mando en tiempo real."],
      user:["Accede a los servicios de movilidad de tu ciudad","Encuentra información de estacionamiento regulado, aparcamientos y grúa municipal en tu localidad."],
      suppliers:["Colabora con Grupo Setex","Alianzas, integraciones tecnológicas y compras para transformar la movilidad urbana."],
      jobs:["Trabaja con nosotros","Conoce nuestra cultura corporativa, las oportunidades profesionales y cómo formar parte de Setex."]
    };
    const [title,copy] = profiles[button.dataset.profile];
    const panel = document.getElementById("profile-panel");
    panel.innerHTML = `<h3>${title}</h3><p>${copy}</p>${link(button.dataset.profile,"Más información →","button button-green button-small")}`;
    panel.classList.remove("panel-updated");
    requestAnimationFrame(() => panel.classList.add("panel-updated"));
  }));
  document.querySelectorAll("[data-spontaneous]").forEach(button => button.addEventListener("click", () => {
    const form = document.getElementById("job-form");
    form.style.display = form.style.display === "none" ? "grid" : "none";
  }));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { pageFiles, detailFiles, renderPage, routeUrl };
} else if (!redirectLegacyRoute()) {
  const page = document.body.dataset.page;
  if (location.search && ["contact","user","userTow","userParking"].includes(page)) {
    document.getElementById("app").innerHTML = renderPage(page, location.search.slice(1));
  }
  setupRevealAnimations();
  bindInteractions(page);
  window.addEventListener("hashchange", redirectLegacyRoute);
}
