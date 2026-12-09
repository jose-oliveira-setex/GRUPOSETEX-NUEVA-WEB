document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuButton = document.querySelector(".mock-menu-toggle");
const menu = document.getElementById("mock-menu");
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
}

document.querySelectorAll(".nav-item.has-dropdown").forEach(item => {
  const link = item.querySelector(".nav-link-trigger");
  if (!link) return;
  item.addEventListener("focusin", () => link.setAttribute("aria-expanded", "true"));
  item.addEventListener("focusout", event => {
    if (!item.contains(event.relatedTarget)) link.setAttribute("aria-expanded", "false");
  });
});

const items = [...document.querySelectorAll(".solution-item")];
const medias = [...document.querySelectorAll(".solution-media")];
const dots = [...document.querySelectorAll(".dot-btn")];
function syncSolutions() {
  items.forEach(item => {
    const inactive = !item.classList.contains("is-active");
    item.inert = inactive;
    item.setAttribute("aria-hidden", String(inactive));
  });
  medias.forEach(media => media.setAttribute("aria-hidden", String(!media.classList.contains("is-active"))));
  dots.forEach(dot => dot.setAttribute("aria-pressed", String(dot.classList.contains("is-active"))));
}
if (items.length) {
  syncSolutions();
  const observer = new MutationObserver(syncSolutions);
  items.forEach(item => observer.observe(item, { attributes: true, attributeFilter: ["class"] }));
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) {
    dots.forEach((dot, index) => dot.addEventListener("click", () => {
      items.forEach((item, i) => item.classList.toggle("is-active", i === index));
      medias.forEach((media, i) => media.classList.toggle("is-active", i === index));
      dots.forEach((button, i) => button.classList.toggle("is-active", i === index));
      document.getElementById("solutions-counter").textContent = `0${index + 1} / 0${items.length}`;
      syncSolutions();
    }));
  }
}

const partnerCarousel = document.querySelector(".partners-marquee-wrapper");
if (partnerCarousel) {
  const track = partnerCarousel.querySelector(".partners-marquee-track");
  const firstGroup = track.querySelector(".partners-marquee-group");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let cycleWidth = 0;
  let position = 0;
  let dragging = false;
  let touching = false;
  let pauseUntil = 0;
  let startX = 0;
  let startPosition = 0;
  let visible = false;
  let lastFrame = 0;

  function wrapPosition(value) {
    return cycleWidth + ((value - cycleWidth) % cycleWidth + cycleWidth) % cycleWidth;
  }

  function sizeCarousel() {
    const newWidth = firstGroup.getBoundingClientRect().width;
    if (!newWidth || !partnerCarousel.clientWidth) return;
    const offset = cycleWidth ? position % cycleWidth : 0;
    cycleWidth = newWidth;
    while (track.scrollWidth < partnerCarousel.clientWidth + cycleWidth * 2 + 2) {
      const copy = firstGroup.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    }
    position = wrapPosition(cycleWidth + offset);
    partnerCarousel.scrollLeft = position;
  }

  sizeCarousel();
  window.addEventListener("resize", sizeCarousel);

  partnerCarousel.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") {
      touching = true;
      return;
    }
    if (event.button !== 0 || !cycleWidth) return;
    dragging = true;
    startX = event.clientX;
    startPosition = partnerCarousel.scrollLeft;
    partnerCarousel.setPointerCapture(event.pointerId);
    partnerCarousel.classList.add("is-dragging");
    event.preventDefault();
  });
  partnerCarousel.addEventListener("pointermove", event => {
    if (!dragging) return;
    position = wrapPosition(startPosition - (event.clientX - startX));
    partnerCarousel.scrollLeft = position;
  });
  function stopDragging() {
    if (touching) {
      touching = false;
      pauseUntil = performance.now() + 800;
    }
    dragging = false;
    partnerCarousel.classList.remove("is-dragging");
    position = partnerCarousel.scrollLeft;
  }
  partnerCarousel.addEventListener("pointerup", stopDragging);
  partnerCarousel.addEventListener("pointercancel", stopDragging);
  partnerCarousel.addEventListener("lostpointercapture", stopDragging);
  partnerCarousel.addEventListener("wheel", () => { pauseUntil = performance.now() + 800; }, { passive: true });
  partnerCarousel.addEventListener("scroll", () => {
    if (dragging || touching || performance.now() < pauseUntil || partnerCarousel.matches(":hover, :focus-within") || motionPreference.matches) {
      position = partnerCarousel.scrollLeft;
    }
  }, { passive: true });

  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    lastFrame = 0;
  }).observe(partnerCarousel);
  function animatePartners(time) {
    if (visible && cycleWidth && !motionPreference.matches && !dragging && !touching && time >= pauseUntil && !partnerCarousel.matches(":hover, :focus-within")) {
      if (lastFrame) {
        position = wrapPosition(position + Math.min(time - lastFrame, 50) * 0.045);
        partnerCarousel.scrollLeft = position;
      }
      lastFrame = time;
    } else {
      lastFrame = 0;
    }
    requestAnimationFrame(animatePartners);
  }
  requestAnimationFrame(animatePartners);
}

if (reducedMotion) {
  document.querySelectorAll("video[autoplay]").forEach(video => {
    video.pause();
    video.removeAttribute("autoplay");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const backToTopButton = document.querySelector(".back-to-top");
  if (backToTopButton && !document.getElementById("app")) {
    const updateBackToTop = () => { backToTopButton.hidden = window.scrollY < Math.max(500, window.innerHeight * 0.7); };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTopButton.addEventListener("click", () => {
      if (typeof lenis !== "undefined" && lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }
});
