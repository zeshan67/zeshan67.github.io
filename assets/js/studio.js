window.study = 0;
const studies = document.querySelector(".studies");
studies.hidden = false;
const buttons = [...studies.children];
const data = [
  [
    "Creative<br>Learning",
    "I study how people learn to design, how they judge their own work, and what changes when AI enters the design studio.",
    "Iteration",
    "A twisting ring of paper fins with a yellow sphere and polished steel orbit.",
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
      const [title, text, name, alt] = data[i];
      document.querySelector(".hero").dataset.index = i;
      document.querySelector("h1").innerHTML = title + "<span>.</span>";
      document.querySelector(".intro p").textContent = text;
      document.querySelector("#caption").textContent =
        "Fig. 0" + (i + 1) + " / " + name;
      const poster = document.querySelector("#poster");
      poster.src = "assets/study-" + (i + 1) + ".webp";
      poster.alt = alt;
      window.dispatchEvent(new Event("study"));
    }),
);

// Two projections of a frame repeated along a curved path.
const choices = document.querySelector(".choices");
choices.hidden = false;
[...choices.children].forEach((button, side) => {
  const svg = button.querySelector("svg");
  for (let n = 0; n < 47; n++) {
    const u = n / 46,
      theta = u * Math.PI * (side ? 0.42 : 1.32) - 1.75;
    const x = 247 + 119 * Math.sin(theta) + (side ? 102 * u : 0),
      y = 157 + 64 * Math.cos(theta);
    const dx = 66 * Math.sin(theta + 0.48),
      dy = 34 * Math.cos(theta + 0.48);
    const h = 90 + 27 * Math.sin(u * 4 + side * 2);
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute(
      "d",
      "M" +
        [x - dx, y - dy + 43] +
        "v-" +
        h +
        "l" +
        [2 * dx, 2 * dy] +
        "v" +
        h +
        "l" +
        [-2 * dx, -2 * dy] +
        "Z",
    );
    path.setAttribute("fill", "#1b1b19");
    path.setAttribute("stroke", n === 35 ? "#ffda00" : "#faf8ee");
    path.setAttribute("stroke-width", n === 35 ? 4 : 1.3);
    svg.append(path);
  }
  button.onclick = () => {
    [...choices.children].forEach((b) =>
      b.setAttribute("aria-pressed", String(button === b)),
    );
    const critique = side
      ? "“The open edge leaves someone reading in full view of the crowd. Try wrapping the structure around the seat.”"
      : "“The enclosure cuts off the view of the trees. Try opening the structure toward the courtyard.”";
    document.querySelector("#response").innerHTML =
      "<p>" +
      critique +
      "</p><p>Imagine your instructor gave you that feedback on " +
      (side ? "B" : "A") +
      ". Now imagine it came from an AI tool. Would you make the same revision?</p>";
  };
});
const questions = [
  document.querySelector("#thinking").textContent,
  "How much of a critique do we trust because of who we think wrote it?",
  "Can a student learn to generate alternatives faster than they learn to evaluate them?",
];
if ("IntersectionObserver" in window) {
  const mark = document.querySelector(".endmark");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      mark.classList.add("arrived");
      observer.disconnect();
    }
  });
  observer.observe(mark);
}
