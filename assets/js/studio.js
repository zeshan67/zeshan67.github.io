window.study = 0;
const studies = document.querySelector(".studies");
studies.hidden = false;
const buttons = [...studies.children];
const data = [
  [
    "Creative<br>Learning",
    "I study how generative AI changes the way students learn to design, from the first sketch to the choices they make after a critique.",
    "Iteration",
    "A twisting ring of paper fins with a yellow sphere and two slender orbits.",
  ],
  [
    "Human–AI<br>Interaction",
    "Who gets to steer a design when a student and a generative AI tool take turns proposing ideas?",
    "Negotiation",
    "Light and dark leaves meet in a wave.",
  ],
  [
    "Design<br>Judgement",
    "How do students learn to spot a good idea, explain their choices and decide which feedback to act on?",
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
  "How much of a critique do we trust because of who we think wrote it?",
  "Can a student learn to generate alternatives faster than they learn to evaluate them?",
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
const termRing = document.querySelector("#terms");
function rotateTerms(degrees) {
  [...termRing.children].forEach((el, n) => {
    const angle = n * 60 + degrees - 60;
    const flip = Math.cos((angle * Math.PI) / 180) < 0 ? 180 : 0;
    el.setAttribute(
      "transform",
      "translate(250 250) rotate(" +
        angle +
        ") translate(0 -230) rotate(" +
        flip +
        ")",
    );
  });
}
function vocabulary(i) {
  termRing.innerHTML = themes[i]
    .map(
      (word) =>
        '<text dominant-baseline="central" text-anchor="middle">' +
        word +
        "</text>",
    )
    .join("");
  rotateTerms(60 * i);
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
// A single folded strip with a different section profile in each scheme.
// Each crease uses the same endpoint on both adjoining panels.
function gallery(side) {
  const open = side === 1;
  const profile = open
    ? [
        [68, 248],
        [108, 118],
        [190, 88],
        [268, 116],
        [347, 77],
        [446, 105],
        [469, 248],
      ]
    : [
        [64, 248],
        [110, 131],
        [187, 78],
        [267, 104],
        [350, 78],
        [422, 131],
        [468, 248],
      ];
  const project = ([x, y], i) => [x + i * 4, y - i * 5.25];
  let panels = "";
  for (let i = 6; i >= 0; i -= 2) {
    const near = profile.map((p) => project(p, i)),
      far = profile.map((p) => project(p, i + 2));
    const path = (points) => "M" + points.join("L");
    // Where the open gallery meets the ground it rests on just two slim edges.
    const lo = open ? 1 : 0,
      hi = open ? 5 : 6;
    panels +=
      '<path d="' +
      path([...near.slice(lo, hi + 1), ...far.slice(lo, hi + 1).reverse()]) +
      'Z"/>';
  }
  for (let j = 1; j <= 5; j++) {
    const p = profile[j];
    panels += '<path d="M' + p + "L" + project(p, 8) + '"/>';
  }
  const ends = open
    ? '<path d="M108 118L76 248H68L100 117L108 118M446 105L469 248H461L438 109Z"/><path d="M140 76L100 206M478 63L501 206"/>'
    : '<path d="M64 248L110 131L187 78L267 104L350 78L422 131L468 248H422L382 152L343 121L267 144L195 121L148 155L110 248Z"/>';
  return `<svg viewBox="0 0 580 285" aria-hidden="true">
 <circle class="sun" cx="452" cy="61" r="38" fill="var(--sun)"/>
 <g stroke="white" stroke-width="1.28" stroke-linejoin="round" fill="var(--ink)">
 <path d="M36 248H546M68 248L100 206H501L469 248" fill="none" stroke-opacity=".62"/>
 <g class="sheet">${panels}${ends}</g>
 <g transform="translate(281 248) scale(.814)">${person}</g>
 </g></svg>`;
}
const play = document.querySelector("#play"),
  round = document.querySelector("#round"),
  replay = document.querySelector("#replay");
const studied = [...document.querySelectorAll("#research details")];
const found = new Set();
const designs = ["Sheltered gallery", "Open gallery"];
const critiques = [
  "Open the sides so readers can see the courtyard.",
  "Fold the sides down to screen readers from the busy path.",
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
  draw(
    1,
    `<h2>Which would you <em>keep?</em></h2>
 <p class="lead">Choose a quiet reading gallery for a busy campus. Two more choices will reveal one of my research questions.</p>
 <div class="plates">${designs.map((title, i) => `<button>${gallery(i)}<span>${title} <i class="arrow"></i></span></button>`).join("")}</div>`,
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
 <h2>${reveal ? "What if it came from <em>generative AI?</em>" : "A suggestion for <em>your sketch.</em>"}</h2>
 <blockquote>“${critiques[side]}”</blockquote>
 <p>${reveal ? "You chose “" + actions[first] + "”. Would you make the same choice now?" : "You don’t know who wrote this. What would you do next?"}</p>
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
  const label = studied[topic].querySelector("summary").textContent.trim();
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
      ? "You reconsidered the suggestion to " +
        proposal +
        " when it was attributed to AI. What role did the source play?"
      : topic === 0
        ? "Both times you chose to test the idea. Comparing a view of the courtyard with a sheltered reading spot gives you a way to learn through making."
        : "You stood by your first decision. Your choice put " +
          ["shelter", "a view of the courtyard"][side ^ last] +
          " first.";
  const question = studied[topic].querySelector("p").textContent.trim();
  const again = found.has(topic);
  found.add(topic);
  studied.forEach((el, i) => {
    el.open = false;
    el.classList.toggle("found", found.has(i));
  });
  const count = document.querySelector("#count");
  count.hidden = false;
  count.textContent =
    found.size === 3
      ? "All three questions discovered"
      : found.size + " of 3 questions discovered";
  draw(
    4,
    `<div class="review result"><div><div class="outcome">${shown}</div><p>${decision}</p></div><div>
 <h2>${label}</h2><p>${reason}</p>
 <blockquote>${question}</blockquote>
 <div class="moves"><button id="again">Play again ↺</button><button id="topic">Explore ${label.toLowerCase()} ↑</button></div>
 <p class="score">${count.textContent}${found.size < 3 ? " · " + (again ? (!found.has(0) ? "Try testing both versions twice." : !found.has(1) ? "Try changing your mind." : "Try sticking with one design.") : "Play another round to find the rest.") : "."}</p></div></div>`,
  );
  round.querySelector("#again").onclick = () => start();
  round.querySelector("#topic").onclick = () => {
    buttons[topic].click();
    document.querySelector("h1").tabIndex = -1;
    document.querySelector("h1").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
  };
}
replay.onclick = () => start();
play.hidden = false;
start(false);
