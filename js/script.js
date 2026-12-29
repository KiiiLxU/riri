
const START_DATE = new Date(2025, 11, 30, 0, 0, 0);

const LOVE_MESSAGE = ` Hello baby happy birthdayyyy!!!  HAHAHA actually diko talaga alam ano isusulat ko dito pero yah I wanna say na Happy Birthday and today is the day din na mag iisang taon na tayong nag babardagulan HAHAHA, I wanna say thankyou for everything thankyou dahil andito ka,  thankyou dahil nag stay ka at lumaban ka. Sana hindi ka mawalan ng spark kasi you're the reason din why im doing my best and yah im really grateful sayo I'm so happy na nakilala kita. Im always here lang for you beh no matter what happen you can always count on me  i know na sometimes di pabor ang panahon satin and sa mga gusto nating mangyari pero kahit na ganun andito parin ako sasamahan kita sasamahan kita through ups and downs nag lilisten aki sa lahat ng reklamk mo and problema so ishare moyan sakin okay? Kahit sakin lang makikinig ako beh kakampi moko sa lahat hindi kita iiwan, iloveyouuu beh e enjoy mo ang day mo and im praying na sana maayos na lahat wag masyadong malungkot nakakawala ng ganda yan and if your sad im here lang palagi, Im so proud sayo beh iloveyouuu always 💗

alam mo bang nalungkot ako nung sinabi mo na ayaw mo sa music nato 😭😭😭 like fr HAHAH e kasi namannaka laan na tomg music nato dito tagal tagal kotong ginawa e😭😭 HAHAHAHA ILOVEYOUUUUU !!!💗💗💗
    `;

const $ = id => document.getElementById(id);

function yearsTogether(from, now) {
  let years = now.getFullYear() - from.getFullYear();
  const anniversaryThisYear = new Date(now.getFullYear(), from.getMonth(), from.getDate());
  if (now < anniversaryThisYear) years -= 1;
  return Math.max(0, years);
}

function updateCounter() {
  const now = new Date();
  const diff = Math.max(0, now.getTime() - START_DATE.getTime());
  const seconds = Math.floor(diff / 1000);

  $("days").textContent = Math.floor(seconds / 86400).toLocaleString();
  $("hours").textContent = String(Math.floor(seconds % 86400 / 3600)).padStart(2, "0");
  $("minutes").textContent = String(Math.floor(seconds % 3600 / 60)).padStart(2, "0");
  $("seconds").textContent = String(seconds % 60).padStart(2, "0");

  // Her birthday and our anniversary share the same date (December 30, 2025).
  const years = yearsTogether(START_DATE, now);
  $("years-together").textContent = years === 0 ? "Our first year" : `${years} year${years === 1 ? "" : "s"}`;
}

updateCounter();
setInterval(updateCounter, 1000);

let started = false;

function typeMessage() {
  if (started) return;
  started = true;

  const target = $("typed-message");
  const cursor = $("typing-cursor");
  const signature = $("signature");

  // Show the whole letter immediately for visitors who prefer less motion.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = LOVE_MESSAGE;
    cursor.style.display = "none";
    signature.classList.add("show");
    return;
  }

  let index = 0;

  function next() {
    if (index >= LOVE_MESSAGE.length) {
      cursor.style.display = "none";
      signature.classList.add("show");
      return;
    }

    const char = LOVE_MESSAGE[index++];
    target.textContent += char;
    setTimeout(next, char === "\n" ? 180 : 15);
  }

  next();
}

function revealElements() {
  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("visible");
  });
}

// Let the red flowers start blooming only when she scrolls to them.
function watchFlowerGarden() {
  const garden = document.querySelector(".kado-flowers");
  const dashboard = $("message-screen");
  if (!garden || !dashboard) return;

  // Pause via JS (not in the HTML) so the flowers still bloom if the script
  // fails to load or the browser serves an older cached script.
  garden.classList.add("is-paused");

  let bloomed = false;

  function bloom() {
    if (bloomed) return;
    bloomed = true;
    garden.classList.remove("is-paused");
    window.removeEventListener("scroll", checkGarden);
    window.removeEventListener("resize", checkGarden);
  }

  function checkGarden() {
    // Ignore the hidden dashboard, where getBoundingClientRect() returns zeros.
    if (dashboard.classList.contains("hidden")) return;

    const rect = garden.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewport * 0.85 && rect.bottom > 0) {
      bloom();
    }
  }

  // A scroll/resize check works in every browser, even inside hidden or
  // iframe-based previews where IntersectionObserver can miss the change.
  window.addEventListener("scroll", checkGarden, { passive: true });
  window.addEventListener("resize", checkGarden);
  window.requestAnimationFrame(checkGarden);
}

watchFlowerGarden();

// Tapping a tulip shows a small love note under the bouquet.
function setupInteractiveTulips() {
  const note = $("tulip-note");
  const tulips = document.querySelectorAll(".kado-flowers .tulip[data-message]");
  if (!note || !tulips.length) return;

  let noteTimer = null;
  let pickTimer = null;

  function pickTulip(tulip) {
    note.textContent = tulip.dataset.message;
    note.classList.add("show");
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => note.classList.remove("show"), 3600);

    tulip.classList.remove("is-picked");
    // Force a reflow so the little bounce restarts on repeated taps.
    void tulip.getBoundingClientRect();
    tulip.classList.add("is-picked");
    clearTimeout(pickTimer);
    pickTimer = setTimeout(() => tulip.classList.remove("is-picked"), 700);
  }

  tulips.forEach(tulip => {
    tulip.addEventListener("click", () => pickTulip(tulip));
    tulip.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        pickTulip(tulip);
      }
    });
  });
}

setupInteractiveTulips();

// Fallen petals when she opens the birthday surprise.
function launchPetalConfetti() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.className = "petal-confetti";
  layer.setAttribute("aria-hidden", "true");

  const colors = ["#ff7a95", "#ffb3c9", "#ff526b", "#ffe0e8", "#f6dca6"];
  const count = window.innerWidth < 600 ? 26 : 42;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    petal.className = "petal-confetti__piece";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.background = colors[i % colors.length];
    petal.style.width = 8 + Math.random() * 8 + "px";
    petal.style.height = 12 + Math.random() * 10 + "px";
    petal.style.setProperty("--drift", Math.random() * 160 - 80 + "px");
    petal.style.setProperty("--spin", Math.random() * 720 - 360 + "deg");
    petal.style.animationDelay = Math.random() * 1.2 + "s";
    petal.style.animationDuration = 3.8 + Math.random() * 2.4 + "s";
    layer.appendChild(petal);
  }

  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 8500);
}

// Small floating music control: lets her start, pause, or replay the song
// even if the browser blocked the first autoplay attempt.
function setupMusicToggle() {
  const music = $("background-music");
  const toggle = $("music-toggle");
  if (!music || !toggle) return;

  function updateButton() {
    const playing = !music.paused && !music.ended;
    toggle.classList.toggle("is-playing", playing);
    toggle.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    toggle.setAttribute("aria-pressed", String(playing));
  }

  music.addEventListener("play", updateButton);
  music.addEventListener("pause", updateButton);
  music.addEventListener("ended", updateButton);

  toggle.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(() => {
        console.log("Music unavailable. Check assets/our-song.mp3");
      });
    } else {
      music.pause();
    }
  });

  updateButton();
}

setupMusicToggle();

$("begin-button").addEventListener("click", () => {
  const button = $("begin-button");
  const dashboard = $("message-screen");
  const music = $("background-music");
  const musicToggle = $("music-toggle");

  // Reveal the dashboard immediately.
  dashboard.classList.remove("hidden");
  button.disabled = true;
  if (musicToggle) musicToggle.hidden = false;

  // Start music from the user's click.
  if (music) {
    music.play().catch(() => {
      console.log("Music unavailable. Check assets/our-song.mp3");
    });
  }

  typeMessage();
  revealElements();
  launchPetalConfetti();
  window.dispatchEvent(new Event("scroll"));

  setTimeout(() => {
    dashboard.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 100);
});
