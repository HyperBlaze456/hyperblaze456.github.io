/**
 * Deck — shows the body of the page one item at a time on a pinned screen.
 * The items of a chapter wait as small titles at the bottom. When an item's turn comes, its title flies up and grows
 * into the headline, and its details follow. Scrolling moves through the items, and a jump goes straight to one.
 *
 * place() says where an item belongs while a given item is active. Everything on screen is a blend of two such places,
 * and what is shown always eases toward that blend. A jump therefore never passes through the items in between.
 */
const HOLD = 0.22; // how long an item rests, in heights of the deck
const TURN = 0.36; // how long the way to the next item is
const REST = 0.4; // the part of the hold at which a jump arrives
const PACE = 9; // how fast the shown state follows, per second

const between = (low, high, value) => Math.min(high, Math.max(low, value));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

export class Deck {
  /** changed(item, chapter) is called whenever another item becomes active. */
  constructor(main, changed) {
    this.main = main;
    this.deck = main.querySelector(".deck");
    this.changed = changed;
    this.chapters = [...this.deck.querySelectorAll("section")].map((element) => ({ element, name: element.dataset.section, head: element.querySelector(".head"), shown: null }));
    this.items = this.chapters.flatMap((chapter, order) =>
      [...chapter.element.querySelectorAll(".item")].map((element) => ({
        element,
        order,
        title: element.querySelector("h3"),
        detail: element.querySelector(".detail"),
        shown: null,
      }))
    );
    for (const { detail } of this.items) {
      /* The pieces of a detail appear one after another. The two languages of one piece share a number. */
      const pieces = [...detail.children].flatMap((child) => (child.matches("ul") ? [...child.children] : [child]));
      let number = -1;
      for (const piece of pieces) {
        if (piece.dataset.i18n !== "en") number += 1;
        piece.classList.add("piece");
        piece.style.setProperty("--n", number);
      }
      detail.style.setProperty("--m", number);
    }
    this.active = -1;
    this.forced = null;
    this.last = 0;
    this.measure();
  }

  /** Reads all sizes. Call it again when the window, the fonts or the language change. */
  measure() {
    const held = this.active >= 0 && window.scrollY > this.start && window.scrollY < this.start + this.length;
    const { deck } = this;
    const style = getComputedStyle(deck);
    this.height = deck.clientHeight;
    const width = deck.clientWidth;
    this.edge = parseFloat(style.getPropertyValue("--edge"));
    this.foot = parseFloat(style.getPropertyValue("--foot"));
    const small = parseFloat(style.getPropertyValue("--queue"));
    for (const chapter of this.chapters) chapter.top = Math.max(this.height * 0.2, this.edge + chapter.head.offsetHeight + this.edge * 0.55);
    this.items.forEach((item, i) => {
      const { title, detail, order } = item;
      const tall = title.offsetHeight;
      item.full = Math.min(1, width / title.offsetWidth);
      item.small = Math.min(small / parseFloat(getComputedStyle(title).fontSize), item.full);
      item.top = this.chapters[order].top;
      const under = tall * item.full + this.edge * 0.4;
      detail.style.setProperty("--under", `${under}px`);
      item.bottom = item.top + under + detail.offsetHeight;
      item.row = tall * item.small + 12;
      item.after = this.items.filter((other, k) => k > i && other.order === order).length;
    });
    /* Details that are taller than the screen slide up while their item rests. */
    let from = 0;
    this.items.forEach((item, i) => {
      item.pan = Math.max(0, item.bottom - (this.height - this.foot));
      item.queue = item.pan ? 0 : Math.min(item.after, Math.max(0, Math.floor((this.height - this.foot - item.bottom - 44) / item.row)));
      item.from = from;
      item.hold = this.height * HOLD + item.pan;
      from += item.hold + (i < this.items.length - 1 ? this.height * TURN : 0);
    });
    this.length = from;
    this.main.style.setProperty("--length", `${from}px`);
    this.start = this.main.getBoundingClientRect().top + window.scrollY - parseFloat(style.top || 0);
    if (held && this.forced === null) window.scrollTo({ top: this.spot(this.active), behavior: "instant" });
  }

  /** The scroll position at which an item rests. */
  spot(index) {
    return Math.round(this.start + this.items[index].from + this.height * HOLD * REST);
  }

  /** The number of the item that holds the element with this id. A chapter stands for its first item. */
  find(id) {
    const element = id && document.getElementById(id);
    if (!element || !this.deck.contains(element)) return -1;
    const own = this.items.findIndex((item) => item.element.contains(element));
    return own >= 0 ? own : this.items.findIndex((item) => element.contains(item.element));
  }

  /** Where item i belongs while item a is active: height, scale, opacity, and how far its details are out. */
  place(a, i) {
    const item = this.items[i];
    const now = this.items[a];
    if (i === a) return { y: item.top, s: item.full, o: 1, d: 1 };
    if (i < a) return { y: item.top - this.height * 0.16, s: item.full, o: 0, d: 0 };
    const turn = i - a;
    if (item.order === now.order && turn <= now.queue) return { y: this.height - this.foot - (now.queue - turn + 1) * item.row, s: item.small, o: 1, d: 0 };
    return { y: this.height + 24, s: item.small, o: 0, d: 0 };
  }

  /** What the scroll position asks for: item a, the share of the way to the next one, and the slide of tall details. */
  aim() {
    if (this.forced !== null) return { a: this.forced, f: 0, pan: 0 };
    const x = between(0, this.length, window.scrollY - this.start);
    let a = this.items.length - 1;
    while (a > 0 && this.items[a].from > x) a -= 1;
    const item = this.items[a];
    const local = x - item.from;
    const pan = between(0, item.pan, local - (this.height * HOLD) / 2);
    return { a, f: a === this.items.length - 1 ? 0 : smooth(between(0, 1, (local - item.hold) / (this.height * TURN))), pan };
  }

  /** Moves everything one frame closer to where it belongs. Returns true while something still moves. */
  step(now) {
    const { a, f, pan } = this.aim();
    const b = Math.min(this.items.length - 1, a + 1);
    const pace = 1 - Math.exp((-PACE * Math.min(50, now - this.last)) / 1000);
    this.last = now;
    let moving = false;
    const ease = (thing, goal, held) => {
      if (!thing.shown) thing.shown = { ...goal };
      for (const key of Object.keys(goal)) {
        const gap = goal[key] - thing.shown[key];
        if (key === "d" && gap > 0 && held) {
          moving = true;
          continue;
        }
        const fine = key === "y" ? 0.1 : 0.0015;
        if (Math.abs(gap) < fine) thing.shown[key] = goal[key];
        else {
          /* What leaves goes at least twice as fast as what arrives, so the two do not lie on top of each other. */
          thing.shown[key] += gap * ((key === "o" || key === "d") && gap < 0 ? Math.min(1, pace * 2.4) : pace);
          moving = true;
        }
      }
    };

    const out = this.items.map((item) => (item.shown ? item.shown.d : 0));
    this.items.forEach((item, i) => {
      const p = this.place(a, i);
      const q = this.place(b, i);
      const goal = { y: mix(p.y, q.y, f), s: mix(p.s, q.s, f), o: mix(p.o, q.o, f), d: mix(p.d, q.d, f) };
      if (i === a) goal.y -= pan;
      if (i === a && b !== a) {
        goal.o = 1 - between(0, 1, f * 1.8);
        goal.d = 1 - between(0, 1, f * 2.6);
      } else if (i === b && b !== a) {
        goal.o = mix(p.o, 1, between(0, 1, f * 2));
        goal.d = between(0, 1, (f - 0.55) / 0.45);
      }
      const from = item.shown;
      if (from) {
        const waits = goal.s < item.full * 0.9;
        /* A small title that a jump leaves behind fades where it stands, and one that comes back rises in its own row. */
        if (goal.o === 0 && from.o > 0.02 && from.s < item.full * 0.9) Object.assign(goal, { y: from.y, s: from.s });
        else if (from.o <= 0.02 && goal.o > 0 && waits && f === 0) Object.assign(from, { y: goal.y + 26, s: goal.s });
        else if (from.o <= 0.02 && goal.o === 0) Object.assign(from, goal);
      }
      /* New details wait until the old ones have cleared the place. */
      ease(item, goal, out.some((d, k) => k !== i && d > 0.25));
      const { element, detail, shown } = item;
      element.style.setProperty("--y", `${shown.y.toFixed(2)}px`);
      element.style.setProperty("--s", shown.s.toFixed(4));
      element.style.setProperty("--o", shown.o.toFixed(3));
      detail.style.setProperty("--d", shown.d.toFixed(3));
      element.toggleAttribute("data-away", shown.o < 0.02);
      detail.toggleAttribute("data-away", shown.d < 0.02);
    });

    this.chapters.forEach((chapter, order) => {
      const at = (index) => {
        const side = Math.sign(order - this.items[index].order);
        return { y: this.edge + side * 44, o: side ? 0 : 1 };
      };
      const p = at(a);
      const q = at(b);
      ease(chapter, { y: mix(p.y, q.y, f) - (p.o ? pan : 0), o: p.o && q.o ? 1 : p.o ? 1 - between(0, 1, f * 2.2) : q.o ? between(0, 1, f * 2 - 1) : 0 });
      chapter.head.style.setProperty("--y", `${chapter.shown.y.toFixed(2)}px`);
      chapter.head.style.setProperty("--o", chapter.shown.o.toFixed(3));
      chapter.head.toggleAttribute("data-away", chapter.shown.o < 0.02);
    });

    const active = f < 0.5 ? a : b;
    if (active !== this.active) {
      const first = this.active < 0;
      this.active = active;
      this.items.forEach((item, i) => item.element.toggleAttribute("data-wait", i !== active));
      this.changed(this.items[active], this.chapters[this.items[active].order], first);
    }
    return moving;
  }
}
