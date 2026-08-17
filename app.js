const body = document.body;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keep the subtle light source responsive without making the experience depend on it.
const cursorGlow = document.querySelector(".cursor-glow");
let pointerFrame;
window.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;
  body.classList.add("has-pointer");
  cancelAnimationFrame(pointerFrame);
  pointerFrame = requestAnimationFrame(() => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
});

document.querySelectorAll("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.scrollTo)?.scrollIntoView({ behavior: "smooth" });
  });
});

const heroCard = document.getElementById("heroCard");
if (!reducedMotion && heroCard) {
  heroCard.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const box = heroCard.getBoundingClientRect();
    const rotateY = ((event.clientX - box.left) / box.width - 0.5) * 4;
    const rotateX = ((event.clientY - box.top) / box.height - 0.5) * -4;
    heroCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  heroCard.addEventListener("pointerleave", () => {
    heroCard.style.transform = "";
  });
}

document.querySelectorAll(".magnetic-card").forEach((card) => {
  if (reducedMotion) return;
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const box = card.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 8;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 8;
    card.style.transform = `translate(${x}px, ${y - 7}px) rotate(-.4deg)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const hiringButton = document.getElementById("hiringButton");
const rolePicker = document.getElementById("rolePicker");
hiringButton?.addEventListener("click", () => {
  const open = rolePicker.classList.toggle("is-open");
  hiringButton.setAttribute("aria-expanded", String(open));
  rolePicker.setAttribute("aria-hidden", String(!open));
  if (open) {
    setTimeout(() => rolePicker.querySelector("button")?.focus(), 150);
  }
});

const launchExperience = document.getElementById("launchExperience");
const launchLabel = document.getElementById("launchLabel");
const closeLaunch = document.querySelector(".launch-close");
let launchTimer;

function setJourney(journey) {
  document.querySelectorAll("[data-journey-panel]").forEach((panel) => {
    const isSelected = panel.dataset.journeyPanel === journey;
    panel.hidden = !isSelected;
  });
  document.querySelectorAll(".path-chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.journey === journey);
  });
  document.documentElement.dataset.activeJourney = journey;
}

function finishLaunch(scrollToWork = true) {
  clearTimeout(launchTimer);
  launchExperience.classList.remove("is-active", "is-flying");
  launchExperience.setAttribute("aria-hidden", "true");
  if (scrollToWork) {
    document.getElementById("work")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }
}

function beginLaunch(journey) {
  setJourney(journey);
  launchLabel.textContent = journey === "product" ? "build." : "analyse.";
  launchExperience.setAttribute("aria-hidden", "false");
  launchExperience.classList.add("is-active");

  requestAnimationFrame(() => launchExperience.classList.add("is-flying"));
  launchTimer = setTimeout(() => finishLaunch(true), reducedMotion ? 80 : 3300);
}

document.querySelectorAll(".role-option").forEach((option) => {
  option.addEventListener("click", () => beginLaunch(option.dataset.journey));
});

document.querySelectorAll(".path-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    setJourney(chip.dataset.journey);
    document.querySelector(".journey:not([hidden])")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

closeLaunch?.addEventListener("click", () => finishLaunch(false));
launchExperience?.addEventListener("click", (event) => {
  if (event.target === launchExperience) finishLaunch(false);
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && launchExperience?.classList.contains("is-active")) finishLaunch(false);
});

const tooltip = document.getElementById("tooltip");
document.querySelectorAll("[data-tip]").forEach((node) => {
  const showTip = (event) => {
    tooltip.textContent = node.dataset.tip;
    tooltip.style.left = `${event.clientX}px`;
    tooltip.style.top = `${event.clientY}px`;
    tooltip.classList.add("is-visible");
  };
  const moveTip = (event) => {
    tooltip.style.left = `${event.clientX}px`;
    tooltip.style.top = `${event.clientY}px`;
  };
  node.addEventListener("pointerenter", showTip);
  node.addEventListener("pointermove", moveTip);
  node.addEventListener("pointerleave", () => tooltip.classList.remove("is-visible"));
  node.addEventListener("focus", () => {
    const box = node.getBoundingClientRect();
    tooltip.textContent = node.dataset.tip;
    tooltip.style.left = `${box.right}px`;
    tooltip.style.top = `${box.top}px`;
    tooltip.classList.add("is-visible");
  });
  node.addEventListener("blur", () => tooltip.classList.remove("is-visible"));
});

const revealItems = document.querySelectorAll(".reveal");
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

setJourney("product");
