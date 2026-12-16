window.study = 0;
const studies = document.querySelector(".studies");
studies.hidden = false;
const buttons = [...studies.children];
const data = [
  [
    "Creative<br>Learning",
    "I study how students use generative AI in design studios and how they learn to judge which ideas are worth developing.",
    "Iteration",
    "A twisting ring of paper fins with a yellow sphere and two slender orbits.",
  ],
  [
    "Human–AI<br>Interaction",
    "I study when students accept advice from AI, when they challenge it and how they explain those decisions.",
    "Negotiation",
    "Light and dark leaves meet in a wave.",
  ],
  [
    "Design<br>Judgement",
    "How do students learn to tell whether a revision improves their design? I study the reasons they give for choosing one idea over another.",
    "Balance",
    "A spiral of sheets balanced between two spheres.",
  ],
];
buttons.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      window.study = i;
      vocabulary(i);
      buttons.forEach((b, j) =>
        b.setAttribute("aria-pressed", String(i === j)),
      );
      const [title, text, , alt] = data[i];
      document.querySelector(".hero").dataset.index = i;
      document.querySelector("h1").innerHTML = title + "<span>.</span>";
      document.querySelector(".intro p").textContent = text;

      const poster = document.querySelector("#poster");
      poster.src = "assets/study-" + (i + 1) + ".webp";
      poster.alt = alt;
      window.dispatchEvent(new Event("study"));
    }),
);

const questions = [
  document.querySelector("#thinking").textContent,
  "Would you take the same advice from a classmate, an instructor and an AI tool?",
  "What helps learners in a studio evaluate the quality of the design options they generate with AI?",
];

// The Updates prompt has its own controls, independent of the sculpture and critique.
const nextPrompt = document.querySelector("#next-prompt");
let promptIndex = 0;
nextPrompt.hidden = false;
nextPrompt.onclick = () => {
  promptIndex = (promptIndex + 1) % questions.length;
  document.querySelector("#thinking").textContent = questions[promptIndex];
};

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function logoEye(svg) {
  if (!svg || !window.gsap || reduce) return;
  var lid = svg.querySelector(".eye-lid");
  var looks = svg.querySelectorAll(".eye-v");
  var dots = svg.querySelectorAll(".logo-dot");
  var cur = 0,
    TOP = -132,
    D = 264;

  function show(i) {
    looks.forEach(function (g, k) {
      g.classList.toggle("is-on", k === i);
    });
    cur = i;
  }
  function lidAt(open) {
    return { attr: { y: TOP + D * (1 - open), height: D * open } };
  }
  function to(tl, open, dur) {
    var v = lidAt(open);
    v.duration = dur;
    v.ease = "power2.inOut";
    return tl.to(lid, v);
  }

  function blink() {
    var next;
    do {
      next = Math.floor(Math.random() * looks.length);
    } while (next === cur);
    var tl = gsap.timeline({
      onComplete: function () {
        gsap.delayedCall(2.2 + Math.random() * 2.6, blink);
      },
    });
    to(tl, 0, 0.14);
    if (Math.random() < 0.25) {
      // now and then it half-opens and thinks before deciding
      tl.call(show, [0]);
      to(tl, 0.5, 0.22);
      tl.to(dots, { autoAlpha: 1, duration: 0.18, stagger: 0.26 }).to(
        dots,
        { autoAlpha: 0, duration: 0.2 },
        "+=0.9",
      );
      to(tl, 0, 0.14);
    }
    tl.call(show, [next]);
    to(tl, 1, 0.24);
  }
  gsap.delayedCall(1.6, blink);
}
document.querySelectorAll(".logo").forEach(logoEye);

const themes = [
  ["Architecture", "Art", "UX", "Studio", "Music", "Visual information"],
  ["Agency", "Co-creation", "Trust", "Studio", "Generative AI", "Feedback"],
  [
    "Critique",
    "Feedback",
    "Iteration",
    "Studio",
    "Evaluation",
    "Design literacy",
  ],
];
// Irregular 3D anchors with screen-facing type. Using fixed points prevents
// labels from jumping to new locations when the page is resized.
const termRing = document.querySelector("#terms");
const anchors = [
  [-157, 122, 52],
  [26, 186, -74],
  [170, 82, 92],
  [134, -92, -114],
  [-49, -179, 106],
  [-181, -38, -14],
  [-56, 81, 115],
  [82, 24, 63],
  [6, -91, -117],
  [-123, -94, 85],
  [122, 134, -62],
  [-62, 156, -133],
  [96, -155, 31],
  [-192, 46, 76],
  [17, 56, -143],
  [181, -56, 68],
  [-94, 2, -142],
];
const links = [
  [0, 13],
  [0, 11],
  [0, 6],
  [1, 11],
  [1, 10],
  [1, 14],
  [2, 10],
  [2, 7],
  [2, 15],
  [3, 15],
  [3, 7],
  [3, 12],
  [4, 12],
  [4, 9],
  [4, 8],
  [5, 9],
  [5, 13],
  [5, 16],
  [6, 14],
  [6, 16],
  [6, 7],
  [7, 8],
  [8, 9],
  [10, 14],
  [11, 6],
  [13, 16],
  [7, 15],
];
let dots, edges, labels, points;
function vocabulary(i) {
  termRing.innerHTML =
    links.map(() => "<line/>").join("") +
    anchors
      .map((_, j) => '<circle r="' + (j < 6 ? 2.7 : 1.4) + '"/>')
      .join("") +
    themes[i]
      .map(
        (word) =>
          '<g><rect y="-6" height="12"/><text dominant-baseline="central" text-anchor="middle">' +
          word +
          "</text></g>",
      )
      .join("");
  dots = termRing.querySelectorAll("circle");
  edges = termRing.querySelectorAll("line");
  labels = termRing.querySelectorAll("g");
  paintMap(anchors);
}
function paintMap(coords) {
  points = coords.map(([x, y, z]) => [250 + x, 250 - y, z]);
  points.forEach(([x, y, z], j) => {
    dots[j].setAttribute("cx", x);
    dots[j].setAttribute("cy", y);
    dots[j].style.opacity = Math.min(1, 0.76 + z / 540);
  });
  links.forEach(([a, b], j) => {
    const e = edges[j];
    e.setAttribute("x1", points[a][0]);
    e.setAttribute("y1", points[a][1]);
    e.setAttribute("x2", points[b][0]);
    e.setAttribute("y2", points[b][1]);
  });
  const taken = [];
  labels.forEach((el, j) => {
    const [x, y, z] = points[j],
      scale = 1 + z * 0.001;
    const w =
      el.lastChild.textContent.length * (innerWidth <= 760 ? 6.8 : 5.05) + 9;
    el.firstChild.setAttribute("x", -w / 2);
    el.firstChild.setAttribute("width", w);
    const px = Math.min(
      495 - (w * scale) / 2,
      Math.max((w * scale) / 2 + 5, x),
    );
    let py = y - 11;
    for (const dy of [-11, 12, -26, 27, -42, 43]) {
      py = y + dy;
      if (
        py > 9 &&
        py < 491 &&
        !taken.some(
          ([a, b, c]) =>
            Math.abs(px - a) < (c + w * scale) / 2 + 3 && Math.abs(py - b) < 16,
        )
      )
        break;
    }
    taken.push([px, py, w * scale]);
    el.setAttribute(
      "transform",
      "translate(" + px + " " + py + ") scale(" + scale + ")",
    );
    el.style.opacity = Math.min(1, 0.87 + z * 0.00085);
  });
}
function lightMap(x, y) {
  const nearest = points.slice(0, 6).map(([a, b]) => Math.hypot(a - x, b - y));
  const active =
    Math.min(...nearest) < 64 ? nearest.indexOf(Math.min(...nearest)) : -1;
  labels.forEach((e, j) => e.classList.toggle("lit", j === active));
  edges.forEach((e, j) => e.classList.toggle("lit", links[j].includes(active)));
}
vocabulary(0);
// One detailed walking figure, shared by both gallery projections.
const person = `<g class="walker" fill="var(--ink)" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35">
<path d="M-6 -87 Q-8 -91 -6 -96 C-4 -101 4 -102 7 -98 Q9 -96 8 -93 L10 -90 8 -89 8 -86 Q8 -84 4 -84 L4 -80 -4 -79 -3 -85Z"/>
<path d="M-6 -87 Q-9 -89 -8 -94 C-9 -97 -5 -102 0 -101 Q7 -102 8 -96 Q4 -94 0 -95 L-1 -91 Q-5 -93 -3 -89Z"/>
<path d="M5 -79 Q11 -77 11 -68 L15 -56 24 -47 26 -47 29 -43 28 -40 24 -41 20 -45 Q9 -52 8 -54 L3 -64"/>
<path d="M-9 -46L7 -47 Q5 -34 -2 -24 L-16 -8 -16 -4 -13 -2 Q-12 0 -16 0 L-22 -2 -23 -5 -20 -11 -12 -27 -10 -40Z"/>
<path d="M-9 -48L7 -49 11 -30 15 -8 17 -5 23 -2 Q24 0 20 0 H10 L9 -5 8 -7 3 -21 -2 -30 -7 -36Z"/>
<path d="M-6 -83L3 -83 8 -78 Q11 -74 9 -66 L8 -60 10 -48 Q1 -44 -12 -46 L-11 -53 -12 -74 Q-12 -79 -6 -83Z"/>
<path d="M-5 -77 Q-12 -78 -13 -68 L-15 -58 -21 -48 -22 -44 -20 -41 -18 -42 -17 -46 -9 -55 -3 -69"/>
<path stroke-width=".8" fill="none" d="M-6 -82L0 -77 5 -81M-10 -52L1 -50M8 -8L15 -9M-20 -11L-15 -8M-2 -30L3 -27M-20 -49L-16 -46M-2 -74L-1 -68"/></g>`;
// A shared axonometric plan. Move the two screens out to open the court.
// Coordinates are in model space so the walls, window reveals and furniture
// share the same axes and stay aligned at every viewport size.
function gallery(side) {
  const white = "#f8f8f3",
    ink = "#181816",
    edge = "#c4c5bd";
  const point = (x, y, z = 0) => [
    290 + 1.09 * (x - y),
    148 + 0.51 * (x + y) - z,
  ];
  const loop = (ps) => "M" + ps.join("L") + "Z";
  function poly(ps, fill = white, stroke = ink, w = 1.15) {
    return (
      '<path d="' +
      loop(ps) +
      '" stroke="' +
      stroke +
      '" stroke-width="' +
      w +
      '" fill="' +
      fill +
      '"/>'
    );
  }
  function guide(ps) {
    return (
      '<path d="M' +
      ps.join("L") +
      '" stroke="' +
      white +
      '" stroke-width=".85" stroke-dasharray="3 4" opacity=".68" fill="none"/>'
    );
  }
  // The camera looks along the plan diagonal. Offset each back face away
  // from the camera, then draw the exposed end, sill and opposite jamb.
  function panel(a, b, h0, h1, light) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      length = Math.hypot(dx, dy);
    const depth = (Math.sign(dy - dx) * 3.6) / length;
    const at = (u, z, d = 0) =>
      point(a[0] + u * dx - dy * depth * d, a[1] + u * dy + dx * depth * d, z);
    const top = (u, d) => at(u, h0 + (h1 - h0) * u, d);
    const end = dx + dy > 0 ? 1 : 0;
    const l = light ? 0.34 : 0.28,
      r = 1 - l,
      j = end ? l : r;
    const sill = 30,
      head = light ? 72 : 66;
    const hole = loop([at(l, sill), at(l, head), at(r, head), at(r, sill)]);
    const face = loop([at(0, 0), top(0), top(1), at(1, 0)]);
    const trim = light ? ink : white;
    return (
      poly(
        [at(end, 0), at(end, 0, 1), top(end, 1), top(end)],
        edge,
        trim,
        0.85,
      ) +
      `<path fill-rule="evenodd" fill="${light ? white : ink}" stroke="${trim}" stroke-width="1.15" d="${face + hole}"/>` +
      poly(
        [at(j, sill), at(j, head), at(j, head, 1), at(j, sill, 1)],
        edge,
        trim,
        0.85,
      ) +
      poly(
        [at(l, sill), at(r, sill), at(r, sill, 1), at(l, sill, 1)],
        white,
        trim,
        0.85,
      ) +
      poly([top(0), top(0, 1), top(1, 1), top(1)], white, ink, 0.85)
    );
  }
  function slab(x, y, z, w, d, h) {
    const q = (i, j, k) => point(x + i * w, y + j * d, z + k * h);
    return (
      poly([q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)], edge) +
      poly([q(1, 1, 0), q(1, 0, 0), q(1, 0, 1), q(1, 1, 1)], white) +
      poly([q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)])
    );
  }
  function walk(x, y, flip = 1) {
    return (
      '<g transform="translate(' +
      x +
      " " +
      y +
      ") scale(" +
      flip * 0.535 +
      ' .535)">' +
      person +
      "</g>"
    );
  }
  // A pair of mirrored, equal-length leaves turn about fixed pivots.
  // All four panel ends have the same clearance along the rear axes.
  const gap = 16,
    pivot = 146,
    reach = 116;
  const angle = ((side ? 83 : 14) * Math.PI) / 180;
  const tip = [reach * Math.cos(angle), pivot + reach * Math.sin(angle)];
  const mirror = ([x, y]) => [y, x];
  const inner = [0, gap / Math.SQRT2],
    outer = [0, pivot - gap],
    hinge = [0, pivot];
  const pair = (a, b, h0, h1, light) =>
    panel(a, b, h0, h1, light) + panel(mirror(a), mirror(b), h0, h1, light);
  const rear = pair(inner, outer, 63, 139, false);
  const screens = pair(hinge, tip, 139, 61, true);
  let lines = "";
  for (const reflect of [(p) => p, mirror]) {
    const project = (p, z = 0) => point(...reflect(p), z);
    for (const offset of [0, pivot]) {
      lines += guide([
        project([offset, offset - (offset ? 210 : 98)]),
        project([offset, offset + (offset ? 88 : 253)]),
      ]);
    }
    for (const [p, h] of [
      [hinge, 139],
      [tip, 61],
      [inner, 63],
    ]) {
      lines += guide([project(p, -21), project(p, h + 24)]);
    }
    lines += guide([project(outer, 139), project(hinge, 139)]);
    lines += guide([project(hinge), project(tip)]);
  }
  const desk =
    slab(48, 72, 0, 5, 24, 23) +
    slab(101, 72, 0, 5, 24, 23) +
    slab(42, 67, 23, 70, 34, 2) +
    slab(68, 77, 25, 13, 10, 1) +
    slab(84, 71, 25, 10, 13, 1);
  const seated = `<g transform="translate(268 239) scale(.82)" fill="${ink}" stroke="${white}" stroke-width="1.2">
 <path d="M-12 1L-14 -20L7 -20L11 0M-18 -18L-19 -37L-12 -34L-10 -19Z"/>
 <path d="M-13 -39L-9 -44L-3 -43L3 -33L11 -31L17 -35L19 -31L10 -26L3 -27L2 -23L14 -21L19 -5L24 -3L23 -1H15L10 -16L-8 -16Q-15 -17 -14 -27Z"/>
 <path d="M-10 -43Q-13 -47 -11 -51Q-9 -56 -3 -54L0 -50L1 -46L-2 -44L-4 -41Z"/>
 <path fill="none" d="M-8 -36L-4 -28L7 -24L12 -26M-10 -21L-3 -21L7 -18L11 -4L15 -1H8L4 -12M-11 -49L-6 -51L-2 -49"/>
 </g>`;
  return `<svg viewBox="0 -20 580 396" aria-hidden="true">
 <g stroke-linejoin="round" stroke-linecap="round">
 ${lines}<circle class="sun" cx="${side ? 395 : 92}" cy="${side ? 33 : 66}" r="28" fill="var(--sun)"/>
 ${rear}${walk(334, 205, -1)}${desk}${seated}${screens}
 ${walk(151, 321)}${walk(429, 321, -1)}
 </g></svg>`;
}
const play = document.querySelector("#play"),
  round = document.querySelector("#round"),
  replay = document.querySelector("#replay");
const studied = [...document.querySelectorAll("#research details")];
const found = new Set();
const designs = ["Sheltered gallery", "Open gallery"];
const critiques = [
  "Could you open the sides so readers can see the courtyard?",
  "Could you move the screens inward to give readers more privacy?",
];
const actions = ["Keep my design", "Make the change", "Test both versions"];
let side;
function draw(stage, content, focus = true) {
  play.dataset.step = stage;
  [...play.querySelectorAll(".steps i")].forEach((dot, i) =>
    dot.classList.toggle("done", i < stage),
  );
  replay.hidden = stage === 1;
  round.innerHTML = content;
  if (focus) {
    const h = round.querySelector("h2");
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    const box = play.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight)
      play.scrollIntoView({
        block: "start",
        behavior: reduce ? "instant" : "smooth",
      });
  }
}
function start(focus = true) {
  document.querySelector(".sketch")?.remove();
  document.querySelector(".answer")?.remove();
  studied.forEach((d) => (d.open = false));
  play.hidden = false;
  draw(
    1,
    `<h2>Which would you <em>keep?</em></h2>
 <p class="lead">Imagine you need a quiet place to read on a busy campus. Select A or B to try a short design critique.</p>
 <div class="plates">${designs.map((title, i) => `<button>${gallery(i)}<span><strong>${i ? "B" : "A"}</strong>${title}</span></button>`).join("")}</div>`,
    focus,
  );
  round.querySelectorAll("button").forEach((btn, i) => {
    btn.onclick = () => {
      side = i;
      review();
    };
    btn.onpointermove = (e) => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty(
        "--shift",
        ((e.clientX - r.left) / r.width - 0.5) * 17 + "px",
      );
    };
    btn.onpointerleave = () => btn.style.removeProperty("--shift");
  });
}
function review() {
  draw(
    2,
    `<div class="review"><div>${gallery(side)}</div><div>
 <h2>You chose <em>${side ? "B." : "A."}</em></h2>
 <p>${side ? "You have a view of the courtyard, but people walk past your desk." : "The screens give you privacy, but they limit your view."} An AI tool suggests a change.</p>
 <blockquote>“${critiques[side]}”</blockquote>
 <p>How would you respond?</p>
 <div class="moves">${actions.map((a) => "<button>" + a + "</button>").join("")}</div></div></div>`,
  );
  round
    .querySelectorAll(".moves button")
    .forEach((button, i) => (button.onclick = () => finish(i)));
}
const narrow = matchMedia("(max-width: 760px)");
function positionSketch() {
  const sketch = document.querySelector(".sketch");
  if (!sketch) return;
  const answer = document.querySelector(".answer");
  if (narrow.matches)
    answer.parentElement.querySelector("summary").after(sketch);
  else document.querySelector("#questions > div").append(sketch);
}
narrow.addEventListener("change", positionSketch);
function finish(last) {
  // Keep, adopt the AI suggestion, or explore both alternatives.
  const topic = [2, 1, 0][last];
  const decision =
    last === 2
      ? "Compare both sketches"
      : last === 1
        ? "Revised to " + designs[1 - side].toLowerCase()
        : "Kept the " + designs[side].toLowerCase();
  const shown =
    last === 2
      ? gallery(side) + gallery(1 - side)
      : gallery(last === 1 ? 1 - side : side);
  const reason = [
    side
      ? "You kept the view of the courtyard. What made the view worth the risk of distraction?"
      : "You kept the screens. What made privacy more important to you than a view?",
    "You took the AI tool’s advice. Would you have made the same change if a classmate had suggested it?",
    "You chose to compare the two layouts. Where would you sit in each one, and what would you notice from there?",
  ][last];
  found.add(topic);
  const section = document.querySelector("#questions");
  const match = studied[topic];
  studied.forEach((el, i) => {
    el.open = i === topic;
  });
  const count = section.querySelector("#count");
  count.hidden = false;
  count.textContent =
    found.size === 3
      ? "You’ve explored all three questions"
      : found.size + " of 3 questions explored";
  const answer = document.createElement("div");
  answer.className = "answer";
  answer.innerHTML = `<div class="sketch"><div class="outcome">${shown}</div><div class="decision">${decision}</div></div><p>${reason}</p>`;
  match.append(answer);
  positionSketch();
  // The result lives in the accordion itself. Keep replay available if the
  // visitor collapses the question or opens another one.
  play.hidden = true;
  const again = document.createElement("button");
  again.id = "again";
  again.textContent = "Play again";
  count.after(again);
  again.onclick = () => {
    again.remove();
    start();
    play.scrollIntoView({
      block: "start",
      behavior: reduce ? "instant" : "smooth",
    });
  };
  match.querySelector("summary").focus({ preventScroll: true });
  const target = section.offsetHeight < innerHeight * 0.93 ? section : match;
  target.scrollIntoView({
    block: "start",
    behavior: reduce ? "instant" : "smooth",
  });
}
replay.onclick = () => start();
start(false);
