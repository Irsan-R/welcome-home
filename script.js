const CONFIG = {
  girlfriendName: "Maurren",
  nickname: "Uen",
  fromCity: "Bandung",
  toPlace: "Pulang",
  phoneNumber: "6287884242020",
  whatsappText: "Aku sudah pulang. Makasih ya sudah nunggu aku.",
  targetDate: ""
};

function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((element) => {
    const key = element.dataset.config;
    if (Object.prototype.hasOwnProperty.call(CONFIG, key)) {
      element.textContent = CONFIG[key];
    }
  });

  const encodedText = encodeURIComponent(CONFIG.whatsappText);
  const baseUrl = CONFIG.phoneNumber
    ? `https://wa.me/${CONFIG.phoneNumber}`
    : "https://wa.me/";
  document.getElementById("whatsapp-link").href = `${baseUrl}?text=${encodedText}`;
}

function createSky() {
  const sky = document.getElementById("sky");
  if (!sky) return;

  for (let index = 0; index < 110; index += 1) {
    const star = document.createElement("span");
    const type = index % 13 === 0 ? "star-bright" : index % 5 === 0 ? "star-drift" : "star-twinkle";
    star.className = type;
    star.style.setProperty("--size", `${Math.random() * (type === "star-bright" ? 3.8 : 2.4) + 1}px`);
    star.style.setProperty("--x", `${Math.random() * 100}%`);
    star.style.setProperty("--y", `${Math.random() * 100}%`);
    star.style.setProperty("--duration", `${Math.random() * 5 + 3.5}s`);
    star.style.setProperty("--travel", `${Math.random() * 36 + 18}px`);
    star.style.animationDelay = `${Math.random() * 5}s`;
    sky.appendChild(star);
  }

  for (let index = 0; index < 4; index += 1) {
    const meteor = document.createElement("i");
    const length = Math.random() * 2 + 4.5;
    const head = document.createElement("span");
    const tail = document.createElement("span");

    meteor.className = "shooting-star";
    head.className = "comet-head";
    tail.className = "comet-tail";
    meteor.style.setProperty("--x", `${Math.random() * 70 + 18}%`);
    meteor.style.setProperty("--y", `${Math.random() * 42 + 8}%`);
    meteor.style.setProperty("--duration", `${Math.random() * 5 + 11}s`);
    meteor.style.setProperty("--length", `${length}rem`);
    meteor.style.setProperty("--tail-length", `${length * 1.15}rem`);
    meteor.style.animationDelay = `${index * 4.8 + Math.random() * 2}s`;
    tail.style.animationDelay = meteor.style.animationDelay;
    head.style.animationDelay = meteor.style.animationDelay;

    meteor.appendChild(tail);
    meteor.appendChild(head);
    sky.appendChild(meteor);
  }
}

function setupReveal() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupLetterToggle() {
  const button = document.getElementById("letter-toggle");
  const panel = document.getElementById("letter-panel");
  if (!button || !panel) return;

  button.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    button.textContent = isOpen ? "Tutup surat kecil" : "Buka surat kecil";
    button.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupCountdown() {
  if (!CONFIG.targetDate) return;

  const target = new Date(CONFIG.targetDate).getTime();
  const countdown = document.getElementById("countdown");
  const message = document.getElementById("countdown-message");
  if (!Number.isFinite(target) || !countdown) return;

  const units = {
    days: countdown.querySelector('[data-time="days"]'),
    hours: countdown.querySelector('[data-time="hours"]'),
    minutes: countdown.querySelector('[data-time="minutes"]'),
    seconds: countdown.querySelector('[data-time="seconds"]')
  };

  countdown.hidden = false;

  const update = () => {
    const distance = target - Date.now();

    if (distance <= 0) {
      Object.values(units).forEach((element) => {
        element.textContent = "0";
      });
      message.textContent = "Semoga kamu sudah sampai dengan aman.";
      return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    units.days.textContent = days;
    units.hours.textContent = hours;
    units.minutes.textContent = minutes;
    units.seconds.textContent = seconds;
    message.textContent = "";
  };

  update();
  setInterval(update, 1000);
}

applyConfig();
createSky();
setupReveal();
setupLetterToggle();
setupCountdown();
