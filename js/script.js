
const START_DATE = new Date(2025, 11, 30, 0, 0, 0);

const LOVE_MESSAGE = `Happy birthday, my love.

Today the whole world gets to celebrate you, and I feel like the luckiest person in it — because December 30 is also the day our story began. Since your birthday last year, you've made my days brighter in ways I can't always explain. Thank you for every laugh, every little moment, every memory, and for choosing to share this journey with me.

This year we get to celebrate two things at once: your birthday, and our first year together. I hope it's only the beginning of many more birthdays and many more years by your side. I may not always have the perfect words or the perfect surprises, but I promise that my love for you is real.

Happy birthday, my love, and happy first anniversary to us. You deserve all the happiness in the world. I love you.`;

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
  let index = 0;

  function next() {
    if (index >= LOVE_MESSAGE.length) {
      cursor.style.display = "none";
      signature.classList.add("show");
      return;
    }

    const char = LOVE_MESSAGE[index++];
    target.textContent += char;
    setTimeout(next, char === "\n" ? 260 : 28);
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
  if (!garden) return;

  const bloom = () => garden.classList.remove("is-paused");

  if (!("IntersectionObserver" in window)) {
    bloom();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        bloom();
        observer.disconnect();
      }
    });
  }, { threshold: 0.2 });

  observer.observe(garden);
}

watchFlowerGarden();

$("begin-button").addEventListener("click", () => {
  const button = $("begin-button");
  const dashboard = $("message-screen");
  const music = $("background-music");

  // Reveal the dashboard immediately.
  dashboard.classList.remove("hidden");
  button.disabled = true;

  // Start music from the user's click.
  if (music) {
    music.play().catch(() => {
      console.log("Music unavailable. Check assets/our-song.mp3");
    });
  }

  typeMessage();
  revealElements();

  setTimeout(() => {
    dashboard.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 100);
});
