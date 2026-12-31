/**
 * Field — a grid of dots behind the whole page.
 * The dots hang on the same springs as the brain, so the cursor pushes both in the same way.
 * Dots fade out around the words of the page, so none of them reads as punctuation.
 * It draws only while something moves.
 */
import { Springs } from "./springs.js";

export const GAP = 28; // pixels between dots
const UNIT = 230; // pixels per unit of the springs, which sets how far the push reaches
const SIZE = 1.15;
const WAVE = { speed: 1500, width: 70, push: 0.16, time: 0.9 }; // a ring that runs outward, in pixels and seconds
const SWAY = 0.07; // how much of the page's motion the dots take on
const CLEAR = 3; // pixels around a line of text that stay empty
const SOFT = 9; // pixels over which the dots come back

export class Field {
  /** Dots over one of the zones take the colors of that element. Everywhere else they take the colors of the page. */
  constructor(canvas, zones) {
    this.canvas = canvas;
    this.pen = canvas.getContext("2d");
    this.zones = [document.documentElement, ...zones].map((element) => ({ element }));
    this.frame = 0;
    this.pointer = null;
    this.texts = [];
    this.words = [];
    this.tint();
    this.fit();
  }

  /** Finds every line of text, as boxes relative to the element that holds it. */
  read() {
    const texts = new Map();
    const range = document.createRange();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const { currentNode: node } = walker;
      const holder = node.parentElement;
      if (!node.data.trim() || holder.closest("script, style, .names")) continue;
      range.selectNodeContents(node);
      const box = holder.getBoundingClientRect();
      /* The number beside a bar moves while the bar grows, so its whole row stays clear. */
      const lines = holder.closest(".bars") ? [box] : [...range.getClientRects()];
      if (!lines.length) continue;
      if (!texts.has(holder)) texts.set(holder, { width: box.width, lines: [] });
      for (const line of lines) texts.get(holder).lines.push([line.left - box.left, line.top - box.top, line.right - box.left, line.bottom - box.top]);
    }
    this.texts = [...texts];
    this.shift();
  }

  /** Call this when text has moved in the window. */
  shift() {
    this.shifted = true;
    this.ask();
  }

  /** The lines of text that are in the window now, with the names on the rings. */
  gather() {
    this.shifted = false;
    this.words = [];
    const height = this.canvas.clientHeight;
    for (const [holder, { width, lines }] of this.texts) {
      if (holder.closest("[data-away]")) continue;
      const box = holder.getBoundingClientRect();
      if (box.bottom < 0 || box.top > height) continue;
      /* A title that has grown or shrunk since read() takes its lines along. */
      const scale = width ? box.width / width : 1;
      for (const [left, top, right, bottom] of lines) this.words.push([box.left + left * scale, box.top + top * scale, box.left + right * scale, box.top + bottom * scale]);
    }
    for (const name of document.querySelectorAll(".names a")) {
      if (name.style.visibility !== "visible") continue;
      const { left, top, right, bottom } = name.getBoundingClientRect();
      if (bottom > 0) this.words.push([left, top, right, bottom]);
    }
  }

  /** 0 on a line of text, 1 in the open. */
  room(x, y) {
    let nearest = CLEAR + SOFT;
    for (const [left, top, right, bottom] of this.words) {
      const dx = Math.max(left - x, 0, x - right);
      const dy = Math.max(top - y, 0, y - bottom);
      if (dx < nearest && dy < nearest) nearest = Math.min(nearest, Math.hypot(dx, dy));
    }
    return Math.max(0, nearest - CLEAR) / SOFT;
  }

  /** Reads the colors again after the theme has changed. */
  tint() {
    for (const zone of this.zones) {
      const style = getComputedStyle(zone.element);
      zone.dot = style.getPropertyValue("--dot").trim();
      zone.near = style.getPropertyValue("--dot-near").trim();
    }
    this.ask();
  }

  fit() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    if (!width || !height) return;
    this.canvas.width = Math.round(width * ratio);
    this.canvas.height = Math.round(height * ratio);
    this.pen.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columns = Math.ceil(width / GAP) + 2;
    const rows = Math.ceil(height / GAP) + 2;
    const left = (width - (columns - 1) * GAP) / 2;
    const top = (height - (rows - 1) * GAP) / 2;
    this.origin = [left, top];
    const rest = new Float32Array(columns * rows * 3);
    const links = [];
    for (let row = 0, n = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1, n += 1) {
        rest[n * 3] = (left + column * GAP) / UNIT;
        rest[n * 3 + 1] = (top + row * GAP) / UNIT;
        if (column) links.push(n - 1, n);
        if (row) links.push(n - columns, n);
      }
    }
    this.springs = new Springs(rest, links);
    if (this.pointer) this.point(this.pointer);
    this.read();
  }

  /** The cursor in CSS pixels in the window, or null when it has left. */
  point(place) {
    this.pointer = place;
    if (place) this.springs.aim({ x: place.x / UNIT, y: place.y / UNIT, z: 0 }, { x: 0, y: 0, z: -1 });
    else this.springs.leave();
    this.ask();
  }

  /** The page has scrolled by this many pixels. The dots are drawn along a little and swing back. */
  sway(distance) {
    if (this.springs) this.springs.kick(0, (-Math.max(-60, Math.min(60, distance)) / UNIT) * SWAY, 0);
    this.shift();
  }

  /** Sends one ring through the dots from a place in the window. */
  wave(x, y) {
    this.ring = { x, y, began: null };
    this.ask();
  }

  /** Pushes the dots that the ring passes in this frame. */
  spread(seconds) {
    const { ring, springs } = this;
    if (ring.began === null) ring.began = seconds;
    const age = seconds - ring.began;
    if (age > WAVE.time) {
      this.ring = null;
      return;
    }
    const { rest, speed } = springs;
    const force = WAVE.push * (1 - age / WAVE.time);
    for (let i = 0; i < rest.length; i += 3) {
      const dx = rest[i] * UNIT - ring.x;
      const dy = rest[i + 1] * UNIT - ring.y;
      const far = Math.hypot(dx, dy) || 1;
      const near = (far - age * WAVE.speed) / WAVE.width;
      if (Math.abs(near) > 2) continue;
      const push = (Math.exp(-near * near) * force) / far;
      speed[i] += dx * push;
      speed[i + 1] += dy * push;
    }
    springs.awake = true;
  }

  ask() {
    if (!this.frame && this.springs) this.frame = requestAnimationFrame((now) => this.draw(now / 1000));
  }

  draw(seconds) {
    this.frame = 0;
    const { pen, springs } = this;
    if (this.shifted) this.gather();
    if (this.ring) this.spread(seconds);
    const moving = springs.step(seconds);
    const { position, stir } = springs;
    const [page, ...zones] = this.zones;
    const edges = zones.map((zone) => ({ zone, box: zone.element.getBoundingClientRect() }));
    const zoneAt = (y) => (edges.find(({ box }) => y >= box.top && y < box.bottom) || { zone: page }).zone;

    pen.clearRect(0, 0, this.canvas.clientWidth, this.canvas.clientHeight);
    const calm = new Map(this.zones.map((zone) => [zone, new Path2D()]));
    const single = [];
    for (let n = 0; n < stir.length; n += 1) {
      const x = position[n * 3] * UNIT;
      const y = position[n * 3 + 1] * UNIT;
      const zone = zoneAt(y);
      const room = this.room(x, y);
      if (!room) continue;
      if (room === 1) {
        const path = calm.get(zone);
        path.moveTo(x + SIZE, y);
        path.arc(x, y, SIZE, 0, Math.PI * 2);
      } else single.push([x, y, SIZE, room, zone.dot]);
      const power = Math.min(1, stir[n] * 1.7);
      if (power > 0.03) single.push([x, y, SIZE + 0.9 * power, power * room, zone.near]);
    }
    for (const [zone, path] of calm) {
      pen.fillStyle = zone.dot;
      pen.fill(path);
    }
    for (const [x, y, size, alpha, color] of single) {
      pen.globalAlpha = alpha;
      pen.fillStyle = color;
      pen.beginPath();
      pen.arc(x, y, size, 0, Math.PI * 2);
      pen.fill();
    }
    pen.globalAlpha = 1;
    if (moving || this.ring) this.ask();
  }
}
