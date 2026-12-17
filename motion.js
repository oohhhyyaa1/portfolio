// Motion that reacts to how fast you scroll. Uses the GSAP already loaded by the page.
// scene.js reads window.scrollEnergy; the "Pause motion" button sets data-motion="off".
(() => {
  window.scrollEnergy = 0;
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // A band of skill names that drifts, speeds up with scrolling and follows its direction.
  const names = PORTFOLIO_DATA.stack.flatMap(group => group.skills.map(skill => skill.name));
  const band = document.createElement("div");
  band.className = "marquee";
  band.setAttribute("aria-hidden", "true");
  const run = names.map(name => `<span>${esc(name)}</span>`).join("");
  band.innerHTML = `<div class="marquee-track">${run}${run}</div>`;
  document.querySelector("#projects").before(band);
  const track = band.firstElementChild;

  // Everything below plays forward on the way down and rewinds on the way up.
  const scrub = (selector, from, start = "top 96%", end = "top 62%") =>
    gsap.utils.toArray(selector).forEach((el, i) => gsap.from(el, {
      ...(typeof from === "function" ? from(i) : from), ease: "none",
      scrollTrigger: { trigger: el, start, end, scrub: 0.5 }
    }));
  scrub(".project-info", i => ({ x: i % 2 ? 70 : -70, opacity: 0.15 }));
  scrub(".project-side", i => ({ x: i % 2 ? -40 : 40, opacity: 0 }));
  scrub(".skill", i => ({ y: 36, rotateX: -60, opacity: 0.1, transformPerspective: 600 }), "top 98%", "top 78%");
  scrub(".detail-list li", { x: 60, opacity: 0.1 }, "top 95%", "top 70%");
  scrub(".timeline-item .tag", i => ({ scale: 0.4, opacity: 0 }));

  const skew = gsap.utils.toArray("#projects-list, #stack-list, #experience-list");
  let last = scrollY, energy = 0, offset = 0, direction = 1;
  gsap.ticker.add((time, delta) => {
    const paused = document.documentElement.dataset.motion === "off";
    const moved = scrollY - last;
    last = scrollY;
    if (moved) direction = Math.sign(moved);
    // Speed rises quickly with the scroll and eases back to rest.
    const speed = paused ? 0 : gsap.utils.clamp(-1, 1, moved / 60);
    energy += (speed - energy) * 0.12;
    if (Math.abs(energy) < 0.001) energy = 0;
    window.scrollEnergy = energy;
    gsap.set(skew, { skewY: energy * 2.2 });
    if (paused) return;
    const half = track.scrollWidth / 2;
    offset = (offset + direction * delta * (0.04 + Math.abs(energy) * 0.9) + half) % half;
    track.style.transform = `translateX(${-offset}px) skewX(${-energy * 14}deg)`;
  });
})();
