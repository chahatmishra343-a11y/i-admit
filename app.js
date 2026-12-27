/* ============================================
   HAPPY NEW YEAR CATERPILLAR — 2027 CONFESSION
   Midnight Velvet Theme + Click-Only Runaway Button
   ============================================ */

const WEB3FORMS_ACCESS_KEY = "04d3486c-d41a-4729-8ee5-e9974b80752c";

async function notifyCipher(choiceLabel) {
  if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY.includes("YOUR_")) return;
  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Caterpillar 2027 Confession Answer: ${choiceLabel}`,
        message: `Usne first question pe "${choiceLabel}" click kiya! (${new Date().toLocaleString()})`,
      }),
    });
  } catch {
    // Silent for visitor
  }
}

// ---------- Stage Helper ----------
const stages = {
  intro: document.getElementById("intro-stage"),
  confess: document.getElementById("confess-stage"),
  no: document.getElementById("no-stage"),
  yes: document.getElementById("yes-stage"),
  q1: document.getElementById("quiz1-stage"),
  q2: document.getElementById("quiz2-stage"),
};

function showStage(key) {
  Object.values(stages).forEach((s) => s.classList.add("hidden"));
  stages[key].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Stage 1: User-Paced New Year 2027 Intro ----------
const INTRO_SLIDES = [
  {
    line: "Happy happy New Year, caterpillar... ✨",
    sub: "Ek naya saal, naye sapne, aur thoda aur chaos saath mein.",
  },
  {
    line: "It's finally 2027 🥂",
    sub: "So let's say — 67 cause it's 2027, darling hehe.",
  },
  {
    line: "Wishes toh ho gayi...",
    sub: "Ab ek chhoti si sachchi baat sunne ka time hai.",
  },
];

const introText = document.getElementById("intro-text");
const introSub = document.getElementById("intro-sub");
const introDots = document.getElementById("intro-dots");
const introNextBtn = document.getElementById("intro-next-btn");
const toConfessionBtn = document.getElementById("to-confession-btn");
let introIdx = 0;

function renderIntroDots() {
  introDots.innerHTML = INTRO_SLIDES.map(
    (_, i) => `<span class="intro-dot ${i === introIdx ? "active" : ""}"></span>`
  ).join("");
}

function renderIntroSlide() {
  introText.classList.add("cine-fade");
  introSub.classList.add("cine-fade");
  setTimeout(() => {
    introText.textContent = INTRO_SLIDES[introIdx].line;
    introSub.textContent = INTRO_SLIDES[introIdx].sub;
    introText.classList.remove("cine-fade");
    introSub.classList.remove("cine-fade");
    renderIntroDots();

    if (introIdx === INTRO_SLIDES.length - 1) {
      introNextBtn.classList.add("hidden");
      toConfessionBtn.classList.remove("hidden");
    }
  }, 220);
}

renderIntroSlide();
setTimeout(() => launchFireworks(4), 450);

introNextBtn.addEventListener("click", () => {
  if (introIdx < INTRO_SLIDES.length - 1) {
    introIdx++;
    renderIntroSlide();
    if (introIdx === 1) launchFireworks(5);
  }
});

// ---------- Stage 2: Animated Confession ----------
const CONFESS_LINES = [
  "Mereko lagta hai tu na best hai...",
  "Main pure hosh me keh rahi — I kindaa like you yaar, u r too cool.",
  "I wanna ask you... will you be my bf, or babaee...",
  "Will you love me? Will you date me? Will you be my official partner?",
  "<strong>Ohh my belovedd... say say say, Yes or No?</strong>",
];

toConfessionBtn.addEventListener("click", () => {
  showStage("confess");
  const container = document.getElementById("confess-lines");
  container.innerHTML = "";
  CONFESS_LINES.forEach((line, idx) => {
    setTimeout(() => {
      const p = document.createElement("p");
      p.className = "confess-line";
      p.innerHTML = line;
      container.appendChild(p);
      if (idx === CONFESS_LINES.length - 1) {
        setTimeout(() => {
          document.getElementById("confess-actions").classList.remove("hidden");
        }, 450);
      }
    }, idx * 950);
  });
});

document.getElementById("main-yes-btn").addEventListener("click", () => {
  notifyCipher("YES 💖");
  showStage("yes");
  launchFireworks(8);
});

document.getElementById("main-no-btn").addEventListener("click", () => {
  notifyCipher("NO");
  showStage("no");
});

// ---------- Stage 3: Quiz Q1 ----------
document.getElementById("start-quiz-btn").addEventListener("click", () => {
  showStage("q1");
});

const q1Feedback = document.getElementById("q1-feedback");
const q1Buttons = document.getElementById("q1-buttons");
const toQ2Btn = document.getElementById("to-q2-btn");

document.getElementById("q1-no-btn").addEventListener("click", () => {
  q1Feedback.textContent = "Waah Shampy waah! Phirse choose kar! 😤😂";
  q1Feedback.classList.remove("hidden");
});

document.getElementById("q1-yes-btn").addEventListener("click", () => {
  q1Feedback.textContent = "Ohh terii yess! Tu pakka na, sure hai? Obviously hoga — mere sath jo hai! 😌💖";
  q1Feedback.classList.remove("hidden");
  q1Buttons.classList.add("hidden");
  toQ2Btn.classList.remove("hidden");
});

// ---------- Stage 4: Quiz Q2 (Moves ONLY ON CLICK, 3 safe jumps!) ----------
toQ2Btn.addEventListener("click", () => {
  showStage("q2");
});

const q2YesBtn = document.getElementById("q2-yes-btn");
const q2Hint = document.getElementById("q2-hint");
const q2DoneBox = document.getElementById("q2-done-box");
let dodgeCount = 0;

function moveButtonInsideViewport() {
  const pad = 24;
  const rect = q2YesBtn.getBoundingClientRect();
  const maxX = Math.max(pad, window.innerWidth - rect.width - pad);
  const maxY = Math.max(pad, window.innerHeight - rect.height - pad);
  const x = Math.floor(Math.random() * (maxX - pad)) + pad;
  const y = Math.floor(Math.random() * (maxY - pad)) + pad;

  q2YesBtn.classList.add("running");
  q2YesBtn.style.left = `${x}px`;
  q2YesBtn.style.top = `${y}px`;
}

q2YesBtn.addEventListener("click", (e) => {
  if (dodgeCount < 3) {
    e.preventDefault();
    dodgeCount++;
    moveButtonInsideViewport();
    const hints = [
      "Arre arree, itni jaldi? Phir se click kar! 👀",
      "Pakad ke dikha! 😂",
      "Ek aakhiri try... almost there!",
    ];
    q2Hint.textContent = hints[dodgeCount - 1] || "";
    return;
  }

  q2YesBtn.classList.add("hidden");
  q2Hint.classList.add("hidden");
  q2DoneBox.classList.remove("hidden");
  launchFireworks(8);
});

document.getElementById("final-boom-btn").addEventListener("click", () => launchFireworks(9));

// ---------- Twinkling Starfield & Floating Gold Dust ----------
(function initStarfield() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, stars = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: Math.min(95, Math.floor((w * h) / 14000)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.4,
      a: Math.random(),
      da: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1),
      vy: -(Math.random() * 0.14 + 0.04),
      gold: Math.random() < 0.38,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    stars.forEach((s) => {
      s.a += s.da;
      if (s.a <= 0.12 || s.a >= 1) s.da *= -1;
      s.y += s.vy;
      if (s.y < -4) {
        s.y = h + 4;
        s.x = Math.random() * w;
      }
      ctx.globalAlpha = Math.max(0.08, Math.min(1, s.a));
      ctx.fillStyle = s.gold ? "#f0c97e" : "#fdf6ec";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  tick();
})();

// ---------- Fireworks ----------
function launchFireworks(bursts = 7) {
  const canvas = document.getElementById("fx-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f0c97e", "#fda4af", "#e11d48", "#fef3c7", "#c084fc", "#fb7185"];
  let particles = [];

  function spawn() {
    const cx = Math.random() * canvas.width * 0.7 + canvas.width * 0.15;
    const cy = Math.random() * canvas.height * 0.48 + canvas.height * 0.12;
    for (let i = 0; i < 38; i++) {
      const a = (Math.PI * 2 * i) / 38;
      const sp = Math.random() * 5.2 + 2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: Math.random() * 3.4 + 1.5,
        c: colors[Math.floor(Math.random() * colors.length)],
        al: 1,
      });
    }
  }

  for (let b = 0; b < bursts; b++) setTimeout(spawn, b * 240);

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.al > 0.02);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.065;
      p.al -= 0.013;
      ctx.globalAlpha = Math.max(0, p.al);
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    if (particles.length) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}
