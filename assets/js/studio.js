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
// Source rectangles for standing visitors on the transparent 2048 × 1152 sheet.
const readers = [
  [1224, 321, 108, 222],
  [1362, 330, 130, 219],
  [1557, 322, 111, 220],
  [1720, 320, 99, 222],
  [1850, 326, 105, 217],
  [1606, 590, 100, 226],
  [1742, 600, 92, 217],
  [1864, 608, 119, 208],
  [816, 883, 162, 217],
  [1052, 883, 124, 211],
  [1231, 888, 97, 209],
  [1600, 880, 112, 226],
];
// Scatter within clear ground around each silhouette. Keep each arrangement
// stable as the visitor moves through selection, review and results.
const crowds = [
  [
    [71, 212],
    [100, 342],
    [481, 322],
    [503, 170],
  ],
  [
    [60, 258],
    [130, 355],
    [457, 354],
    [524, 232],
  ],
].map((slots) => {
  const available = readers.slice();
  return slots.map(([x, y], i) => {
    const [sx, sy, w, h] = available.splice(
      Math.floor(Math.random() * available.length),
      1,
    )[0];
    const scale = y < 270 ? 0.17 : 0.19;
    return {
      x: x + Math.random() * 18 - 9 - (w * scale) / 2,
      y: y + Math.random() * 24 - 12 - h * scale,
      sx,
      sy,
      w,
      h,
      scale,
      depth: [-0.55, 0.85, -0.95, 0.65][i],
    };
  });
});
let modelNumber = 0;
function people(side) {
  const id = "readers-" + ++modelNumber;
  return (
    `<defs><image id="${id}" href="assets/gallery-people.webp" width="2048" height="1152"/></defs>` +
    crowds[side]
      .map(
        ({ x, y, sx, sy, w, h, scale, depth }) =>
          `<g class="visitor" style="--depth:${depth}"><svg x="${x}" y="${y}" width="${w * scale}" height="${h * scale}" viewBox="${sx} ${sy} ${w} ${h}" overflow="hidden"><use href="#${id}"/></svg></g>`,
      )
      .join("")
  );
}
// Both models share one transparent sheet. The nested viewport isolates
// one half without resampling the original or including the adjacent model.
function gallery(side) {
  const left = side ? 1024 : 0;
  const label = side
    ? "Folded canopy above an open stepped reading space"
    : "Folded walls enclosing individual reading spaces";
  return `<svg class="gallery-model" viewBox="0 0 580 396" role="img" aria-label="${label}">
    <circle class="sun" cx="${side ? 435 : 111}" cy="${side ? 44 : 75}" r="28" fill="var(--sun)"/>
    <svg x="${side ? 87 : 74}" y="53" width="422" height="336" viewBox="${left} 182 1024 816" overflow="hidden">
      <image href="assets/gallery-pair.webp" width="2048" height="1152"/>
    </svg>
    ${people(side)}
  </svg>`;
}
const play = document.querySelector("#play"),
  round = document.querySelector("#round"),
  replay = document.querySelector("#replay");
const studied = [...document.querySelectorAll("#research details")];
const found = new Set();
const designs = ["Sheltered gallery", "Open gallery"];
const critiques = [
  "Could you open up the reading areas so people can see across the gallery?",
  "Could you enclose some of the desks to give readers more privacy?",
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
    `<h2 id="gallery-prompt">Which would you <em>keep?</em></h2>
 <p class="lead">You need a quiet place to read on campus. <b>Pick A or B</b> to start the critique.</p>
 <div class="plates" role="group" aria-labelledby="gallery-prompt">${designs.map((title, i) => `<button aria-label="Pick ${i ? "B" : "A"}, ${title}">${gallery(i)}<span><strong><b class="pick">Pick </b>${i ? "B" : "A"}</strong>${title}</span></button>`).join("")}</div>`,
    focus,
  );
  round.querySelectorAll("button").forEach((btn, i) => {
    btn.onclick = () => {
      side = i;
      review();
    };
  });
}
// Delegate to the shared section so replayed and newly expanded models work too.
const research = document.querySelector("#research");
function motionArea(e) {
  return e.target.closest(".plates button, .review > div:first-child, .sketch");
}
function moveVisitors(e) {
  if (reduce) return;
  const area = motionArea(e);
  if (!area) return;
  const r = area.getBoundingClientRect();
  area.style.setProperty(
    "--shift",
    ((e.clientX - r.left) / r.width - 0.5) * 17 + "px",
  );
  area.style.setProperty(
    "--drift",
    ((e.clientY - r.top) / r.height - 0.5) * 10 + "px",
  );
}
function resetVisitors(e) {
  const area = motionArea(e);
  if (!area || (e.type === "pointerout" && area.contains(e.relatedTarget)))
    return;
  area.style.removeProperty("--shift");
  area.style.removeProperty("--drift");
}
research.addEventListener("pointermove", moveVisitors);
research.addEventListener("pointerdown", moveVisitors);
research.addEventListener("pointerout", resetVisitors);
research.addEventListener("pointercancel", resetVisitors);
research.addEventListener("pointerup", (e) => {
  if (e.pointerType !== "mouse") resetVisitors(e);
});
function review() {
  draw(
    2,
    `<div class="review"><div>${gallery(side)}</div><div>
 <h2>You chose <em>${side ? "B." : "A."}</em></h2>
 <p>${side ? "You can see across the gallery, but people walk past your desk." : "The folded walls give you privacy, but they limit your view."} An AI tool suggests a change.</p>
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
  else document.querySelector("#questions > div").after(sketch);
}
narrow.addEventListener("change", positionSketch);
function finish(last) {
  // Keep, adopt the AI suggestion, or explore both alternatives.
  const topic = [2, 1, 0][last];
  const decision =
    last === 2
      ? "Compare both models"
      : last === 1
        ? "Revised to " + designs[1 - side].toLowerCase()
        : "Kept the " + designs[side].toLowerCase();
  const shown =
    last === 2
      ? gallery(side) + gallery(1 - side)
      : gallery(last === 1 ? 1 - side : side);
  const reason = [
    side
      ? "You kept the open view. What made the view worth the risk of distraction?"
      : "You kept the sheltered desks. What made privacy more important to you than a view?",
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
