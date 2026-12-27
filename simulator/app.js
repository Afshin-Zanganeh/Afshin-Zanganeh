import { Network, scenarios } from "./engine.js";

const $ = (id) => document.getElementById(id);
const route = {
  A: [[70, 115], [200, 115], [260, 48], [520, 48], [580, 115]],
  B: [[70, 115], [200, 115], [260, 182], [520, 182], [580, 115]],
  out: [[580, 115], [830, 115]],
};
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let net, scenario, playing = !still, speed = 2, clock = 0, last = 0, options;

function along(points, t) {
  const len = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let d = Math.max(0, Math.min(1, t)) * len.reduce((a, b) => a + b);
  for (let i = 0; i < len.length; i++) {
    if (d <= len[i]) return points[i].map((v, k) => v + ((points[i + 1][k] - v) * d) / len[i]);
    d -= len[i];
  }
  return points.at(-1);
}
const tile = (x, y, cls, label) =>
  `<g class="f ${cls}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-14" y="-14" width="28" height="28" rx="5"/><text y="5">${label}</text></g>`;
const node = (x, label) =>
  `<rect class="node" x="${x - 48}" y="92" width="96" height="46" rx="8"/><text x="${x}" y="121" text-anchor="middle">${label}</text>`;

function drawNetwork() {
  const now = net.now + clock;
  const wire = (p) => `<path class="wire ${net.cut[p] ? "off" : ""}" d="M${route[p].slice(1).map((q) => q.join(" ")).join(" L")}"/>`;
  let s = `<path class="wire" d="M70 115H200M580 115H830"/>${wire("A")}${wire("B")}`;
  s += `<text class="m" x="390" y="22" text-anchor="middle">Path A${net.cut.A ? " (cut)" : ""}</text><text class="m" x="390" y="222" text-anchor="middle">Path B${net.cut.B ? " (cut)" : ""}</text>`;
  for (const c of net.copies) {
    if (c.state === "flight") {
      const t = (now - c.sentAt) / (c.arrives - c.sentAt);
      s += tile(...along(route[c.path], t), "", c.seq);
    } else if (c.state === "lost") {
      if (now - c.lostAt < 1 && c.lostAt > c.sentAt) s += tile(...along(route[c.path], (c.lostAt - c.sentAt) / (c.arrives - c.sentAt)), "lost", c.seq);
    } else if (c.state === "passed") {
      const t = (now - c.arrivedAt) / 2;
      if (t < 1) s += tile(...along(route.out, t), "", c.seq);
    } else if (now - c.arrivedAt < 1) {
      s += tile(580 + (c.path === "A" ? -34 : 34), c.path === "A" ? 48 : 182, c.state, c.seq);
    }
  }
  $("net").innerHTML = s + node(70, "Sender") + node(580, "Merge") + node(830, "Receiver");
}

function drawState() {
  const shown = 23, from = Math.max(0, net.frames.length - shown), frames = net.frames.slice(from);
  const rows = [["A", "Path A", 22], ["B", "Path B", 62], ["receiver", "Receiver", 106]];
  const cls = { flight: "wait", waiting: "wait", delivered: "", passed: "", missing: "lost", repeated: "rogue" };
  $("strip").innerHTML = `<path d="M0 84H900" stroke="var(--line)"/>` + rows.map(([key, name, y]) =>
    `<text x="0" y="${y + 5}">${name}</text>` + frames.map((f, i) => {
      const v = f[key], mark = { lost: "×", missing: "×", rogue: "!", repeated: "2" }[v] ?? f.seq;
      return tile(110 + i * 34, y, cls[v] ?? v, mark);
    }).join("")).join("");
  const r = net.recovery, h = r.history.length;
  $("history").innerHTML = r.takeAny
    ? `<span style="min-width:auto;padding-inline:12px">Empty: the next frame is accepted, whatever its number</span>`
    : r.history.map((on, i) => [r.recovered - i, on]).filter(([n]) => n > 0).reverse().map(([n, on]) => `<span class="${on ? "on" : ""}">${n}</span>`).join("");
  const c = net.count;
  $("counts").innerHTML = [["Sent", c.sent], ["Delivered", c.delivered], ["Missing", c.missing], ["Duplicates dropped", c.duplicate], ["Rogue, dropped", c.rogue], ["History resets", c.resets], ...(c.repeated ? [["Delivered twice", c.repeated]] : [])]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  for (const p of ["A", "B"]) {
    $("cut" + p).setAttribute("aria-pressed", net.cut[p]);
    $("cut" + p).textContent = `${net.cut[p] ? "Repair" : "Cut"} path ${p}`;
  }
}

function tick() {
  net.tick();
  for (const [at, path, cut, text] of scenario?.events ?? []) {
    if (at !== net.now) continue;
    if (path) net.setCut(path, cut);
    $("caption").textContent = text;
  }
  drawState();
}

function restart() {
  net = new Network(options);
  clock = 0;
  net.send();
  if (scenario) $("caption").textContent = scenario.text;
  drawState();
  drawNetwork();
}

function choose(key) {
  scenario = scenarios[key] ?? null;
  if (scenario) options = structuredClone({ loss: { A: 0, B: 0 }, ...scenario.options });
  for (const b of $("scenarios").children) b.setAttribute("aria-pressed", b.dataset.key === key);
  drawSettings();
  restart();
}

// Taking over by hand stops the script, so the page never undoes the visitor's action.
function manual(text) {
  scenario = null;
  for (const b of $("scenarios").children) b.setAttribute("aria-pressed", false);
  $("caption").textContent = text;
}

const fields = [
  ["Path A delay", 1, 15, 1, () => options.delay.A, (v) => (options.delay.A = v), (v) => `${v} frame periods`],
  ["Path B delay", 1, 15, 1, () => options.delay.B, (v) => (options.delay.B = v), (v) => `${v} frame periods`],
  ["Loss on path A", 0, 90, 5, () => options.loss.A * 100, (v) => (options.loss.A = v / 100), (v) => `${v}%`],
  ["Loss on path B", 0, 90, 5, () => options.loss.B * 100, (v) => (options.loss.B = v / 100), (v) => `${v}%`],
  ["History length", 2, 24, 1, () => options.history, (v) => (options.history = v), (v) => `${v} frames`],
  ["Reset after silence", 4, 40, 1, () => options.resetTimeout, (v) => (options.resetTimeout = v), (v) => `${v} frame periods`],
];
function drawSettings() {
  $("settings").replaceChildren(...fields.map(([name, min, max, step, get, set, show]) => {
    const label = document.createElement("label");
    label.innerHTML = `<span>${name} <output>${show(Math.round(get()))}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${get()}">`;
    label.querySelector("input").addEventListener("input", (e) => {
      set(+e.target.value);
      label.querySelector("output").textContent = show(+e.target.value);
      manual("Your own settings. Cut either path to test them.");
      restart();
    });
    return label;
  }));
}

for (const [key, s] of Object.entries(scenarios)) {
  const b = document.createElement("button");
  b.textContent = s.name;
  b.dataset.key = key;
  b.onclick = () => choose(key);
  $("scenarios").append(b);
}
for (const p of ["A", "B"]) $("cut" + p).onclick = () => {
  net.setCut(p, !net.cut[p]);
  const { A, B } = net.cut;
  manual(A && B ? "Both paths are cut, so nothing can get through." : A || B ? `Path ${A ? "A" : "B"} is cut. The other path keeps delivering.` : "Both paths are working.");
  drawState();
  drawNetwork();
};
const setPlaying = (on) => { playing = on; $("play").textContent = on ? "Pause" : "Play"; };
$("play").onclick = () => setPlaying(!playing);
$("step").onclick = () => { setPlaying(false); clock = 0; tick(); drawNetwork(); };
$("restart").onclick = restart;

setPlaying(playing);
choose("failure");
requestAnimationFrame(function loop(t) {
  if (playing) {
    clock += (Math.min(t - last, 100) / 1000) * speed;
    while (clock >= 1) { clock--; tick(); }
    drawNetwork();
  }
  last = t;
  requestAnimationFrame(loop);
});
