import * as A from "./art.js";
const { C, g } = A;
const $ = (id) => document.getElementById(id);

const stops = [
  { name: "Computer engineering", when: "2019 – 2023 · BSc", color: C.blue, prop: "ticket",
    text: "The first stop: algorithms, software engineering, and teaching other students as an assistant.",
    stats: [["1st", "of about 100 after year three"], ["11", "teaching assistant roles"]], skillsTitle: "Skills I learned in my BSc", skills: ["Algorithms", "Data structures", "Databases", "Operating systems", "Computer networks", "Compilers", "Software engineering", "Teaching"] },
  { name: "Ostadkar", when: "Aug 2021 – Mar 2022 · Frontend Developer", color: C.yellow, prop: "house",
    text: "My first engineering job: apps for booking home services, for customers and for the back office.",
    stats: [["7 months", "in an agile team"], ["1", "shared design system"]], skills: ["React", "TypeScript", "Redux", "Design systems", "Storybook", "Jest", "Lerna", "Rollup", "Code review"] },
  { name: "Balad", when: "Mar – Nov 2022 · Frontend Developer", color: C.yellow, prop: "pin",
    text: "Maps, places and navigation. I built new features, cut loading times and packaged a design system.",
    stats: [["10M+", "monthly users"]], skills: ["Next.js", "React", "TypeScript", "Material UI", "Server-side rendering", "Core Web Vitals", "SEO", "Design systems", "CI/CD"] },
  { name: "Gamein", when: "Aug 2022 – May 2023 · Volunteer", color: C.mint, prop: "gamepad",
    text: "A live multiplayer game about running a supply chain. I built the whole frontend, from login to leaderboard.",
    stats: [["3,000+", "real-time players"]], skills: ["React", "JavaScript", "WebSockets", "Real-time interfaces", "SVG", "Docker", "Nginx"] },
  { name: "Divar", when: "Nov 2022 – Aug 2025 · Frontend Engineer", color: C.yellow, prop: "chat",
    text: "A huge classifieds platform. I owned Chat and the design system, and started the accessibility work with blind users.",
    stats: [["50M+", "users overall"], ["Sole owner", "of the Chat system"]], skills: ["React", "TypeScript", "Design systems", "Accessibility", "WebSockets", "PWA", "Testing", "Sentry", "Docker", "Kubernetes", "CI/CD", "Design documents", "On-call", "Hiring"] },
  { name: "TU Dresden", when: "Oct 2024 – now · MSc student", color: C.blue, prop: "cap",
    text: "Computational Modeling and Simulation, with a focus on visual computing.",
    stats: [["1.0", "in Visual Computing Basics, the best grade"], ["SECAI", "scholarship"]], skillsTitle: "Skills I learned at TU Dresden", skills: ["C++", "Python", "OpenCV", "PyTorch", "D3.js", "Computer graphics", "Data visualization", "User interface design"] },
  { name: "NFDI4Earth", when: "Aug 2025 – Jul 2026 · Full-Stack Developer", color: C.yellow, prop: "globe",
    text: "A search platform and knowledge graph for Earth science. I worked on the backend and the whole frontend.",
    stats: [["910k", "datasets on the platform"]], skills: ["Python", "FastAPI", "React", "TypeScript", "Redis", "SPARQL", "Knowledge graphs", "Message brokers", "Playwright", "GitLab CI"] },
  { name: "Interactive Media Lab", when: "Aug 2025 – Jul 2026 · Frontend Developer", color: C.coral, prop: "graph",
    text: "Tools that let researchers see and explore very large graphs.",
    stats: [["2", "research tools improved"], ["1", "co-written paper"]], skillsTitle: "Skills I used at the lab", skills: ["TypeScript", "JavaScript", "Graph visualization", "Search and navigation", "Performance", "Docker", "Research"],
    links: [["See the visualizer", "https://github.com/imldresden/nev"], ["Read the paper", "https://ceur-ws.org/Vol-4230/dl-paper21.pdf"]] },
  { name: "Network simulation", when: "Aug 2026 – now · Software Engineer, TU Dresden", color: C.coral, prop: "mast",
    text: "5G and time-sensitive networks. My code keeps a stream alive when a network path fails.",
    stats: [["INET 4.8.0", "ships my code"]], skillsTitle: "Skills I use for this work", skills: ["C++", "Python", "OMNeT++", "5G", "TSN", "IEEE 802.1CB", "Raspberry Pi", "Data analysis", "Open source"],
    links: [["Break a network", "simulator/"], ["See the code", "https://github.com/inet-framework/inet/pull/1426"]] },
  { name: "YETI Fellowship", when: "Oct 2026 – now · IT Team Lead", color: C.mint, prop: "yeti",
    text: "I lead the IT team and look after the website, the applications portal and the infrastructure.",
    stats: [["5", "people in the team"]], skillsTitle: "Skills I use at YETI", skills: ["Team leadership", "OKRs and KPIs", "Needs analysis", "Interviewing", "Web security", "Networking", "Google Workspace", "IT support"] },
  { name: "AI engineering", when: "2026 – now · What I’m going deeper into", color: C.mint, prop: "chip",
    text: "Apps built on language models, with retrieval, agents and well-chosen context.",
    stats: [["3", "DeepLearning.AI courses completed"]], skillsTitle: "Skills I’m building now", skills: ["RAG", "AI agents", "Context engineering", "LangChain", "LlamaIndex", "Vector databases", "LLM APIs", "Structured outputs", "Hugging Face", "Streamlit"],
    links: [["See SceneSage", "https://github.com/Afshin-Zanganeh/SceneSage"]] },
  { name: "Say hello!", when: "End of the line, for now", color: C.yellow, prop: "letter",
    text: "You made it to sunrise. Thanks for driving! I’d love to hear what you’re building.",
    links: [["LinkedIn", "https://www.linkedin.com/in/afshin-zanganeh"], ["GitHub", "https://github.com/Afshin-Zanganeh"]] },
];

const GAP = 1000, DECK = 510, STOP_X = 640, END = (stops.length - 1) * GAP;
const START = 4 * GAP; // Divar: the ride opens mid-line, so visitors can go back or forward.
const FAR = 1500, NEAR = 1900, TOP_SPEED = 900;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const landmarks = (x) => g(x, DECK, 1, g(300, 0, 1.25, A.castle(C.near, C.yellow)) + g(1010, 0, 1.8, A.frauenkirche(C.near, C.yellow)) + g(1560, 0, 1.5, A.hofkirche(C.near, C.yellow)));
const sign = (s, i) => {
  const w = Math.max(120, s.name.length * 13.5 + 40);
  return g(i * GAP + STOP_X + 40, DECK, 1, `<g class="sign"><path d="M0 0V-128" stroke="#8b9bb3" stroke-width="6"/><rect x="${-w / 2}" y="-174" width="${w}" height="48" rx="9" fill="${s.color}" stroke="${C.ink}" stroke-width="4"/><text y="-142" font-size="25" text-anchor="middle" fill="${C.ink}">${s.name}</text></g>`) + g(i * GAP + STOP_X + 260, DECK, 1.15, A.props[s.prop]);
};
$("scene").innerHTML = `<rect id="sky" x="-1200" width="3600" height="700"/><g id="stars">${A.stars(45, 1200, 380, 29)}</g>
<circle id="disc" cx="860" r="150"/>
<g id="far">${[-1, 0, 1, 2].map((i) => g(i * FAR, DECK, 1.3, A.houses(FAR / 1.3, "#1a3860", null, 9))).join("")}</g>
<g id="near">${[-1, 0, 1, 2].map((i) => landmarks(i * NEAR - 150)).join("")}</g>
<rect id="under" x="-1200" y="${DECK}" width="3600" height="90"/><rect id="river" x="-1200" y="${DECK + 71}" width="3600" height="150"/>
<g id="track">${g(-1500, DECK, 1.15, A.bridge((END + 4200) / 1.15, 230))}${stops.map(sign).join("")}</g>
<g id="tram" style="cursor:pointer">${A.tram()}</g>`;

// ---- Sky: the ride starts at night and ends at sunrise.
const mix = (stopsList, t) => {
  let i = 0;
  while (i < stopsList.length - 2 && t > stopsList[i + 1][0]) i++;
  const [a, ca] = stopsList[i], [b, cb] = stopsList[i + 1], k = Math.max(0, Math.min(1, (t - a) / (b - a)));
  const ch = (h) => [1, 3, 5].map((n) => parseInt(h.slice(n, n + 2), 16));
  return `rgb(${ch(ca).map((v, n) => Math.round(v + (ch(cb)[n] - v) * k))})`;
};
const skyColors = [[0, "#12294a"], [0.5, "#1f3f73"], [0.72, "#5a5f95"], [0.88, "#e98a6b"], [1, "#ffc073"]];
const riverColors = [[0, "#173a63"], [0.6, "#24507f"], [1, "#5b93b8"]];
const underColors = [[0, "#0d1f3b"], [0.6, "#1b3a63"], [1, "#8fb4c4"]];
function drawSky(p) {
  $("sky").setAttribute("fill", mix(skyColors, p));
  $("river").setAttribute("fill", mix(riverColors, p));
  $("under").setAttribute("fill", mix(underColors, p));
  $("stars").setAttribute("opacity", Math.max(0, 1 - p * 1.5));
  const rising = p > 0.62;
  $("disc").setAttribute("cy", rising ? 720 - ((p - 0.62) / 0.38) * 460 : 235 + Math.max(0, Math.min(1, (p - 0.4) / 0.2)) * 485);
  $("disc").setAttribute("fill", rising ? "#fff0a8" : C.yellow);
}

// ---- Stop card and the skills that belong to it
let shown = -1;
function showSkills({ name, color, skills, skillsTitle }) {
  $("board").hidden = !skills;
  if (!skills) return;
  $("board").style.setProperty("--line", color);
  $("board-title").textContent = skillsTitle ?? `Skills I used at ${name}`;
  $("skills").replaceChildren(...skills.map((skill) => {
    const li = document.createElement("li");
    li.textContent = skill;
    return li;
  }));
}
function show(i) {
  shown = i;
  const s = stops[i], card = $("card");
  card.style.setProperty("--line", s.color);
  card.innerHTML = `<p class="who">Afshin Zanganeh, software engineer</p><p class="when">${s.when}</p><h1>${s.name}</h1><p>${s.text}</p>` +
    (s.stats ? `<dl class="stats">${s.stats.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join("")}</dl>` : "") +
    (s.links ? `<p class="links">${s.links.map(([t, u]) => `<a href="${u}">${t}</a>`).join("")}</p>` : "");
  if (!calm) for (const el of [card, $("board")]) el.animate([{ transform: "translateY(14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" });
  [...$("dots").children].forEach((li, k) => li.firstChild.setAttribute("aria-current", k === i));
  showSkills(s);
}

// ---- Driving
let pos = START, speed = 0, target = START, pedal = 0, dragging = false;
const clamp = (v) => Math.max(0, Math.min(END, v));
const nearest = () => Math.round(target / GAP);
const started = () => $("hint").classList.add("off");
const goTo = (i) => { pedal = 0; target = clamp(i * GAP); started(); };
const press = (dir) => { pedal = dir; started(); };
// Letting go coasts to the next stop in the direction of travel.
const release = () => {
  if (!pedal) return;
  const next = pedal > 0 ? Math.ceil((pos + 60) / GAP) : Math.floor((pos - 60) / GAP);
  pedal = 0;
  target = clamp(next * GAP);
};

function drive(dt) {
  if (dragging) return;
  if (calm) { if (pedal) { const d = pedal; target = clamp((nearest() + d) * GAP); pedal = 0; } speed = 0; pos = target; return; }
  const gap = target - pos;
  // Fast enough to be fun on long jumps, always braking smoothly into the stop.
  const top = Math.max(TOP_SPEED, Math.abs(gap) / 1.6);
  const want = pedal ? pedal * TOP_SPEED : Math.sign(gap) * Math.min(top, Math.sqrt(2 * 620 * Math.abs(gap)) * (top > TOP_SPEED ? 1.5 : 1));
  const change = want - speed, limit = (pedal || Math.abs(want) > Math.abs(speed) ? 1100 : 6000) * dt * (top / TOP_SPEED);
  speed += Math.max(-limit, Math.min(limit, change));
  const step = speed * dt;
  if (!pedal && (Math.abs(gap) < 1.5 || (Math.sign(step) === Math.sign(gap) && Math.abs(step) >= Math.abs(gap)))) { pos = target; speed = 0; }
  else pos += step;
  if (pos <= 0 || pos >= END) { pos = clamp(pos); if (pedal) { speed = 0; target = pos; } }
}

const mod = (v, m) => ((v % m) + m) % m;
function draw() {
  // On narrow screens the scene is cropped at the sides, so keep the tram inside the visible part.
  const visible = Math.min(1200, (700 * innerWidth) / innerHeight), left = (1200 - visible) / 2, narrow = visible < 700;
  const size = narrow ? 1.15 : 1.7, x = 600 - 127 * size; // centred on every screen
  $("far").setAttribute("transform", `translate(${-mod(pos * 0.15, FAR)} 0)`);
  $("near").setAttribute("transform", `translate(${-mod(pos * 0.45, NEAR)} 0)`);
  $("track").setAttribute("transform", `translate(${(narrow ? 560 - STOP_X : x + 254 * size - STOP_X) - pos} 0)`);
  $("tram").setAttribute("transform", `translate(${x} ${DECK + (Math.abs(speed) > 20 ? Math.sin(pos / 22) * 0.9 : 0)}) scale(${size})`);
  $("tram").classList.toggle("open", !dragging && speed === 0 && pos % GAP === 0);
  $("speed").firstChild.textContent = Math.round(Math.min(70, Math.abs(speed) * 0.055));
  $("dots").style.setProperty("--done", `${(pos / END) * 100}%`);
  $("back").disabled = target <= 0 && pos <= 0;
  $("next").disabled = target >= END && pos >= END;
  drawSky(pos / END);
}

let audio;
function ding() {
  audio ??= new AudioContext();
  for (const delay of [0, 0.18]) for (const [mult, vol] of [[1, 0.16], [2.76, 0.05]]) {
    const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + delay;
    o.frequency.value = 1318 * mult;
    v.gain.setValueAtTime(vol, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + 1);
  }
}

stops.forEach((s, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<button aria-label="${s.name}"><span>${s.name}</span></button>`;
  li.firstChild.onclick = () => goTo(i);
  $("dots").append(li);
});
$("next").onclick = () => goTo(nearest() + 1);
$("back").onclick = () => goTo(nearest() - 1);
$("bell").onclick = ding;

const keys = { ArrowRight: 1, ArrowLeft: -1 };
addEventListener("keydown", (e) => { if (keys[e.key]) { e.preventDefault(); if (!e.repeat) press(keys[e.key]); } });
addEventListener("keyup", (e) => { if (keys[e.key] === pedal) release(); });
addEventListener("blur", release);

let idle;
const nudge = (d) => {
  pedal = 0;
  dragging = true;
  speed = 0;
  pos = target = clamp(pos + d);
  started();
  clearTimeout(idle);
};
const settle = () => { dragging = false; target = clamp(Math.round(pos / GAP) * GAP); };
addEventListener("wheel", (e) => {
  e.preventDefault();
  nudge((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.3);
  idle = setTimeout(settle, 220);
}, { passive: false });
let dragX = null, moved = 0;
const scene = $("scene");
scene.addEventListener("pointerdown", (e) => { dragX = e.clientX; moved = 0; scene.setPointerCapture(e.pointerId); });
scene.addEventListener("pointermove", (e) => {
  if (dragX === null) return;
  moved += Math.abs(e.clientX - dragX);
  if (moved > 4) nudge((dragX - e.clientX) * 2.4);
  dragX = e.clientX;
});
scene.addEventListener("pointerup", (e) => {
  dragX = null;
  if (moved > 4) return settle();
  const r = $("tram").getBoundingClientRect();
  if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) ding();
});
scene.addEventListener("pointercancel", () => { dragX = null; settle(); });

let last = performance.now();
requestAnimationFrame(function loop(t) {
  const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
  last = t;
  drive(dt);
  const near = Math.round(pos / GAP);
  if (near !== shown) show(near);
  draw();
  requestAnimationFrame(loop);
});
