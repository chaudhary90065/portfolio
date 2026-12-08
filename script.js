// Greeting -> Name -> Computer Science Engineer entrance sequence
const introOverlay = document.getElementById("introOverlay");
const introGreet = document.getElementById("introGreet");
const introName = document.getElementById("introName");
const introRole = document.getElementById("introRole");
const skipIntroBtn = document.getElementById("skipIntroBtn");
const replayIntroBtn = document.getElementById("replayIntroBtn");

let introTimers = [];

function clearIntroTimers() {
  introTimers.forEach((id) => clearTimeout(id));
  introTimers = [];
}

function hideIntroOverlay() {
  clearIntroTimers();
  if (introOverlay) {
    introOverlay.classList.add("is-hidden");
  }
}

function runIntroSequence() {
  clearIntroTimers();

  if (!introOverlay || !introGreet || !introName || !introRole) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hideIntroOverlay();
    return;
  }

  introGreet.classList.remove("is-visible");
  introName.classList.remove("is-visible");
  introRole.classList.remove("is-visible");
  introOverlay.classList.remove("is-hidden");

  introTimers.push(
    setTimeout(() => {
      introGreet.classList.add("is-visible");
    }, 120)
  );

  introTimers.push(
    setTimeout(() => {
      introName.classList.add("is-visible");
    }, 520)
  );

  introTimers.push(
    setTimeout(() => {
      introRole.classList.add("is-visible");
    }, 980)
  );

  introTimers.push(
    setTimeout(() => {
      hideIntroOverlay();
    }, 2000)
  );
}

if (skipIntroBtn) {
  skipIntroBtn.addEventListener("click", hideIntroOverlay);
}

if (replayIntroBtn) {
  replayIntroBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    runIntroSequence();
  });
}

runIntroSequence();

// Category filter for case studies
const filterButtons = document.querySelectorAll(".filter-pill");
const caseStudies = document.querySelectorAll(".case-study");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    caseStudies.forEach((study) => {
      const matches = selected === "all" || study.dataset.category === selected;
      study.classList.toggle("hidden", !matches);
    });
  });
});

// Subtle top reading progress line
const progressFill = document.getElementById("progressFill");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressFill) {
    progressFill.style.width = `${pct}%`;
  }
});

// Mobile navigation toggle
const mobileToggle = document.getElementById("mobileToggle");
const mainNav = document.querySelector(".main-nav");

if (mobileToggle && mainNav) {
  mobileToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("click", () => mainNav.classList.remove("open"));
  });
}