/* ============================================
   HAPPY NEW YEAR CATERPILLAR — 2027 CONFESSION
   Silent Web3Forms Alert for YES / NO
   ============================================ */

// 👇 Replace with your free key from web3forms.com so you get an instant email!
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
    // Keep it completely silent for the visitor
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

// ---------- Stage 1: Video-Style Calm Intro ----------
const INTRO_LINES = [
  "Happy happy New Year, caterpillar... ✨",
  "It's 2027...",
  "So let's say — 67 cause it's 2027, darling hehe 🥂",
  "Wishes toh ho gayi...",
];

const introText = document.getElementById("intro-text");
const introControls = document.getElementById("intro-controls");
let introIdx = 0;

function playIntro() {
  introText.textContent = INTRO_LINES[introIdx];
  introText.classList.remove("fade-out");

  if (introIdx < INTRO_LINES.length - 1) {
    setTimeout(() => {
      introText.classList.add("fade-out");
      setTimeout(() => {
        introIdx++;
        playIntro();
      }, 650);
    }, 2200);
  } else {
    setTimeout(() => introControls.classList.remove("hidden"), 700);
  }
}
playIntro();

// ---------- Stage 2: Animated Confession ----------
const CONFESS_LINES = [
  "Mereko lagta hai tu na best hai...",
  "Main pure hosh me keh rahi — I kindaa like you yaar, u r too cool.",
  "I wanna ask you... will you be my bf, or babaee...",
  "Will you love me? Will you date me? Will you be my official partner?",
  "<strong>Ohh my belovedd... say say say, Yes or No?</strong>",
];

document.getElementById("to-confession-btn").addEventListener("click", () => {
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
    }, idx * 1150);
  });
});

// Main YES / NO (sends silent email to Cipher!)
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
  q1Feedback.textContent =
    "Ohh terii yess! Tu pakka na, sure hai? Obviously hoga — mere sath jo hai! 😌💖";
  q1Feedback.classList.remove("hidden");
  q1Buttons.classList.add("hidden");
  toQ2Btn.classList.remove("hidden");
});

// ---------- Stage 4: Quiz Q2 (Runaway YES Button — 3 safe jumps, then clickable!) ----------
toQ2Btn.addEventListener("click", () => {
  showStage("q2");
});

const q2YesBtn = document.getElementById("q2-yes-btn");
const q2Hint = document.getElementById("q2-hint");
const q2DoneBox = document.getElementById("q2-done-box");
let dodgeCount = 0;

function moveButtonInsideViewport() {
  const pad = 20;
  const rect = q2YesBtn.getBoundingClientRect();
  const maxX = Math.max(pad, window.innerWidth - rect.width - pad);
  const maxY = Math.max(pad, window.innerHeight - rect.height - pad);
  const x = Math.floor(Math.random() * (maxX - pad)) + pad;
  const y = Math.floor(Math.random() * (maxY - pad)) + pad;
  q2YesBtn.classList.add("running");
  q2YesBtn.style.left = `${x}px`;
  q2YesBtn.style.top = `${y}px`;
}

function handleQ2Attempt(e) {
  if (dodgeCount < 3) {
    e.preventDefault();
    dodgeCount++;
    moveButtonInsideViewport();
    const hints = [
      "Arre arree, itni jaldi? 👀",
      "Pakad ke dikha! 😂",
      "Ek aur try... almost there!",
    ];
    q2Hint.textContent = hints[dodgeCount - 1] || "";
    return false;
  }
}

q2YesBtn.addEventListener("pointerenter", (e) => {
  if (dodgeCount < 3) handleQ2Attempt(e);
});

q2YesBtn.addEventListener("click", (e) => {
  if (dodgeCount < 3) {
    handleQ2Attempt(e);
    return;
  }
  q2YesBtn.classList.add("hidden");
  q2Hint.classList.add("hidden");
  q2DoneBox.classList.remove("hidden");
  launchFireworks(8);
});

document.getElementById("final-boom-btn").addEventListener("click", () => launchFireworks(9));

// ---------- Fireworks ----------
function launchFireworks(bursts = 7) {
  const canvas = document.getElementById("fx-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#e11d48", "#fb7185", "#f59e0b", "#fbbf24", "#c084fc", "#f43f5e"];
  let particles = [];

  function spawn() {
    const cx = Math.random() * canvas.width * 0.7 + canvas.width * 0.15;
    const cy = Math.random() * canvas.height * 0.5 + canvas.height * 0.15;
    for (let i = 0; i < 36; i++) {
      const a = (Math.PI * 2 * i) / 36;
      const sp = Math.random() * 5 + 2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: Math.random() * 4 + 2,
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
      p.vy += 0.07;
      p.al -= 0.014;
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
