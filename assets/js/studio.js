window.study = 0;
const studies = document.querySelector(".studies");
studies.hidden = false;
const buttons = [...studies.children];
const data = [
  [
    "Creative<br>Learning",
    "I study how people learn to design, how they judge their own work, and what changes when AI enters the design studio.",
    "Iteration",
    "A twisting ring of paper fins with a yellow sphere and two slender orbits.",
  ],
  [
    "Human–AI<br>Interaction",
    "Who gets to steer a design when a student and an AI tool take turns proposing ideas?",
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
      document
        .querySelectorAll("#research details")
        .forEach((d, j) => (d.open = i === j));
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
// Common axonometric projection keeps columns, slab edges and screens registered.
function pavilion(open) {
  const id = open ? "east" : "west",
    paper = "#f4efdf",
    ink = "#22241f",
    hatch = "url(#" + id + ")";
  const pt = (x, y, z) => [86 + x + y, 209 + x * 0.2 - y * 0.49 - z];
  const polygon = (points, fill = paper) =>
    '<polygon points="' + points.join(" ") + '" fill="' + fill + '"/>';
  function block(x, y, z, w, d, h, top = paper, front = paper, side = hatch) {
    const a = pt(x, y, z),
      b = pt(x + w, y, z),
      c = pt(x + w, y + d, z),
      A = pt(x, y, z + h),
      B = pt(x + w, y, z + h),
      C = pt(x + w, y + d, z + h),
      D = pt(x, y + d, z + h);
    return (
      polygon([a, b, B, A], front) +
      polygon([b, c, C, B], side) +
      polygon([A, B, C, D], top)
    );
  }
  let drawing =
    '<defs><pattern id="' +
    id +
    '" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="3" height="3" fill="#dcd6c6"/><path stroke="' +
    ink +
    '" stroke-width=".85" d="M0 0V3"/></pattern></defs>';
  drawing += '<circle class="sun" cx="415" cy="96" r="64" fill="#ffda00"/>';
  // A branching pen drawing on the rear plane.
  let twigs = "";
  function tree(x, y, length, a, n) {
    const X = x + length * Math.sin(a),
      Y = y - length * Math.cos(a);
    twigs +=
      "M" +
      x.toFixed(1) +
      " " +
      y.toFixed(1) +
      "L" +
      X.toFixed(1) +
      " " +
      Y.toFixed(1);
    if (n > 0) {
      tree(X, Y, length * 0.73, a - 0.39, n - 1);
      tree(X, Y, length * 0.77, a + 0.45, n - 1);
    }
  }
  tree(449, 189, 47, -0.07, 7);
  drawing +=
    '<g class="tree" stroke="' +
    ink +
    '" fill="none"><path opacity=".8" stroke-width=".95" d="' +
    twigs +
    '"/><path stroke-width="2.2" d="M449 189L446 142L431 111M446 142L459 108"/></g>';
  drawing +=
    '<g stroke="' +
    ink +
    '" stroke-linejoin="round" stroke-width="1.35"><path d="M25 221L395 295M247 300L531 161" stroke-width=".6" opacity=".55"/>';
  drawing += polygon(
    [pt(0, 0, -7), pt(260, 0, -7), pt(260, 110, -7), [526, 216], [411, 280]],
    hatch,
  );
  drawing += block(0, 0, -7, 260, 110, 7);
  drawing += polygon(
    [
      pt(12, 99, 0),
      pt(240, 99, 0),
      pt(259, 57, 0),
      pt(259, 17, 0),
      pt(60, 17, 0),
    ],
    "#d2cdbc",
  );
  if (!open) {
    drawing += block(10, 92, 0, 231, 7, 106, paper, hatch);
    drawing += block(10, 14, 0, 7, 78, 106, paper, paper, "#cac3b3");
  } else {
    for (const x of [16, 129, 237]) drawing += block(x, 93, 0, 4, 4, 106);
  }
  drawing +=
    block(56, 44, 0, 8, 21, 15) +
    block(158, 44, 0, 8, 21, 15) +
    block(47, 42, 15, 128, 25, 4, "#ffda00");
  // Reader, drawn at the same scale as the standing figure.
  drawing +=
    '<g transform="translate(244 211) scale(1.15)" fill="' +
    paper +
    '" stroke-width="1.55"><path d="M-5 -33Q-2 -38 4 -34L9 -24L16 -27L18 -24L8 -19L4 -21L4 -16L19 -15L22 -2L26 1L18 1L14 -10L-2 -10Q-9 -10 -7 -19Z"/><path d="M-3 -36L-4 -41Q-3 -47 3 -45L6 -42L6 -37L2 -35L2 -33Z"/><path d="M13 -26L10 -32L16 -30L24 -34L21 -26L16 -24Z"/></g>';
  if (open) {
    for (const x of [16, 237]) drawing += block(x, 12, 0, 4, 4, 106);
  } else {
    for (let y = 88; y >= 12; y -= 8) drawing += block(234, y, 0, 7, 3, 106);
    drawing += block(10, 12, 0, 51, 6, 106);
    for (let x = 15; x < 59; x += 5)
      drawing += '<path stroke-width=".7" d="M' + pt(x, 12, 0) + 'v-106"/>';
  }
  drawing += block(5, 8, 106, 242, 96, open ? 5 : 10, paper, paper, hatch);
  for (let x = 35; x < 240; x += 30)
    drawing +=
      '<path stroke-width=".55" d="M' +
      pt(x, 8, open ? 111 : 116) +
      'l96 -47.04"/>';
  drawing += "</g>";
  drawing +=
    '<g class="visitor" stroke="' +
    ink +
    '" stroke-width="1.55" stroke-linejoin="round" fill="' +
    paper +
    '"><g transform="translate(396 256)"><path d="M-6 0H-21L-19 -3L-13 -5L-7 -28L-8 -38H6L7 -22L14 -3L13 1L4 1L4 -2L7 -4L-2 -24Z"/><path d="M-5 -57L-3 -60H2L3 -56Q10 -53 9 -39L8 -30L4 -29L3 -35L-8 -36L-9 -47Z"/><path d="M-3 -58L-4 -61L-8 -62L-7 -68Q-5 -74 2 -71Q7 -68 2 -61L2 -57Z"/><path d="M-3 -51L-9 -41L-16 -43L-17 -40L-7 -36L1 -46M5 -51L5 -39" fill="none"/></g></g>';
  return drawing;
}
const choices = document.querySelector(".choices");
choices.hidden = false;
[...choices.children].forEach((button, i) => {
  const svg = button.querySelector("svg");
  svg.innerHTML = pavilion(i);
  function move(x, y) {
    button.style.setProperty("--mx", x + "px");
    button.style.setProperty("--my", y + "px");
  }
  button.onpointermove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = button.getBoundingClientRect();
    move(
      ((e.clientX - r.left) / r.width - 0.5) * 16,
      ((e.clientY - r.top) / r.height - 0.5) * 10,
    );
  };
  button.onpointerleave = () => move(0, 0);
  button.onclick = () => {
    [...choices.children].forEach((b) =>
      b.setAttribute("aria-pressed", String(button === b)),
    );
    const critique = i
      ? "“The reader is in full view of the crowd. Could you screen part of the bench?”"
      : "“The wall blocks the view of the trees. Could you open one end of the court?”";
    const response = document.querySelector("#response");
    response.innerHTML =
      "<blockquote>" +
      critique +
      '</blockquote><p>Would you act on this advice if it came from your instructor? <button class="switch">Change the source</button></p>';
    let ai = false;
    response.querySelector("button").onclick = (e) => {
      ai = !ai;
      e.target.parentNode.firstChild.textContent =
        "Would you act on this advice if it came from " +
        (ai ? "an AI tool" : "your instructor") +
        "? ";
    };
    if (
      matchMedia("(max-width: 660px)").matches &&
      response.getBoundingClientRect().bottom > innerHeight
    )
      response.scrollIntoView({
        block: "end",
        behavior: reduce ? "instant" : "smooth",
      });
  };
});
