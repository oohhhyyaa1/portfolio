// Three.js motion layered over the existing theme. The page works without it.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const hero = document.querySelector("#overview");
const card = document.querySelector(".portrait-card");
const toggle = document.querySelector("#motion");

function layer(parent, className, z) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.domElement.className = className;
  renderer.domElement.setAttribute("aria-hidden", "true");
  parent.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = z;
  return { renderer, scene, camera, parent };
}

// A full-screen world behind the page: a wave floor, drifting stars and wireframe
// solids that the camera travels past as you scroll.
const field = layer(document.body, "scroll-field", 14);
const COLS = 80, ROWS = 70;
const positions = new Float32Array(COLS * ROWS * 3);
for (let i = 0; i < COLS * ROWS; i++) {
  positions[i * 3] = (i % COLS - COLS / 2) * 0.6;
  positions[i * 3 + 2] = (Math.floor(i / COLS) - ROWS / 2) * 0.6;
}
const dots = new THREE.BufferGeometry();
dots.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const dotMaterial = new THREE.PointsMaterial({ size: 0.07 });
const wave = new THREE.Points(dots, dotMaterial);
wave.position.y = -5;
field.scene.add(wave);

const DEPTH = 60;
const starPositions = new Float32Array(500 * 3).map((_, i) =>
  i % 3 === 2 ? -Math.random() * DEPTH : (Math.random() - 0.5) * (i % 3 ? 20 : 34));
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
const stars = new THREE.Points(starGeometry, dotMaterial);
field.scene.add(stars);

const solidMaterial = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.45 });
const solids = [new THREE.IcosahedronGeometry(1.6, 1), new THREE.TorusGeometry(1.4, 0.45, 10, 40),
  new THREE.OctahedronGeometry(1.7), new THREE.DodecahedronGeometry(1.5), new THREE.TorusKnotGeometry(1, 0.3, 70, 8)]
  .map((geometry, i) => {
    const mesh = new THREE.Mesh(geometry, solidMaterial);
    mesh.userData = { side: i % 2 ? -1 : 1, at: i / 5 };
    field.scene.add(mesh);
    return mesh;
  });

// A wireframe knot behind the monogram.
const shape = layer(card, "hero-shape", 6);
const knotMaterial = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.5 });
const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.5, 0.42, 90, 10), knotMaterial);
shape.scene.add(knot);

const layers = [field, shape];
const bar = document.body.appendChild(Object.assign(document.createElement("div"), { className: "scroll-progress" }));
bar.setAttribute("aria-hidden", "true");
let progress = 0, eased = 0;
const measure = () => {
  progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  bar.style.transform = `scaleX(${progress})`;
};
function recolor() {
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  dotMaterial.color.set(accent);
  knotMaterial.color.set(accent);
  solidMaterial.color.set(accent);
}
function resize() {
  for (const { renderer, camera, parent } of layers) {
    const w = parent === document.body ? innerWidth : parent.clientWidth;
    const h = parent === document.body ? innerHeight : parent.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}

let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let visible = true, frame = 0, last = 0, time = 0, boost = 0;
const pointer = { x: 0, y: 0 };

function draw(now) {
  frame = 0;
  if (playing) time += Math.min((now - last) / 1000 || 0, 0.05);
  last = now;
  for (let i = 0; i < COLS * ROWS; i++) {
    positions[i * 3 + 1] = Math.sin(positions[i * 3] * 0.5 + time + eased * 14) * 0.55 + Math.cos(positions[i * 3 + 2] * 0.6 + time * 0.7 + eased * 22) * 0.45;
  }
  dots.attributes.position.needsUpdate = true;
  const energy = playing ? window.scrollEnergy || 0 : 0;
  const rush = Math.abs(energy);
  wave.scale.y = 1 + rush * 2.2;
  dotMaterial.size = 0.07 + rush * 0.09;
  boost += energy * 0.12;
  field.camera.fov = 50 + rush * 14;
  field.camera.updateProjectionMatrix();
  knot.rotation.set(time * 0.25 + pointer.y, time * 0.35 + pointer.x, 0);
  // The camera follows the scroll position, smoothed; paused visitors get a still scene.
  if (playing) eased += (progress - eased) * 0.08;
  field.camera.position.x += (pointer.x * 1.5 - field.camera.position.x) * 0.05;
  field.camera.position.y = -eased * 2;
  field.camera.rotation.z = Math.sin(eased * Math.PI * 2) * 0.08;
  stars.position.z = (((eased * DEPTH * 0.8 + time * 0.4 + boost * 4) % DEPTH) + DEPTH) % DEPTH * 0.5;
  stars.rotation.z = eased * 1.6;
  const spread = Math.min(9, 7 * field.camera.aspect);
  for (const mesh of solids) {
    const { side, at } = mesh.userData;
    const near = eased - at; // 0 when the solid is level with the reader
    mesh.position.set(side * (spread - near * 2), near * 22 - 1, -4 + near * 6);
    mesh.rotation.set(time * 0.3 + eased * 6 + boost, time * 0.2 + eased * 9 + boost * 1.4, 0);
    mesh.scale.setScalar(1 + rush * 0.5);
  }
  for (const { renderer, scene, camera } of layers) renderer.render(scene, camera);
  if (playing && visible) request();
}
function request() { frame ||= requestAnimationFrame(draw); }

const label = () => { toggle.textContent = playing ? "Pause motion" : "Play motion"; document.documentElement.dataset.motion = playing ? "on" : "off"; };
toggle.hidden = false;
toggle.addEventListener("click", () => { playing = !playing; label(); request(); });
label();

addEventListener("pointermove", e => {
  if (!playing) return;
  pointer.x = e.clientX / innerWidth - 0.5;
  pointer.y = e.clientY / innerHeight - 0.5;
});
new MutationObserver(() => { recolor(); request(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
addEventListener("scroll", () => { measure(); request(); }, { passive: true });
addEventListener("resize", () => { resize(); measure(); request(); });
new ResizeObserver(() => { resize(); measure(); request(); }).observe(hero);
document.addEventListener("visibilitychange", () => { visible = !document.hidden; if (visible) request(); });

// Scroll-scrubbed movement inside the sections (GSAP is already loaded by the page).
if (window.gsap && window.ScrollTrigger && playing) {
  const scrub = (targets, from, to, trigger) => gsap.utils.toArray(targets).forEach(el =>
    gsap.fromTo(el, from, { ...to, ease: "none", scrollTrigger: { trigger: trigger ? el.closest(trigger) : el, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
  scrub(".project-preview", { rotateY: -18, rotateX: 8, y: 24, transformPerspective: 700 }, { rotateY: 8, rotateX: -4, y: -24 }, ".project");
  scrub(".preview-shot", { scale: 1.25 }, { scale: 1 }, ".project");
  scrub(".section-symbol", { rotate: -180 }, { rotate: 180 });
  scrub(".section-intro", { x: -30 }, { x: 14 });
  gsap.to(".hero-main", { y: 90, opacity: 0.25, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
}
recolor();
resize();
measure();
request();
