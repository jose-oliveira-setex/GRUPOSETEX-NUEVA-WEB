if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// =========================================================
// ANIMACIONES E INTERACCIONES — ADMINISTRACIONES PÚBLICAS V2 (BASE V11)
// =========================================================

gsap.registerPlugin(ScrollTrigger);

// 1. Smooth Scroll inercial con Lenis
let lenis = null;
if (typeof Lenis !== 'undefined') {
  lenis = new Lenis({
    duration: 1.45,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.82,
    touchMultiplier: 1.15
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

// 2. Apertura del Hero con expansión de marco (Clip-Path / Scale Reveal)
window.addEventListener('DOMContentLoaded', () => {
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .fromTo(
      '#hero-media-reveal',
      {
        clipPath: 'inset(3.5% 4% 3.5% 4% round 28px)',
        opacity: 0
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        opacity: 1,
        duration: 1.25,
        ease: 'power3.inOut'
      }
    )
    .fromTo(
      '.hero-bg-media',
      { scale: 1.12 },
      { scale: 1, duration: 1.45, ease: 'power2.out' },
      '<'
    )
    .from('.navbar', { y: -14, opacity: 0, duration: 0.65 }, '-=0.85')
    .from('.hero-animate-title .line-inner', { yPercent: 108, duration: 0.85, stagger: 0.14 }, '-=0.65')
    .from('.hero-animate-sub', { y: 18, opacity: 0, duration: 0.7 }, '-=0.5')
    .from('.hero-animate-cta .btn-pill', { y: 16, opacity: 0, duration: 0.65, stagger: 0.1 }, '-=0.45');
});

// 3. Revelación de titulares por máscara
gsap.utils.toArray('.masked-heading').forEach((heading) => {
  const lines = heading.querySelectorAll('.line-inner');
  if (!lines.length) return;

  gsap.from(lines, {
    yPercent: 108,
    duration: 0.85,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: heading,
      start: 'top 86%',
      once: true
    }
  });
});

// 4. Revelado suave de bloques
gsap.utils.toArray('.reveal-block').forEach((block) => {
  gsap.from(block, {
    y: 22,
    opacity: 0,
    duration: 0.75,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: block,
      start: 'top 88%',
      once: true
    }
  });
});

// 5. Pestañas interactivas de Solvencia Acreditada
const solvencyTabsData = [
  {
    eyebrow: 'RESPALDO CONTRACTUAL',
    title: 'La solvencia es un aval',
    copy1: 'En Grupo Setex entendemos la colaboración público-privada desde el máximo rigor técnico y administrativo. Contamos con las clasificaciones empresariales más exigentes para ejecutar contratos de servicios y concesiones de obra o servicio público en municipios de cualquier escala.',
    copy2: 'Nuestro equipo jurídico y de licitaciones acompaña a cada entidad desde el diseño de pliegos y ordenanzas hasta la implantación operativa y el seguimiento continuo de indicadores de calidad (KPIs).',
    badge: 'Clasificación máxima en servicios urbanos',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85'
  },
  {
    eyebrow: 'ESTABILIDAD Y TRANSPARENCIA',
    title: 'Solidez económico-financiera y rigor jurídico',
    copy1: 'Más de cuatro décadas de trayectoria continuada avalan nuestra capacidad de inversión, financiación de infraestructuras tecnológicas y cumplimiento estricto de los marcos de contratación del sector público (LCSP).',
    copy2: 'Garantizamos modelos de gestión transparentes con conciliación financiera automatizada y auditoría externa permanente.',
    badge: 'Cumplimiento integral LCSP y auditoría',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85'
  },
  {
    eyebrow: 'DESPLIEGUE INMEDIATO',
    title: 'Capacidad técnica y medios propios en calle',
    copy1: 'Disponemos de centros operativos locales, flotas de bajas emisiones, talleres de mantenimiento y equipos humanos especializados preparados para garantizar la continuidad del servicio desde el primer día.',
    copy2: 'Nuestra ingeniería propia permite adaptar parquímetros, sensores y plataformas de control a las ordenanzas específicas de cada ayuntamiento.',
    badge: 'Operativa propia 24/7 en más de 200 municipios',
    img: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=1200&q=85'
  }
];

const tabButtons = document.querySelectorAll('.solvency-tab');
const tabEyebrow = document.getElementById('tab-eyebrow');
const tabTitle = document.getElementById('tab-title');
const tabCopy1 = document.getElementById('tab-copy-1');
const tabCopy2 = document.getElementById('tab-copy-2');
const tabBadgeText = document.getElementById('tab-badge-text');
const tabImage = document.getElementById('tab-image');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = parseInt(btn.dataset.tab, 10);
    const data = solvencyTabsData[idx];
    if (!data) return;

    tabButtons.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');

    if (tabEyebrow) tabEyebrow.textContent = data.eyebrow;
    if (tabTitle) tabTitle.textContent = data.title;
    if (tabCopy1) tabCopy1.textContent = data.copy1;
    if (tabCopy2) tabCopy2.textContent = data.copy2;
    if (tabBadgeText) tabBadgeText.textContent = data.badge;
    if (tabImage) tabImage.src = data.img;
  });
});

// 6. Micro-interacciones magnéticas en botones (radio 6px)
document.querySelectorAll('.magnetic-pill').forEach((btn) => {
  const arrow = btn.querySelector('.arrow');

  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, { x: relX * 0.14, y: relY * 0.18, duration: 0.3, ease: 'power2.out' });
    if (arrow) {
      gsap.to(arrow, { x: 4 + relX * 0.08, duration: 0.3, ease: 'power2.out' });
    }
  });

  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
    if (arrow) {
      gsap.to(arrow, { x: 0, duration: 0.35, ease: 'power2.out' });
    }
  });
});

// 7. Contadores numéricos (Count-Up)
gsap.utils.toArray('[data-target]').forEach((counter) => {
  const target = parseFloat(counter.dataset.target);
  const prefix = counter.dataset.prefix || '';
  const suffix = counter.dataset.suffix || '';
  const obj = { val: 0 };

  gsap.to(obj, {
    val: target,
    duration: 1.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: counter,
      start: 'top 88%',
      once: true
    },
    onUpdate: () => {
      const formatted = Math.round(obj.val).toLocaleString('es-ES');
      counter.textContent = `${prefix}${formatted}${suffix}`;
    }
  });
});

// 8. Soporte táctil para desplegables
const dropdownParents = document.querySelectorAll('.nav-item.has-dropdown');
dropdownParents.forEach((parent) => {
  const trigger = parent.querySelector('.nav-link-trigger');
  if (!trigger) return;

  trigger.addEventListener('click', (e) => {
    const isTouchOrSmall = window.matchMedia('(hover: none)').matches;
    if (isTouchOrSmall) {
      e.preventDefault();
      const willOpen = !parent.classList.contains('is-open');
      dropdownParents.forEach((p) => p.classList.remove('is-open'));
      if (willOpen) parent.classList.add('is-open');
    }
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-item.has-dropdown')) {
    dropdownParents.forEach((p) => p.classList.remove('is-open'));
  }
});

}
