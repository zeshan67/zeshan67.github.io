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
// Nested section cuts. Draw from the far end of the study toward the viewer.
// The solid ink band between contours masks the hidden portions of later ribs.
function pavilion(open) {
  const id = open ? "unfurl" : "coil";
  const { cos, sin, PI } = Math;
  const ink = "#191916",
    paper = "#f6f2df",
    sun = "#ffda00";
  let out = `<defs>
 <pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(65)">
 <path d="M0 0V4" stroke="${paper}" stroke-width="1.2"/></pattern></defs>
 <g class="sun"><circle cx="${open ? 165 : 386}" cy="103" r="74" fill="${sun}"/></g>
 <ellipse cx="277" cy="251" rx="218" ry="19" fill="url(#${id})" opacity=".46"/>
 <g class="ribs" stroke-linejoin="round">`;
  for (let i = 0; i < 43; i++) {
    const u = i / 42,
      theta = PI * u;
    const x = open ? 105 + 348 * u : 345 - 155 * u + 37 * sin(2 * theta);
    let y = open
      ? 159 - 43 * sin(2 * theta - 0.4)
      : 143 + 27 * u - 20 * sin(theta);
    const a = open ? 0.65 * cos(theta + 0.55) : 1.52 * (1 - u) - 0.12;
    const w = open ? 49 + 27 * sin(theta) : 72 + 21 * u,
      h = open ? 66 + 19 * cos(2 * theta) : 83 + 7 * cos(theta);
    if (open) y = Math.min(y, 260 + w * sin(a) - h * cos(a));
    // A closed perimeter and a folded, open section use the same local axes.
    function pt(dx, dy) {
      return [
        (x + dx * cos(a) - dy * sin(a)).toFixed(2),
        (y + dx * sin(a) + dy * cos(a)).toFixed(2),
      ].join(" ");
    }
    function contour(d) {
      const X = w - d,
        Y = h - d;
      return open
        ? "M" +
            pt(-X, Y) +
            "L" +
            pt(-X, -Y) +
            "L" +
            pt(X, -Y) +
            "L" +
            pt(X, -Y * 0.27)
        : "M" +
            pt(-X, Y) +
            " L" +
            pt(-X, -Y) +
            " L" +
            pt(X, -Y) +
            " L" +
            pt(X, Y) +
            "Z";
    }
    let band = open
      ? contour(0) +
        " L" +
        pt(w - 13, -(h - 13) * 0.27) +
        " L" +
        pt(w - 13, -h + 13) +
        " L" +
        pt(-w + 13, -h + 13) +
        " L" +
        pt(-w + 13, h - 13) +
        "Z"
      : contour(0) + contour(15);
    out +=
      '<path d="' +
      band +
      '" fill-rule="evenodd" fill="' +
      ink +
      '" stroke="' +
      (i === 42 ? sun : paper) +
      '" stroke-width="' +
      (i === 42 ? 2.6 : 1.12) +
      '"/>';
  }
  // Same 1.7-m figure and ground line on each plate.
  out +=
    '</g><path d="M44 260H516" stroke="' +
    paper +
    '" stroke-opacity=".48" stroke-width=".85"/>';
  out +=
    '<g class="visitor"><g transform="translate(' +
    (open ? 166 : 188) +
    ' 259) scale(.91)" fill="' +
    ink +
    '" stroke="' +
    sun +
    '" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M-3 -58L-3 -61Q-7 -64 -5 -70Q0 -75 5 -70L6 -66L7 -64L5 -63L5 -60L2 -60L3 -57L8 -54L9 -38L7 -30L5 -29L4 -19L6 -4L11 -1L11 0L1 0L-2 -25L-6 -4L-3 -1L-3 0L-12 0L-9 -18L-8 -31L-10 -36L-8 -53Z"/><path d="M-4 -49L-5 -32L-7 -29M4 -49L4 -33L5 -29M-7 -32L4 -32"/></g></g>';
  return out;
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
      ? "“The reader is in full view of passersby. Where could the form fold inward to give them privacy?”"
      : "“The curve shelters the reader but closes off the view. Where could you pull it apart to let the eye travel?”";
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
