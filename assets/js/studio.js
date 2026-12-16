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
      document.querySelector("#thinking").textContent = questions[i];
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
    124 + 0.51 * (x + y) - z,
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
  // Two parallel faces with a cut-through opening, head, sill and jambs.
  function wall(x, y, X, Y, height, light, windowWidth = 0, sill = 29) {
    const dx = X - x,
      dy = Y - y,
      L = Math.hypot(dx, dy);
    const p = (u, z, d = 0) =>
      point(x + dx * u - (dy * d) / L, y + dy * u + (dx * d) / L, z);
    const face = [p(0, 0), p(1, 0), p(1, height), p(0, height)];
    const l = 0.5 - windowWidth / (2 * L),
      r = 1 - l,
      t = height - 17;
    let opening = "",
      reveal = "";
    if (windowWidth) {
      opening = loop([p(l, sill), p(r, sill), p(r, t), p(l, t)]);
      const jamb = dx > dy ? l : r;
      reveal =
        poly(
          [p(jamb, sill), p(jamb, t), p(jamb, t, 4), p(jamb, sill, 4)],
          edge,
          ink,
          0.85,
        ) +
        poly(
          [p(l, sill), p(r, sill), p(r, sill, 4), p(l, sill, 4)],
          white,
          ink,
          0.85,
        );
    }
    const end = dx - dy > 0 ? 0 : 1;
    return (
      poly(
        [p(end, 0), p(end, 0, 4), p(end, height, 4), p(end, height)],
        edge,
        ink,
        0.9,
      ) +
      '<path fill-rule="evenodd" fill="' +
      (light ? white : ink) +
      '" stroke="' +
      (light ? ink : white) +
      '" stroke-width="1.15" d="' +
      loop(face) +
      opening +
      '"/>' +
      reveal +
      poly(
        [p(0, height), p(0, height, 4), p(1, height, 4), p(1, height)],
        white,
        ink,
        0.85,
      )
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
  const corners = [
    [0, 0],
    [164, 0],
    [164, 164],
    [0, 164],
  ];
  const plan = (z) => corners.map(([x, y]) => point(x, y, z));
  let lines =
    guide([...plan(0), point(0, 0)]) + guide([...plan(92), point(0, 0)]);
  for (const [x, y] of corners) lines += guide([point(x, y), point(x, y, 92)]);
  const rear =
    wall(0, 128, 0, 8, 92, false, 67) + wall(8, 0, 128, 0, 92, false, 60);
  const desk =
    slab(48, 72, 0, 5, 24, 23) +
    slab(101, 72, 0, 5, 24, 23) +
    slab(42, 67, 23, 70, 34, 2) +
    slab(68, 77, 25, 13, 10, 1) +
    slab(84, 71, 25, 10, 13, 1);
  const seated = `<g transform="translate(268 215) scale(.82)" fill="${ink}" stroke="${white}" stroke-width="1.2">
 <path d="M-12 1L-14 -20L7 -20L11 0M-18 -18L-19 -37L-12 -34L-10 -19Z"/>
 <path d="M-13 -39L-9 -44L-3 -43L3 -33L11 -31L17 -35L19 -31L10 -26L3 -27L2 -23L14 -21L19 -5L24 -3L23 -1H15L10 -16L-8 -16Q-15 -17 -14 -27Z"/>
 <path d="M-10 -43Q-13 -47 -11 -51Q-9 -56 -3 -54L0 -50L1 -46L-2 -44L-4 -41Z"/>
 <path fill="none" d="M-8 -36L-4 -28L7 -24L12 -26M-10 -21L-3 -21L7 -18L11 -4L15 -1H8L4 -12M-11 -49L-6 -51L-2 -49"/>
 </g>`;
  const screens = side
    ? wall(-26, 137, -13, 58, 92, true, 33) +
      wall(59, -14, 139, -25, 92, true, 36)
    : wall(0, 162, 109, 162, 92, true, 43) +
      wall(162, 2, 162, 108, 92, true, 41);
  const cheeks = side
    ? wall(-26, 137, 1, 161, 92, false) + wall(139, -25, 164, -1, 92, false)
    : wall(0, 162, 0, 128, 92, false) + wall(128, 0, 162, 2, 92, false);
  return `<svg viewBox="0 0 580 335" aria-hidden="true">
 <circle class="sun" cx="439" cy="61" r="32" fill="var(--sun)"/>
 <g stroke-linejoin="round" stroke-linecap="round">
 ${lines}${walk(99, 119)}${rear}${walk(326, 180, -1)}${desk}${seated}${cheeks}${screens}
 ${walk(410, 277, -1)}${walk(155, 296)}${walk(119, 283, -1)}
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
let side, first;
function draw(stage, content, focus = true) {
  play.dataset.step = stage;
  [...play.querySelectorAll(".steps i")].forEach((dot, i) =>
    dot.classList.toggle("done", i < stage),
  );
  replay.hidden = stage === 1 || stage === 4;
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
      review(false);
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
function review(reveal) {
  draw(
    reveal ? 3 : 2,
    `<div class="review"><div>${gallery(side)}</div><div>
 <h2>${reveal ? "What if <em>AI</em> suggested it?" : "You chose <em>" + (side ? "B." : "A.") + "</em>"}</h2>
 <p>${reveal ? ["You decided to keep your original design.", "You decided to change the design.", "You decided to test both versions."][first] + " Imagine the same comment came from a generative AI tool." : side ? "The open gallery gives readers a view of the courtyard. Someone reviewing your choice has a concern about the busy path nearby." : "The screens offer privacy. Someone reviewing your choice wonders what readers can see from inside."}</p>
 <blockquote>“${critiques[side]}”</blockquote>
 <p>${reveal ? "What would you do now?" : "How would you respond?"}</p>
 <div class="moves">${actions.map((a) => "<button>" + a + "</button>").join("")}</div></div></div>`,
  );
  round.querySelectorAll(".moves button").forEach(
    (b, i) =>
      (b.onclick = () => {
        if (!reveal) {
          first = i;
          review(true);
        } else finish(i);
      }),
  );
}
function finish(last) {
  // The source is the only new information. A change raises a question
  // about attribution. A stable decision separates exploration from judgement.
  const topic = last !== first ? 1 : last === 2 ? 0 : 2;

  const proposal = side ? "screen the gallery" : "open the gallery";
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
  const reason =
    topic === 1
      ? "You changed your mind about whether to " +
        proposal +
        " after you saw the AI label. Did knowing the source affect your decision?"
      : topic === 0
        ? "You chose to test both designs each time. Comparing the two could help you see how much privacy a reader would trade for a view."
        : "You made the same decision both times. Your final design puts " +
          ["shelter", "a view of the courtyard"][side ^ last] +
          " first.";
  found.add(topic);
  const section = document.querySelector("#questions");
  const match = studied[topic];
  studied.forEach((el, i) => {
    el.open = i === topic;
    el.classList.toggle("found", found.has(i));
  });
  const count = section.querySelector("#count");
  count.hidden = false;
  count.textContent =
    found.size === 3
      ? "You’ve explored all three questions"
      : found.size + " of 3 questions explored";
  const answer = document.createElement("div");
  answer.className = "answer";
  answer.innerHTML =
    "<p>" +
    reason +
    '</p><div class="outcome">' +
    shown +
    '</div><p class="decision">' +
    decision +
    "</p>";
  match.append(answer);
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
