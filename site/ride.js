import * as A from "./art.js";
const { C, g } = A;
const $ = (id) => document.getElementById(id);

const stops = [
  { name: "All aboard!", when: "Line 11, Dresden", color: C.yellow, text: ["I’m Afshin, a software engineer. This tram runs through the places I’ve worked and studied. You’re driving."] },
  { name: "Ostadkar", when: "2021 – 2022 · Frontend Developer", color: C.yellow, text: ["My first stop: apps for booking home services, and the design system behind them."] },
  { name: "Balad", when: "2022 · Frontend Developer", color: C.yellow, text: ["Maps and navigation for more than 10 million monthly users. I built new features and made the pages load faster."] },
  { name: "Divar", when: "2022 – 2025 · Frontend Engineer", color: C.yellow, text: ["A classifieds platform with millions of daily visits. I owned its Chat system and its design system.", "I also started its accessibility work and tested the main components with blind users."] },
  { name: "TU Dresden", when: "2024 – now · MSc student", color: C.blue, text: ["Computational Modeling and Simulation, with a focus on visual computing. I hold a SECAI scholarship."] },
  { name: "NFDI4Earth", when: "2025 – 2026 · Full-Stack Developer", color: C.yellow, text: ["A knowledge graph for Earth science data. I worked on the FastAPI backend and the whole React frontend."] },
  { name: "Interactive Media Lab", when: "2025 – 2026 · Frontend Developer", color: C.coral, text: ["Tools for exploring very large graphs, and a paper at the Description Logics workshop 2026."], links: [["See the visualizer", "https://github.com/imldresden/nev"], ["Read the paper", "https://ceur-ws.org/Vol-4230/dl-paper21.pdf"]] },
  { name: "Network simulation", when: "2026 – now · Software Engineer, TU Dresden", color: C.coral, text: ["5G and time-sensitive networks. My code for surviving a failed path ships in INET 4.8.0."], links: [["Break a network", "simulator/"], ["See the code", "https://github.com/inet-framework/inet/pull/1426"]] },
  { name: "YETI Fellowship", when: "2026 – now · IT Team Lead", color: C.mint, text: ["I lead a team of about five and look after the website, the applications portal and the infrastructure."] },
  { name: "Say hello", when: "End of the line, for now", color: C.yellow, text: ["Thanks for riding along. I’d love to hear what you’re building."], links: [["LinkedIn", "https://www.linkedin.com/in/afshin-zanganeh"], ["GitHub", "https://github.com/Afshin-Zanganeh"]] },
];

const GAP = 900, DECK = 560, STOP_X = 640, END = (stops.length - 1) * GAP;
const FAR = 1500, NEAR = 1900;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const landmarks = (x) => g(x, DECK, 1, g(60, 0, 1.35, A.castle("#0f2443", "#d9a93a")) + g(270, 0, 0.8, A.houses(300, C.near, "#d9a93a", 21)) + g(690, 0, 1.5, A.opera("#0f2443", "#d9a93a")) + g(1010, 0, 1.75, A.frauenkirche(C.near, C.yellow)) + g(1400, 0, 1.6, A.hofkirche(C.near, C.yellow)) + g(1470, 0, 0.8, A.houses(480, C.near, "#d9a93a", 77)));
const sign = (s, i) => {
  const w = Math.max(120, s.name.length * 13 + 40);
  return g(i * GAP + STOP_X + 40, DECK, 1, `<path d="M0 0V-128" stroke="#8b9bb3" stroke-width="6"/><rect x="${-w / 2}" y="-172" width="${w}" height="46" rx="9" fill="${s.color}"/><text y="-141" font-size="24" text-anchor="middle" fill="${C.ink}">${s.name}</text><path d="M60 0V-46M150 0V-46M52-26H158M52-40H158" stroke="#54759f" stroke-width="6" stroke-linecap="round"/>`);
};
const poles = () => { let o = ""; for (let x = -300; x < END + 1500; x += 450) o += `<path d="M${x} ${DECK}V${DECK - 122}M${x} ${DECK - 114}h34" stroke="#3b5f8c" stroke-width="5" fill="none"/>`; return o; };

$("scene").innerHTML = `<style>.tw{animation:tw 4s infinite}@keyframes tw{50%{opacity:.15}}@media (prefers-reduced-motion:reduce){.tw{animation:none}}</style>
<rect x="-1200" width="3600" height="700" fill="${C.night}"/>${A.stars(110, 1200, 400)}
<circle cx="860" cy="250" r="150" fill="${C.yellow}"/>
<g id="far">${[-1, 0, 1, 2].map((i) => g(i * FAR, DECK, 1.3, A.houses(FAR / 1.3, C.far, "#3d6697", 9))).join("")}</g>
<g id="near">${[-1, 0, 1, 2].map((i) => landmarks(i * NEAR - 150)).join("")}</g>
<rect x="-1200" y="${DECK + 14}" width="3600" height="140" fill="${C.river}"/>
<g id="track">${g(-1500, DECK, 1, A.bridge(END + 4200))}<path d="M-1500 ${DECK - 104}H${END + 2700}" stroke="#54759f" stroke-width="2"/>${poles()}${stops.map(sign).join("")}</g>
<g id="tram" style="cursor:pointer">${A.tram("11")}</g>`;

let pos = 0, target = 0, shown = -1, speed = 0;
const clamp = (v) => Math.max(0, Math.min(END, v));
const goTo = (i) => { target = clamp(i * GAP); $("hint").classList.add("off"); };
const at = () => Math.round(target / GAP);

function show(i) {
  shown = i;
  const s = stops[i], card = $("card");
  card.style.setProperty("--line", s.color);
  card.innerHTML = `<p class="when">${s.when}</p><h1>${s.name}</h1>${s.text.map((t) => `<p>${t}</p>`).join("")}${s.links ? `<p>${s.links.map(([t, u]) => `<a href="${u}">${t}</a>`).join("")}</p>` : ""}`;
  if (!calm) card.animate([{ transform: "translateY(14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" });
  [...$("dots").children].forEach((li, k) => li.firstChild.setAttribute("aria-current", k === i));
  $("back").disabled = i === 0;
  $("next").disabled = i === stops.length - 1;
}

const mod = (v, m) => ((v % m) + m) % m;
function draw() {
  // On narrow screens the scene is cropped at the sides, so keep the tram inside the visible part.
  const visible = Math.min(1200, (700 * innerWidth) / innerHeight), left = (1200 - visible) / 2;
  const size = visible < 700 ? 1.15 : 1.7, x = left + (visible < 700 ? 24 : visible * 0.36);
  $("far").setAttribute("transform", `translate(${-mod(pos * 0.15, FAR)} 0)`);
  $("near").setAttribute("transform", `translate(${-mod(pos * 0.45, NEAR)} 0)`);
  $("track").setAttribute("transform", `translate(${(visible < 700 ? 600 - STOP_X - 40 : x + 254 * size - STOP_X) - pos} 0)`);
  $("tram").setAttribute("transform", `translate(${x} ${DECK + (Math.abs(speed) > 1 && !calm ? Math.sin(pos / 22) * 0.8 : 0)}) scale(${size})`);
}

let audio;
function ding() {
  audio ??= new AudioContext();
  for (const [delay, hz] of [[0, 1318], [0.18, 1318]]) for (const [mult, vol] of [[1, 0.16], [2.76, 0.05]]) {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + delay;
    o.frequency.value = hz * mult;
    v.gain.setValueAtTime(vol, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + 1);
  }
}

stops.forEach((s, i) => {
  const li = document.createElement("li"), b = document.createElement("button");
  b.setAttribute("aria-label", s.name);
  b.title = s.name;
  b.onclick = () => goTo(i);
  li.append(b);
  $("dots").append(li);
});
$("next").onclick = () => goTo(at() + 1);
$("back").onclick = () => goTo(at() - 1);
$("bell").onclick = ding;
addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") goTo(at() + 1);
  else if (e.key === "ArrowLeft") goTo(at() - 1);
});

let idle;
const nudge = (d) => {
  target = clamp(target + d);
  $("hint").classList.add("off");
  clearTimeout(idle);
  idle = setTimeout(() => goTo(at()), 350);
};
addEventListener("wheel", (e) => { e.preventDefault(); nudge((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.4); }, { passive: false });
let dragX = null, moved = 0;
$("scene").addEventListener("pointerdown", (e) => { dragX = e.clientX; moved = 0; $("scene").setPointerCapture(e.pointerId); });
$("scene").addEventListener("pointermove", (e) => { if (dragX === null) return; moved += Math.abs(e.clientX - dragX); nudge((dragX - e.clientX) * 2.2); dragX = e.clientX; });
$("scene").addEventListener("pointerup", (e) => {
  dragX = null;
  const r = $("tram").getBoundingClientRect();
  if (moved < 5 && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) ding();
});
$("scene").addEventListener("pointercancel", () => (dragX = null));

let last = performance.now();
requestAnimationFrame(function loop(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  const step = calm ? target - pos : (target - pos) * (1 - Math.exp(-3.2 * dt));
  speed = dt ? step / dt : 0;
  pos = Math.abs(target - pos) < 0.3 ? target : pos + step;
  const near = Math.round(pos / GAP);
  if (near !== shown) show(near);
  draw();
  requestAnimationFrame(loop);
});
