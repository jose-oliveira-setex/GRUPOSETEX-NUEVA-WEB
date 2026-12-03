if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
// =========================================================
// EFECTOS DE MOVIMIENTO Y SCROLL — GRUPO SETEX (v11)
// 1. Smooth Scroll inercial con Lenis sincronizado con GSAP ScrollTrigger
// 2. Apertura de Hero con expansión de marco (Clip-Path / Scale Reveal)
// 3. Revelación de titulares por máscara (Masked Line Reveal)
// 4. Resaltado progresivo de texto al hacer scroll (Scrub Text Opacity)
// 5. Secciones ancladas / sincronizadas al scroll (Pinned Scroll / Sticky Stage)
// 6. Micro-interacciones en botones cápsula e iconos (Hover Pill & Magnetic Arrow)
// 7. Contadores numéricos (Count-Up)
// =========================================================

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------
// 1. SMOOTH SCROLL INERCIAL CON LENIS
// ---------------------------------------------------------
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

// ---------------------------------------------------------
// 2. APERTURA DE HERO CON EXPANSIÓN DE MARCO (CLIP-PATH / SCALE REVEAL)
// ---------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .fromTo(
      '#hero-media-reveal',
      {
        clipPath: 'inset(3.5% 4% 3.5% 4% round 28px)'
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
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
    .from(
      '.navbar',
      {
        y: -16,
        opacity: 0,
        duration: 0.7
      },
      '-=0.85'
    )
    .from(
      '.hero-animate-title .line-inner',
      {
        yPercent: 108,
        duration: 0.85,
        stagger: 0.14
      },
      '-=0.7'
    )
    .from(
      '.hero-animate-sub',
      {
        y: 22,
        opacity: 0,
        duration: 0.75
      },
      '-=0.5'
    )
    .from(
      '.hero-animate-cta .btn-pill',
      {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1
      },
      '-=0.45'
    );
});

// ---------------------------------------------------------
// 3. REVELACIÓN DE TITULARES POR MÁSCARA (MASKED LINE REVEAL)
// ---------------------------------------------------------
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

// Revelado suave de bloques complementarios
gsap.utils.toArray('.reveal-block').forEach((block) => {
  gsap.from(block, {
    y: 24,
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

// ---------------------------------------------------------
// 4. RESALTADO PROGRESIVO DE TEXTO AL HACER SCROLL (SCRUB TEXT OPACITY)
// ---------------------------------------------------------
const manifestoEl = document.getElementById('scrub-manifesto');
if (manifestoEl) {
  const rawText = manifestoEl.textContent.trim();
  const words = rawText.split(/\s+/);
  manifestoEl.innerHTML = words
    .map((w) => `<span class="scrub-word">${w}</span>`)
    .join(' ');

  const wordEls = manifestoEl.querySelectorAll('.scrub-word');
  gsap.fromTo(
    wordEls,
    { opacity: 0.2 },
    {
      opacity: 1,
      stagger: 0.035,
      ease: 'none',
      scrollTrigger: {
        trigger: manifestoEl,
        start: 'top 82%',
        end: 'bottom 50%',
        scrub: 0.6
      }
    }
  );
}

// ---------------------------------------------------------
// 5. SECCIÓN ANCLADA / SINCRONIZADA AL SCROLL (PINNED SCROLL / STICKY STAGE)
// ---------------------------------------------------------
const solutionsSection = document.getElementById('soluciones');
const solutionItems = document.querySelectorAll('.solution-item');
const solutionMedias = document.querySelectorAll('.solution-media');
const dotBtns = document.querySelectorAll('.dot-btn');
const counterEl = document.getElementById('solutions-counter');
const totalSolutions = solutionItems.length;
let currentSolutionIndex = 0;

function setActiveSolution(index) {
  if (index === currentSolutionIndex && solutionItems[index]?.classList.contains('is-active')) return;
  currentSolutionIndex = index;

  solutionItems.forEach((item, idx) => item.classList.toggle('is-active', idx === index));
  solutionMedias.forEach((media, idx) => media.classList.toggle('is-active', idx === index));
  dotBtns.forEach((dot, idx) => dot.classList.toggle('is-active', idx === index));

  if (counterEl) {
    counterEl.textContent = `0${index + 1} / 0${totalSolutions}`;
  }
}

let solutionsPinTrigger = null;
if (solutionsSection && totalSolutions > 0) {
  gsap.matchMedia().add('(min-width: 961px)', () => {
  solutionsPinTrigger = ScrollTrigger.create({
    trigger: solutionsSection,
    start: 'top top',
    end: () => `+=${totalSolutions * 68}%`,
    pin: true,
    pinSpacing: true,
    scrub: 0.3,
    anticipatePin: 1,
    onUpdate: (self) => {
      const idx = Math.min(
        totalSolutions - 1,
        Math.floor(self.progress * totalSolutions)
      );
      setActiveSolution(idx);
    }
  });
    return () => { solutionsPinTrigger = null; };
  });
}

function goToSolution(idx) {
  setActiveSolution(idx);
  if (solutionsPinTrigger) {
    const targetProgress = (idx + 0.15) / totalSolutions;
    const scrollPos =
      solutionsPinTrigger.start +
      (solutionsPinTrigger.end - solutionsPinTrigger.start) * targetProgress;

    if (lenis) {
      lenis.scrollTo(scrollPos, { duration: 0.9 });
    } else {
      window.scrollTo({ top: scrollPos, behavior: 'smooth' });
    }
  }
}

dotBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = parseInt(btn.dataset.index, 10);
    goToSolution(idx);
  });
});

document.querySelectorAll('[data-solution-link]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const idx = parseInt(link.dataset.solutionLink, 10);
    if (!Number.isNaN(idx)) {
      e.preventDefault();
      goToSolution(idx);
    }
    document.querySelectorAll('.nav-item.has-dropdown').forEach((item) => item.classList.remove('is-open'));
  });
});

// ---------------------------------------------------------
// 6. MICRO-INTERACCIONES EN BOTONES CÁPSULA E ICONOS (MAGNETIC ARROW & PILL)
// ---------------------------------------------------------
document.querySelectorAll('.magnetic-pill').forEach((btn) => {
  const arrow = btn.querySelector('.arrow');

  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: relX * 0.14,
      y: relY * 0.18,
      duration: 0.3,
      ease: 'power2.out'
    });

    if (arrow) {
      gsap.to(arrow, {
        x: 5 + relX * 0.08,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  });

  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: 'elastic.out(1, 0.5)'
    });
    if (arrow) {
      gsap.to(arrow, {
        x: 0,
        duration: 0.35,
        ease: 'power2.out'
      });
    }
  });
});

// ---------------------------------------------------------
// 7. CONTADORES NUMÉRICOS (COUNT-UP)
// ---------------------------------------------------------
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

// ---------------------------------------------------------
// SOPORTE TÁCTIL / CLIC PARA DESPLEGABLES DE NAVEGACIÓN
// ---------------------------------------------------------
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
