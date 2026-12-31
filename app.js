import { Brain, YAWS } from "./brain.js";
import { Deck } from "./deck.js";
import { Field, GAP } from "./field.js";

const root = document.documentElement;
const hero = document.querySelector(".hero");
const pin = document.querySelector(".pin");
const stage = document.getElementById("stage");
const buttons = [...document.querySelectorAll(".directions button")];
const names = [...document.querySelectorAll(".names")].map((list) => [...list.querySelectorAll("a")]);
const regions = [...document.querySelectorAll(".rail .region")];
const sections = [...document.querySelectorAll("[data-section]")];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
const wide = window.matchMedia("(min-width: 901px)");

/* Three directions on one axis: left, front, right. */
const LAST = buttons.length - 1;
const LIMIT = 1.4;

/*
 * The first screen is pinned while the page scrolls. All lengths are in window heights.
 * Each direction holds for TURN, and then the brain comes apart into the dots of the page between PART[0] and PART[1].
 * PINNED must match the height of .hero::after.
 */
const PINNED = 1.6;
const TURN = 0.45;
const PART = [1.3, 1.95];
const LEAN = 0.2; // how far the brain leans toward the next direction before it turns
const GATHER = 1900; // milliseconds in which the brain comes together at the start

let brain = null;
let direction = 0;
let frame = 0;
let rest = 0;
let last = 0;
let born = 0;
let gone = 0;
let visible = true;
let spots = "";
let drag = null;
let dragged = false;

const between = (low, high, value) => Math.min(high, Math.max(low, value));
/** True while the first screen follows the scroll. It does not for readers who prefer less motion. */
const live = () => "scroll" in root.dataset;

/** What the scroll position asks of the brain. */
function scene() {
  if (!live()) return { index: direction, yaw: YAWS[direction], gone: 0 };
  const { lead, unit } = scale();
  const y = (window.scrollY - lead) / unit;
  const spot = between(0, LAST + 1, y / TURN);
  const index = Math.min(LAST, Math.floor(spot));
  let lean = (spot - index - 0.5) * 2 * LEAN;
  if (index === 0) lean = Math.max(0, lean);
  if (index === LAST) lean = Math.min(0, lean);
  return { index, yaw: YAWS[index] + lean, gone: between(0, 1, (y - PART[0]) / (PART[1] - PART[0])) };
}

/** Pixels before the pin holds, and pixels per window height. */
function scale() {
  return { lead: Math.max(0, pin.offsetHeight - window.innerHeight), unit: (hero.offsetHeight - pin.offsetHeight) / PINNED };
}

/** Draws one frame, moves the links onto the names, and asks for the next frame while the stage is in view. */
function render(now) {
  frame = 0;
  const goal = scene();
  let moving = false;
  if (calm.matches) brain.yaw = goal.yaw;
  else {
    const pace = 1 - Math.exp((-7 * Math.min(50, now - last)) / 1000);
    if (!dragged) brain.yaw += (goal.yaw - brain.yaw) * pace;
    gone += (goal.gone - gone) * Math.min(1, pace * 1.6);
    if (!born) born = window.scrollY < window.innerHeight / 2 && live() ? now : -GATHER;
    const t = between(0, 1, (now - born) / GATHER);
    brain.apart = Math.max(gone, 1 - t * t * (3 - 2 * t));
    if (brain.apart > 0) {
      const box = stage.getBoundingClientRect();
      brain.rest(field.origin[0] - box.left, field.origin[1] - box.top, GAP);
    }
    moving = t < 1 || Math.abs(goal.yaw - brain.yaw) > 5e-4 || Math.abs(goal.gone - gone) > 5e-4;
  }
  last = now;
  moving = brain.draw(calm.matches ? 3 : now / 1000) || moving;
  const links = names.flat();
  const places = brain.project();
  places.forEach((place, i) => {
    const { style } = links[i];
    style.visibility = place.near > 0.5 ? "visible" : "hidden";
    style.transform = `translate(${place.left}px, ${place.top}px)`;
    style.width = `${Math.max(0, place.width)}px`;
    style.height = `${place.height}px`;
  });
  /* The dots behind the page clear the way when the names have moved. */
  const seen = JSON.stringify(places);
  if (seen !== spots) field.shift();
  spots = seen;
  if (moving) ask();
  else if (!calm.matches) rest = setTimeout(ask, 40);
}

function ask() {
  clearTimeout(rest);
  if (!frame && brain && visible && !document.hidden) frame = requestAnimationFrame(render);
}

function mark(next) {
  direction = next;
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === direction)));
}

/** Turns to a direction. While the first screen follows the scroll, that means scrolling to it. */
function face(next) {
  const index = between(0, LAST, next);
  if (live()) {
    const { lead, unit } = scale();
    window.scrollTo({ top: lead + (index ? (index + 0.5) * TURN * unit : 0), behavior: "smooth" });
  } else mark(index);
  ask();
  return index;
}

buttons.forEach((button, i) => button.addEventListener("click", () => face(i)));
document.querySelector(".directions").addEventListener("keydown", (event) => {
  const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!move) return;
  event.preventDefault();
  buttons[face(buttons.indexOf(document.activeElement) + move)].focus({ preventScroll: true });
});

stage.addEventListener("pointerdown", (event) => {
  if (event.button || !brain) return;
  dragged = false;
  drag = { id: event.pointerId, x: event.clientX, yaw: brain.yaw };
});
stage.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  const distance = event.clientX - drag.x;
  if (!dragged && Math.abs(distance) > 6) {
    dragged = true;
    stage.setPointerCapture(drag.id);
    stage.classList.add("dragging");
  }
  if (dragged) {
    brain.yaw = Math.min(LIMIT, Math.max(-LIMIT, drag.yaw + (distance / stage.clientWidth) * 2.6));
    ask();
  }
});
function release(event) {
  if (!drag || event.pointerId !== drag.id) return;
  const travelled = brain.yaw - drag.yaw;
  drag = null;
  stage.classList.remove("dragging");
  if (!dragged) return;
  const steps = Math.abs(travelled) > 0.15 ? Math.sign(travelled) * Math.max(1, Math.round(Math.abs(travelled) / YAWS[LAST])) : 0;
  /* The click that ends the drag comes right after this, and it still has to see the drag. */
  setTimeout(() => {
    dragged = false;
    if (steps) face(direction + steps);
    else ask();
  });
}
stage.addEventListener("pointerup", release);
stage.addEventListener("pointercancel", release);
stage.addEventListener("click", (event) => dragged && event.preventDefault(), true);
stage.addEventListener("dragstart", (event) => event.preventDefault());

/* The dots behind the page and the nodes of the brain give way to the cursor, or to a finger while it touches. */
const field = new Field(document.getElementById("field"), [hero, document.getElementById("thought")]);
window.addEventListener("resize", () => field.fit());
let scrolled = window.scrollY;
window.addEventListener(
  "scroll",
  () => {
    if (calm.matches) field.shift();
    else field.sway(window.scrollY - scrolled);
    scrolled = window.scrollY;
    const { index } = scene();
    if (index !== direction) mark(index);
    ask();
    askDeck();
  },
  { passive: true }
);
window.addEventListener("pointermove", (event) => calm.matches || field.point({ x: event.clientX, y: event.clientY }));
window.addEventListener("pointerdown", (event) => calm.matches || field.point({ x: event.clientX, y: event.clientY }));
window.addEventListener("pointerup", (event) => event.pointerType !== "mouse" && field.point(null));
window.addEventListener("pointercancel", () => field.point(null));
root.addEventListener("pointerleave", () => field.point(null));

function touch(event) {
  if (!brain || calm.matches) return;
  const box = stage.getBoundingClientRect();
  brain.point({ x: event.clientX - box.left, y: event.clientY - box.top });
  ask();
}
function letGo() {
  if (!brain) return;
  brain.point(null);
  ask();
}
hero.addEventListener("pointermove", touch);
hero.addEventListener("pointerdown", touch);
hero.addEventListener("pointerleave", letGo);
hero.addEventListener("pointercancel", letGo);
hero.addEventListener("pointerup", (event) => event.pointerType !== "mouse" && letGo());

/* Reading area. The index shows the chapter on screen and, while the deck runs, the item. */
function read(name, id) {
  for (const region of regions) {
    const open = region.dataset.region === name;
    region.toggleAttribute("data-open", open);
    region.querySelector(".parts").toggleAttribute("data-away", !open);
    for (const link of region.querySelectorAll("a")) {
      const current = open && (link.parentElement === region || link.hash === `#${id}`);
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }
}

let deck = null;
let deckFrame = 0;
let trip = null;

function deal(now) {
  deckFrame = 0;
  const moving = deck.step(now);
  field.shift();
  if (moving) askDeck();
}

function askDeck() {
  if (deck && !deckFrame) deckFrame = requestAnimationFrame(deal);
}

/** Goes to an item. From outside the deck the page first scrolls to it, and the item is already there on arrival. */
function travel(index) {
  const { scrollY } = window;
  const near = between(deck.start, deck.start + deck.length, scrollY);
  cancelAnimationFrame(trip);
  deck.forced = null;
  const land = () => {
    trip = null;
    deck.forced = null;
    window.scrollTo({ top: deck.spot(index), behavior: "instant" });
    askDeck();
  };
  if (Math.abs(near - scrollY) < 2) {
    land();
    return;
  }
  deck.forced = index;
  askDeck();
  const time = between(700, 1500, 500 + Math.abs(near - scrollY) * 0.4);
  const began = performance.now();
  const walk = (now) => {
    const t = between(0, 1, (now - began) / time);
    if (t === 1) {
      land();
      return;
    }
    window.scrollTo({ top: scrollY + (near - scrollY) * t * t * (3 - 2 * t), behavior: "instant" });
    trip = requestAnimationFrame(walk);
  };
  trip = requestAnimationFrame(walk);
}

/** The reader's own scrolling ends a trip. */
function stay() {
  if (trip === null) return;
  cancelAnimationFrame(trip);
  trip = null;
  deck.forced = null;
  askDeck();
}

if ("deck" in root.dataset) {
  let shown = 0;
  deck = new Deck(document.querySelector("main"), ({ element, title }, { name }, first) => {
    read(name, element.id);
    if (first) return;
    const box = deck.deck.getBoundingClientRect();
    /* The dots answer the change from the place where the new title lands. A quick run through items sends one ring. */
    if (box.top < window.innerHeight / 2 && box.bottom > 0 && performance.now() - shown > 350) field.wave(box.left + title.offsetWidth * 0.3, box.top + deck.height * 0.26);
    shown = performance.now();
  });
  for (const { element } of deck.items) element.tabIndex = -1;

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const waiting = event.target.closest("[data-wait] h3");
    const link = event.target.closest('a[href^="#"]');
    const index = waiting ? deck.items.findIndex(({ title }) => title === waiting) : link ? deck.find(link.hash.slice(1)) : -1;
    if (index < 0) return;
    event.preventDefault();
    const { element } = deck.items[index];
    history.pushState(null, "", `#${element.id}`);
    travel(index);
    element.focus({ preventScroll: true });
  });
  /* A key press can move the focus into an item that is not on screen yet. */
  deck.deck.addEventListener("focusin", (event) => {
    const index = deck.items.findIndex(({ element }) => element !== event.target && element.contains(event.target));
    if (index >= 0 && index !== deck.active && event.target.matches(":focus-visible")) travel(index);
  });
  window.addEventListener("wheel", stay, { passive: true });
  window.addEventListener("touchstart", stay, { passive: true });
  window.addEventListener("keydown", (event) => /^(Arrow|Page|Home|End| )/.test(event.key) && stay());
  document.querySelector(".rail").addEventListener("transitionend", () => field.shift());

  new ResizeObserver(() => {
    deck.measure();
    askDeck();
  }).observe(deck.deck);
  const jump = () => {
    const index = deck.find(location.hash.slice(1));
    if (index >= 0) window.scrollTo({ top: deck.spot(index), behavior: "instant" });
    askDeck();
  };
  jump();
  window.addEventListener("load", () => setTimeout(jump), { once: true });
  window.addEventListener("hashchange", jump);
} else {
  const watcher = new IntersectionObserver(
    (entries) => {
      const entry = entries.find((item) => item.isIntersecting);
      if (entry) read(entry.target.dataset.section);
    },
    { rootMargin: "-35% 0px -60% 0px" }
  );
  sections.forEach((item) => watcher.observe(item));
}

/* Language and theme */
function applyLang(lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  document.querySelectorAll("[data-i18n-label]").forEach((node) => {
    const label = Object.fromEntries(node.dataset.i18nLabel.split("|").map((part) => part.split(":")));
    node.setAttribute("aria-label", label[lang]);
  });
  inscribe();
  if (deck) deck.measure();
  field.read();
  askDeck();
}

/** Writes the visible language of every link onto the rings. */
function inscribe() {
  if (!brain) return;
  brain.write(names.map((list) => list.map((link) => link.querySelector(`[data-i18n="${root.dataset.lang}"]`).textContent)), getComputedStyle(document.body).fontFamily);
  ask();
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  field.tint();
}

function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (_) {}
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  const lang = root.dataset.lang === "en" ? "ko" : "en";
  applyLang(lang);
  store("hb-cv-lang", lang);
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  store("hb-cv-theme", theme);
});

applyLang(root.dataset.lang);
applyTheme(root.dataset.theme);
if (!deck) read("awards");

/* A pin that is taller than the window holds once its lower edge is in view. */
const hold = () => pin.style.setProperty("--top", `${Math.min(0, window.innerHeight - pin.offsetHeight)}px`);
hold();
new ResizeObserver(hold).observe(pin);
window.addEventListener("resize", hold);

async function start() {
  await Promise.all([document.fonts.load('700 40px "Wanted Sans Variable"', names.flat().map((link) => link.textContent).join("")), document.fonts.ready]).catch(() => {});
  if (deck) deck.measure();
  field.read();
  askDeck();
  brain = await Brain.create(document.getElementById("brain"));
  inscribe();
  const fit = () => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    if (wide.matches) brain.place(width, height, width * 0.68, height * 0.32, Math.min(height * 0.2, width * 0.15));
    else brain.place(width, height, width * 0.5, height * 0.32, Math.min(width * 0.285, height * 0.195));
    ask();
  };
  fit();
  mark(scene().index);
  brain.yaw = scene().yaw;
  new ResizeObserver(fit).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    ask();
  }).observe(stage);
  document.addEventListener("visibilitychange", ask);
}

start().catch((error) => {
  console.warn("The brain could not be drawn.", error);
  delete root.dataset.scroll;
  stage.classList.add("plain");
});
