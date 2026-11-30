"use strict";
const $ = (id) => document.getElementById(id),
  app = $("app");
const fresh = () => ({ done: [], scores: {}, seen: [], final: null });
let data = fresh();
try {
  const saved = JSON.parse(localStorage.getItem("volleyball-arena-v1"));
  if (
    saved &&
    Array.isArray(saved.done) &&
    Array.isArray(saved.seen) &&
    saved.scores
  )
    data = saved;
} catch (e) {}
let screen = "start",
  level = 0,
  skill = 0,
  quiz = null;
const save = () => {
  try {
    localStorage.setItem("volleyball-arena-v1", JSON.stringify(data));
  } catch (e) {}
};
const points = () =>
  Object.values(data.scores).reduce((a, b) => a + b, 0) * 10 +
  data.done.length * 50;
const unlocked = (i) => i === 0 || data.done.includes(i - 1);
const bar = (n, total) =>
  `<div class="bar" role="progressbar" aria-label="Progress" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${
    (n / total) * 100
  }%"></i></div>`;
const btn = (label, action, cls = "", disabled = false) =>
  `<button data-action="${action}" class="${cls}" ${
    disabled ? "disabled" : ""
  }>${label}</button>`;
const card = (h, p, extra = "") =>
  `<article class="card"><h3>${h}</h3><p>${p}</p>${extra}</article>`;
const grid = (items) => `<div class="grid">${items.join("")}</div>`;
const section = (h, body) =>
  `<section class="section"><h2>${h}</h2>${body}</section>`;
const heading = (k, h, p = "") =>
  `<div class="eyebrow">${k}</div><h1>${h}</h1>${p ? `<p>${p}</p>` : ""}`;
const diagram = (svg, caption) =>
  `<figure class="diagram">${svg}<figcaption>${caption} · Original schematic illustration</figcaption></figure>`;
const svg = (body, v = "0 0 520 300") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" role="img" aria-label="Instructional volleyball diagram">${body}</svg>`;
const ball = (x, y, r = 15) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3d9" stroke="#ffae52" stroke-width="2"/><path d="M${
    x - r
  } ${y} Q${x} ${y - r} ${x + r} ${y} M${x} ${y - r} Q${x - r / 2} ${y} ${x} ${
    y + r
  } M${x} ${y + r} Q${x + r / 2} ${y} ${
    x + r
  } ${y}" fill="none" stroke="#2a568c" stroke-width="${Math.max(1, r / 9)}"/>`;
const txt = (x, y, t, fill = "#dcecff", size = 14, anchor = "middle") =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${anchor}" font-family="system-ui,sans-serif" font-weight="700">${t}</text>`;
const arrow = (x1, y1, x2, y2) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#ffae52" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#arr)" fill="none"/>`;
const defs =
  '<defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#ffae52"/></marker></defs>';
const court = (officials = false, mark = "") =>
  svg(
    `<rect x="55" y="55" width="410" height="190" rx="9" fill="#1c5277"/><rect x="80" y="60" width="360" height="180" fill="#b87942" stroke="#fff" stroke-width="3"/><path d="M200 60V240M320 60V240" stroke="#fff" stroke-width="2.5"/><path d="M260 43V257" stroke="#f2f7ff" stroke-width="5" stroke-dasharray="4 3"/>${txt(
      260,
      25,
      "NET / CENTER LINE"
    )}${txt(200, 270, "3 m line")}${txt(320, 270, "3 m line")}${txt(
      140,
      148,
      "BACK"
    )}${txt(230, 148, "FRONT")}${txt(290, 148, "FRONT")}${txt(
      380,
      148,
      "BACK"
    )}${txt(140, 167, "ZONE")}${txt(380, 167, "ZONE")}${txt(
      260,
      293,
      "18 m × 9 m • court boundary in white"
    )}${
      officials
        ? [
            [260, 48, "R1"],
            [260, 252, "R2"],
            [260, 282, "S / AS"],
            [58, 52, "L"],
            [462, 52, "L"],
            [58, 248, "L"],
            [462, 248, "L"]
          ]
            .map(
              ([x, y, t]) =>
                `<rect x="${x - 22}" y="${
                  y - 11
                }" width="44" height="21" rx="5" fill="#0c203a" stroke="#65a8ff"/>${txt(
                  x,
                  y + 4,
                  t,
                  "#fff",
                  12
                )}`
            )
            .join("")
        : ""
    }${
      mark === "in"
        ? ball(80, 100, 10)
        : mark === "out"
        ? ball(63, 100, 10)
        : ""
    }`
  );
const heroArt = () =>
  svg(
    `<defs><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#264e80"/><stop offset="1" stop-color="#14233e"/></linearGradient><radialGradient id="glow"><stop stop-color="#65a8ff" stop-opacity=".5"/><stop offset="1" stop-color="#65a8ff" stop-opacity="0"/></radialGradient></defs><rect width="520" height="440" rx="24" fill="#101f39"/><ellipse cx="280" cy="200" rx="250" ry="200" fill="url(#glow)"/><path d="M75 165L445 165L518 430H2Z" fill="url(#floor)" stroke="#416b9a"/><g stroke="#a2caff" stroke-width="3" fill="none"><path d="M110 200H410L480 398H40Z M91 253H429 M68 319H452 M260 200V398"/></g><g stroke="#9db9d6" fill="none"><path stroke-width="5" d="M78 127V297M442 127V297"/><path stroke-width="2" d="M78 130H442V225H78Z"/>${Array.from(
      { length: 14 },
      (_, i) => `<path d="M${90 + i * 26} 130V225"/>`
    ).join("")}${[149, 168, 187, 206]
      .map((y) => `<path d="M78 ${y}H442"/>`)
      .join(
        ""
      )}</g><circle cx="260" cy="183" r="103" fill="#09152a" opacity=".4"/>${ball(
      255,
      170,
      91
    )}${txt(260, 422, "THE COURT IS YOUR CLASSROOM", "#a9bed8", 14)}`,
    "0 0 520 440"
  );
// Pose paths are hand-authored instructional schematics, not photographs.
const pose = (x, y, scale, limbs, head = [0, -76]) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linecap="round" stroke-linejoin="round"><circle cx="${
    head[0]
  }" cy="${head[1]}" r="13" fill="#ffc58a"/><path d="${
    limbs[0]
  }" fill="none" stroke="#65a8ff" stroke-width="21"/><path d="${limbs
    .slice(1)
    .join(" ")}" fill="none" stroke="#e9f2ff" stroke-width="9"/></g>`;
const poses = [
  [
    "M0 -58L0 -18",
    "M0 -50L-27 -78L-12 -99",
    "M0 -50L32 -62L50 -83",
    "M0 -18L-22 12L-38 30",
    "M0 -18L25 9L33 30"
  ],
  [
    "M0 -58L-18 -17",
    "M0 -49L30 -20L62 -10",
    "M0 -42L30 -20L62 -10",
    "M-18 -17L13 6L-7 33",
    "M-18 -17L-44 10L-53 33"
  ],
  [
    "M0 -58L0 -18",
    "M0 -50L-24 -82L-10 -103",
    "M0 -50L24 -82L10 -103",
    "M0 -18L-22 10L-28 34",
    "M0 -18L20 10L25 34"
  ],
  [
    "M0 -58L0 -18",
    "M0 -50L-28 -67L-15 -99",
    "M0 -50L27 -82L48 -105",
    "M0 -18L-22 7L-8 24",
    "M0 -18L22 2L32 23"
  ],
  [
    "M0 -58L0 -18",
    "M0 -50L-24 -80L-24 -112",
    "M0 -50L24 -80L24 -112",
    "M0 -18L-16 8L-16 30",
    "M0 -18L16 8L16 30"
  ],
  [
    "M0 -58L-25 -23",
    "M0 -49L33 -14L58 0",
    "M0 -42L33 -14L58 0",
    "M-25 -23L5 7L-13 34",
    "M-25 -23L-62 15L-86 34"
  ],
  [
    "M0 -58L-4 -18",
    "M0 -50L-27 -24L-48 -37",
    "M0 -50L28 -29L40 -40",
    "M-4 -18L-35 7L-59 32",
    "M-4 -18L37 4L48 32"
  ],
  [
    "M0 -58L0 -22",
    "M0 -50L-26 -23L-40 -9",
    "M0 -50L26 -23L40 -9",
    "M0 -22L-30 4L-42 33",
    "M0 -22L30 4L42 33"
  ],
  [
    "M0 -58L0 -18",
    "M0 -49L30 -20L60 -12",
    "M0 -42L30 -20L60 -12",
    "M0 -18L-22 12L-28 33",
    "M0 -18L22 12L28 33"
  ],
  [
    "M0 -58L0 -18",
    "M0 -50L-28 -52L-47 -43",
    "M0 -50L25 -70L21 -89",
    "M0 -18L-18 10L-24 34",
    "M0 -18L18 10L24 34"
  ],
  [
    "M0 -58L0 -22",
    "M0 -50L-26 -23L-40 -9",
    "M0 -50L26 -23L40 -9",
    "M0 -22L-30 4L-42 33",
    "M0 -22L30 4L42 33"
  ],
  [
    "M0 -58L-18 -17",
    "M0 -49L30 -20L62 -10",
    "M0 -42L30 -20L62 -10",
    "M-18 -17L13 6L-7 33",
    "M-18 -17L-44 10L-53 33"
  ],
  [
    "M0 -58L-9 -18",
    "M0 -50L-28 -24L-48 -37",
    "M0 -50L28 -29L40 -40",
    "M-9 -18L-43 5L-62 32",
    "M-9 -18L30 12L54 29"
  ],
  [
    "M0 -15L-48 0",
    "M0 -15L26 -8L55 -9",
    "M0 -10L23 0L48 1",
    "M-48 0L-73 -10L-94 -2",
    "M-48 0L-72 7L-90 8"
  ],
  [
    "M0 -58L0 -18",
    "M0 -50L-25 -77L-16 -100",
    "M0 -50L25 -77L16 -100",
    "M0 -18L-15 10L-15 30",
    "M0 -18L15 10L15 30"
  ]
];
const skillVisual = (i) => {
  if (i === 10) return court();
  let x = 210,
    y = [3, 4, 14].includes(i) ? 190 : i === 13 ? 242 : 219;
  let bx = [262, 288, 210, 270, 210, 280, 0, 0, 300, 0, 0, 288, 0, 285, 0][i],
    by = [112, 190, 100, 72, 62, 205, 0, 0, 165, 0, 0, 170, 0, 224, 0][i];
  let net = [3, 4].includes(i)
    ? `<path d="M330 65V253M330 70H480V150H330" stroke="#a9bed8" stroke-width="3" fill="none"/>${[
        350, 375, 400, 425, 450, 475
      ]
        .map((a) => `<path d="M${a} 70V150" stroke="#52739a"/>`)
        .join("")}`
    : "";
  return svg(
    `${defs}<rect x="20" y="20" width="480" height="260" rx="10" fill="#132b49"/><path d="M35 253H485" stroke="#7898bd" stroke-width="3"/>${net}${pose(
      x,
      y,
      1.05,
      poses[i],
      i === 13 ? [12, -29] : [0, -76]
    )}${bx ? ball(bx, by, 13) : ""}${
      i === 0
        ? arrow(273, 105, 403, 57)
        : i === 3
        ? arrow(285, 70, 422, 175)
        : i === 6 || i === 12
        ? arrow(280, 237, 410, 237)
        : i === 8
        ? arrow(312, 160, 410, 115)
        : i === 9
        ? txt(320, 105, "MINE!", "#ffae52", 25)
        : i === 11
        ? arrow(410, 95, 307, 160)
        : i === 14
        ? arrow(280, 205, 280, 95)
        : i === 13
        ? arrow(300, 220, 393, 220)
        : ""
    }${txt(260, 40, SKILLS[i][0], "#dcecff", 15)}`
  );
};
const faultVisual = (i) => {
  if (i === 4)
    return svg(
      `<rect x="30" y="30" width="460" height="240" fill="#b87942"/><path d="M260 30V270" stroke="white" stroke-width="6"/>${txt(
        130,
        60,
        "OWN SIDE"
      )}${txt(
        380,
        60,
        "OPPONENT SIDE"
      )}<ellipse cx="230" cy="170" rx="15" ry="35" fill="#65a8ff"/><ellipse cx="295" cy="170" rx="15" ry="35" fill="#ffae52"/>${txt(
        295,
        225,
        "Whole foot beyond line",
        "#fff",
        13
      )}`
    );
  if (i === 2)
    return svg(
      `${defs}${[1, 2, 3, 4]
        .map(
          (n, j) =>
            `<circle cx="${70 + j * 126}" cy="130" r="35" fill="${
              n === 4 ? "#84394c" : "#244f7a"
            }"/>${txt(70 + j * 126, 138, n, "#fff", 24)}${
              j < 3 ? arrow(106 + j * 126, 130, 150 + j * 126, 130) : ""
            }`
        )
        .join("")}${txt(448, 190, "FAULT", "#ffae52", 18)}${txt(
        260,
        65,
        "FOUR TEAM CONTACTS"
      )}`
    );
  if (i === 3 || i === 5)
    return svg(
      `${defs}<path d="M260 60V260M260 65H470V150H260" stroke="#dcecff" stroke-width="3" fill="none"/>${[
        285, 315, 345, 375, 405, 435, 465
      ]
        .map((x) => `<path d="M${x} 65V150" stroke="#52739a"/>`)
        .join("")}${pose(196, 188, 1, poses[3])}${ball(
        i === 5 ? 290 : 244,
        73,
        13
      )}${arrow(200, 90, i === 5 ? 300 : 260, 85)}${txt(
        260,
        285,
        i === 3
          ? "Contact with net during play"
          : "Illegal interference beyond net",
        "#ffae52"
      )}`
    );
  return svg(
    `${defs}${pose(170, 220, 1.1, poses[i === 0 ? 2 : 1])}${ball(190, 97, 16)}${
      i === 0
        ? txt(330, 118, "HOLD → THROW", "#ffae52", 20)
        : `${ball(290, 155, 15)}${arrow(211, 110, 276, 145)}${txt(
            345,
            195,
            "SECOND CONTACT",
            "#ffae52",
            15
          )}`
    }${txt(260, 35, FAULTS[i][0])}`
  );
};
function update() {
  $("header").hidden = screen === "start";
  $("xp").textContent = points() + " XP";
  $("progress").textContent = data.done.length + " / 6";
}
function render(focus = true) {
  update();
  if (screen === "start")
    app.innerHTML = `<section class="hero"><div><div class="eyebrow">Interactive learning / Season 01</div><h1>VOLLEYBALL<br><span class="accent">ARENA.</span></h1><p>The ultimate interactive volleyball learning experience. Explore history, officiating, violations, rules and skills. Then take on the championship.</p>${btn(
      data.done.length ? "CONTINUE GAME →" : "START GAME →",
      "lobby",
      "primary big"
    )}<div class="sub">6 levels · 15 skills · offline classroom edition</div></div><div class="hero-art">${heroArt()}</div></section>`;
  else if (screen === "lobby")
    app.innerHTML =
      heading(
        "Main lobby / Select your level",
        "Your road to the championship.",
        "Complete the learning activities to unlock the next level."
      ) +
      `<div class="stats"><div class="stat"><small>TOTAL POINTS</small><strong>${points()} XP</strong></div><div class="stat"><small>COMPLETED</small><strong>${
        data.done.length
      } / 6</strong></div><div class="stat"><small>AVAILABLE</small><strong>${
        LEVELS.filter((_, i) => unlocked(i)).length
      }</strong></div><div class="stat"><small>BADGES</small><strong>${
        data.done.length
      }</strong></div></div>${bar(data.done.length, 6)}` +
      grid(
        LEVELS.map(
          (l, i) =>
            `<button class="card level" data-action="level:${i}" ${
              unlocked(i) ? "" : "disabled"
            }><span class="number">0${i + 1}</span><h3>${l[0]}</h3><p>${
              l[1]
            }</p><span class="state">${
              data.done.includes(i)
                ? "✓ Completed / Review"
                : unlocked(i)
                ? "▶ Available"
                : "🔒 Locked"
            }</span></button>`
        )
      ) +
      section(
        "Achievements",
        data.done.length
          ? data.done
              .map((i) => `<span class="badge">★ ${LEVELS[i][2]}</span>`)
              .join("")
          : "<p>Complete activities to earn badges.</p>"
      ) +
      `<div class="row">${btn("Opening screen", "start")}${btn(
        "Reset progress",
        "reset"
      )}</div>`;
  else if (screen === "lesson") renderLesson();
  else if (screen === "quiz") renderQuiz();
  else if (screen === "results") renderResults();
  else if (screen === "sources") renderSources();
  if (focus) {
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
}
function renderLesson() {
  let body = "";
  if (level === 0) {
    body =
      section(
        "The origin",
        `<div class="split"><div class="panel"><h3>From Mintonette to Volleyball</h3><p>William G. Morgan, a YMCA physical education director, designed a less physically demanding alternative to basketball in 1895 in Holyoke, Massachusetts. The lesson outline gives February 9 as the date; the International Volleyball Hall of Fame places development in the winter of 1895–96. The game drew on basketball, baseball, tennis and handball.</p><p>At the 1896 YMCA conference, Alfred T. Halstead suggested the new name.</p></div>${diagram(
          heroArt(),
          "A conceptual court, not a historical photograph"
        )}</div>`
      ) +
      section(
        "Timeline / 1895–1996",
        `<div class="timeline">${HISTORY.map(
          ([y, t]) =>
            `<article class="milestone"><b>${y}</b><p>${t}</p></article>`
        ).join("")}</div>`
      ) +
      section(
        "Why volleyball matters",
        grid(
          [
            "Physical fitness and strength",
            "Teamwork and cooperation",
            "Discipline and sportsmanship",
            "Communication",
            "Coordination",
            "Confidence"
          ].map((t) =>
            card(t, "A benefit of active, cooperative participation.")
          )
        )
      ) +
      section(
        "Original rules / historical only",
        `<p>Do not apply these rules to modern matches. Historical specifications supplemented from the 1897 handbook.</p>${grid(
          ORIGINAL.map(([h, p]) => card(h, p))
        )}`
      );
  }
  if (level === 1) {
    body =
      section(
        "The officiating team",
        `<div class="split"><div><p>Officials keep matches fair, safe, orderly and consistent with the rules.</p>${OFFICIALS.map(
          (o) => card(o[0], o[1], `<span class="tag">${o[2]}</span>`)
        ).join("")}</div>${diagram(
          court(true),
          "Typical four-line-judge arrangement; R1 opposite R2 and the scoring table"
        )}</div>`
      ) +
      section(
        "Matching challenge",
        `<div class="panel"><p>Match each duty to the correct official. All five answers must be checked.</p><div class="matching">${OFFICIALS.map(
          (o, i) =>
            `<label for="match${i}">${
              o[3]
            }</label><select id="match${i}"><option value="">Choose official</option>${[
              2, 4, 0, 3, 1
            ]
              .map((j) => `<option value="${j}">${OFFICIALS[j][0]}</option>`)
              .join("")}</select>`
        ).join(
          ""
        )}</div><div id="match-feedback" aria-live="polite"></div>${btn(
          "Check matches",
          "match",
          "primary"
        )}</div>`
      );
  }
  if (level === 2) {
    body =
      section(
        "Referee responsibilities",
        grid(
          [
            "Control the match",
            "Make violation decisions",
            "Use official hand signals",
            "Manage players and officials"
          ].map((t) =>
            card(
              t,
              "Apply the rules consistently and communicate decisions clearly."
            )
          )
        )
      ) +
      section(
        "Six violations",
        grid(
          FAULTS.map(
            (f, i) =>
              `<article class="card"><h3>${f[0]}</h3>${diagram(
                faultVisual(i),
                f[0]
              )}<p>${f[1]}</p><p><b class="accent">Violation:</b> ${
                f[2]
              }</p><p><b>Correct play:</b> ${f[3]}</p></article>`
          )
        )
      );
  }
  if (level === 3) {
    body =
      section(
        "Court layout",
        diagram(
          court(),
          "Regulation 18 × 9 m indoor court; attack lines 3 m from center"
        )
      ) +
      section(
        "Modern basic rules",
        grid(
          RULES.map((r) => card(r[0], r[1], `<p><b>Example:</b> ${r[2]}</p>`))
        )
      ) +
      section(
        "Line call / compare",
        `<div class="split">${diagram(
          court(false, "in"),
          "IN — ball contacts the sideline"
        )}${diagram(court(false, "out"), "OUT — ball entirely outside")}</div>`
      );
  }
  if (level === 4) {
    let s = SKILLS[skill];
    body = `<section class="section"><div class="row"><span class="tag">Skill ${
      skill + 1
    } of 15</span><span class="small">${
      data.seen.length
    } / 15 viewed</span></div>${bar(
      data.seen.length,
      15
    )}<div class="skill-nav" aria-label="Select a skill">${SKILLS.map(
      (x, i) =>
        `<button title="${x[0]}" aria-label="Skill ${i + 1}: ${
          x[0]
        }" aria-current="${i === skill ? "step" : "false"}" class="${
          i === skill ? "active" : ""
        } ${data.seen.includes(i) ? "seen" : ""}" data-action="skill:${i}">${
          i + 1
        }</button>`
    ).join("")}</div><div class="split"><div class="panel"><h2>${s[0]}</h2><p>${
      s[1]
    }</p><h3>Purpose</h3><p>${s[2]}</p><h3>Technique</h3><p>${
      s[3]
    }</p><h3>Game situation</h3><p>${s[4]}</p></div>${diagram(
      skillVisual(skill),
      s[0] + " • simplified training visual"
    )}</div><div class="row">${btn(
      "← Previous",
      "skill:" + (skill - 1),
      "",
      skill === 0
    )}${btn(
      "Next skill →",
      "skill:" + (skill + 1),
      "primary",
      skill === 14
    )}</div></section>`;
  }
  app.innerHTML =
    heading(
      "Level 0" + (level + 1) + " / Learning phase",
      LEVELS[level][0],
      LEVELS[level][1]
    ) +
    body +
    `<div class="panel row"><div><h3>Knowledge check</h3><p class="small">${
      level === 4 && data.seen.length < 15
        ? "View every skill to unlock the activity."
        : "Answer every question to complete this level."
    }</p></div>${btn(
      "Begin activity →",
      "check",
      "primary",
      level === 4 && data.seen.length < 15
    )}</div><div class="section">${btn("← Main lobby", "lobby")}</div>`;
}
function beginQuiz(i) {
  level = i;
  quiz = { items: i === 5 ? FINAL : CHECKS[i], answers: [], index: 0 };
  screen = "quiz";
  render();
}
function renderQuiz() {
  let q = quiz.items[quiz.index],
    ans = quiz.answers[quiz.index],
    answered = ans !== undefined;
  app.innerHTML =
    heading(
      level === 5
        ? "Championship / Final challenge"
        : "Level " + (level + 1) + " / Knowledge check",
      level === 5 ? "Championship Quiz" : "Test your knowledge",
      "Select the best answer. Read the feedback before continuing."
    ) +
    `<div class="question panel"><div class="row"><span class="tag">Question ${
      quiz.index + 1
    } / ${quiz.items.length} · ${q.category}</span><span class="small">${
      quiz.answers.filter((a, i) => a === quiz.items[i].answer).length
    } correct</span></div>${bar(quiz.answers.length, quiz.items.length)}<h2>${
      q.prompt
    }</h2><div class="options">${q.options
      .map((o, i) =>
        btn(
          String.fromCharCode(65 + i) + ". " + o,
          "answer:" + i,
          answered
            ? i === q.answer
              ? "correct"
              : i === ans
              ? "wrong"
              : ""
            : "",
          answered
        )
      )
      .join("")}</div>${
      answered
        ? `<div class="feedback ${
            ans === q.answer ? "good" : "bad"
          }" role="status"><b>${
            ans === q.answer ? "✓ Correct!" : "✕ Not quite."
          }</b> ${q.explain}</div>${btn(
            quiz.index === quiz.items.length - 1
              ? level === 5
                ? "See final results →"
                : "View activity result →"
              : "Next question →",
            "next",
            "primary"
          )}`
        : ""
    }</div>${btn("← Leave activity", "lobby")}`;
}
function finish() {
  let score = quiz.answers.filter((a, i) => a === quiz.items[i].answer).length;
  let result = { score, total: quiz.items.length, answers: [...quiz.answers] };
  data.scores[level] = Math.max(data.scores[level] || 0, score);
  if (level === 5) {
    data.final = result;
    if (!data.done.includes(5)) data.done.push(5);
  }
  save();
  screen = "results";
  render();
}
function renderResults() {
  let r =
    level === 5
      ? data.final
      : {
          score: quiz.answers.filter((a, i) => a === quiz.items[i].answer)
            .length,
          total: quiz.items.length,
          answers: quiz.answers
        };
  let qs = level === 5 ? FINAL : quiz.items;
  let pct = Math.round((r.score / r.total) * 100),
    passed = pct >= 60;
  app.innerHTML =
    heading(
      level === 5 ? "Championship / Final results" : "Activity / Results",
      level === 5
        ? "Final scoreboard"
        : passed
        ? "Activity cleared."
        : "Keep training."
    ) +
    `<div class="panel"><div class="score">${pct}%</div><h2>${r.score} / ${
      r.total
    } correct</h2><p>${
      pct >= 85
        ? "Strong performance."
        : passed
        ? "Good progress — review the missed questions."
        : "Review the lesson and try again."
    } ${
      level === 5
        ? "Your championship score is recorded."
        : "A score of at least 60% unlocks the next level."
    }</p><p>${points()} XP · ${data.done.length}/6 levels completed</p>${
      level === 5
        ? data.done
            .map((i) => `<span class="badge">★ ${LEVELS[i][2]}</span>`)
            .join("")
        : ""
    }<div class="row section">${
      level !== 5 && passed
        ? btn("Complete level →", "complete", "primary")
        : ""
    }${btn("Review lesson", "review")}${btn("Try again", "retry")}${btn(
      "Main lobby",
      "lobby"
    )}</div></div>` +
    section(
      "Answer review",
      `<div class="panel">${qs
        .map(
          (q, i) =>
            `<div class="review-item"><b>${
              r.answers[i] === q.answer ? "✓" : "✕"
            } ${i + 1}. ${q.prompt}</b><p class="small">Your answer: ${
              q.options[r.answers[i]]
            } · Correct: ${q.options[q.answer]}<br>${q.explain}</p></div>`
        )
        .join("")}</div>`
    );
}
function renderSources() {
  app.innerHTML =
    heading("Content transparency", "Sources & notes") +
    `<div class="panel"><p>The supplied master prompt is the basis for the lesson structure, listed facts and skill names. The separate OFFICIATING VB document was not available; wording and complete source fidelity cannot be verified.</p><p>Supplemental modern explanations: <a href="https://www.fivb.com/volleyball/the-game/official-volleyball-rules/" target="_blank" rel="noopener">FIVB Official Volleyball Rules 2025–2028</a> (rules 1, 6, 8–11 and 22–29). Simplified for classroom use; consult the current competition rules for exceptions.</p><p>Historical references: <a href="https://www.fivb.com/volleyball/the-game/history/" target="_blank" rel="noopener">FIVB history</a>; <a href="https://www.volleyhall.org/history-of-volleyball.html" target="_blank" rel="noopener">International Volleyball Hall of Fame</a>; <a href="https://cdm16122.contentdm.oclc.org/digital/collection/p15370coll2/id/1730" target="_blank" rel="noopener">Springfield College original rules archive</a>; <a href="https://www.volleyball1on1.com/1897-association-athletic-league-handbook-volleyball/" target="_blank" rel="noopener">1897 handbook transcription</a>.</p><p>Skill coaching examples and diagrams are original simplified educational material, not source quotations or official photographs. Historical milestone dates are retained from the supplied outline where noted. Practice physical skills under qualified supervision.</p><p>Scoring: 10 XP per correct answer at your best attempt per level, plus 50 XP for each completed level. Badges indicate completion, not mastery. Lesson pass threshold: 60%; the championship records results at any score. Progress is stored in this browser only.</p></div><div class="section">${btn(
      "← Main lobby",
      "lobby"
    )}</div>`;
}
function goLevel(i) {
  if (!unlocked(i) || i < 0 || i > 5) return;
  level = i;
  if (i === 5) {
    if (data.final) {
      screen = "results";
      render();
    } else beginQuiz(5);
    return;
  }
  screen = "lesson";
  if (i === 4) {
    skill = 0;
    seeSkill(0);
  }
  render();
}
function seeSkill(i) {
  if (i < 0 || i >= 15) return;
  skill = i;
  if (!data.seen.includes(i)) {
    data.seen.push(i);
    save();
  }
}
function act(a) {
  let [cmd, arg] = a.split(":"),
    i = Number(arg);
  switch (cmd) {
    case "start":
    case "lobby":
      screen = cmd;
      render();
      break;
    case "level":
      goLevel(i);
      break;
    case "skill":
      if (i >= 0 && i < 15) {
        seeSkill(i);
        render(false);
      }
      break;
    case "check":
      beginQuiz(level);
      break;
    case "answer":
      if (quiz.answers[quiz.index] === undefined) {
        quiz.answers.push(i);
        render(false);
      }
      break;
    case "next":
      if (quiz.answers.length !== quiz.index + 1) return;
      if (quiz.index + 1 === quiz.items.length) finish();
      else {
        quiz.index++;
        render();
      }
      break;
    case "complete":
      if (!data.done.includes(level)) data.done.push(level);
      save();
      screen = "lobby";
      render();
      break;
    case "retry":
      beginQuiz(level);
      break;
    case "review":
      if (level === 5) {
        screen = "lobby";
        render();
      } else goLevel(level);
      break;
    case "reset":
      if (confirm("Clear all progress, scores and badges in this browser?")) {
        data = fresh();
        save();
        render();
      }
      break;
    case "match": {
      const n = OFFICIALS.filter(
        (_, j) => $("match" + j).value === String(j)
      ).length;
      $("match-feedback").innerHTML = `<p class="feedback ${
        n === 5 ? "good" : "bad"
      }">${n}/5 correct. ${
        n === 5
          ? "Great work! Continue to the knowledge check."
          : "Review the officials and try again."
      }</p>`;
      break;
    }
  }
}
app.addEventListener("click", (e) => {
  let b = e.target.closest("button[data-action]");
  if (b && !b.disabled) act(b.dataset.action);
});
$("home").addEventListener("click", () => act("lobby"));
$("sources").addEventListener("click", () => {
  screen = "sources";
  render();
});
$("full").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) {
    alert("Fullscreen is not supported by this browser.");
  }
});
render();
