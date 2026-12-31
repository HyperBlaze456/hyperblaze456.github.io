/**
 * Springs — nodes that hang on their resting places and pull on their neighbours.
 * The cursor is a line through space. It pushes the nodes near that line aside and sweeps them along as it moves.
 * This is a mass on a spring, not a fluid. No node travels farther than LIMIT.
 */
const REACH = 0.26; // distance from the cursor line at which the push is strongest
const PUSH = 4.6; // push away from the line
const DENT = 2.2; // push away from the viewer
const SWEEP = 1.1; // push along the cursor's own motion
const FASTEST = 6; // the cursor counts as no faster than this, in units per second
const HOLD = 62; // pull toward the resting place
const JOIN = 95; // pull toward the neighbours
const DRAG = 5.6; // loss of speed
const LIMIT = 0.13;
const STEP = 1 / 120;

export class Springs {
  /** rest holds xyz per node, and links holds the joined pairs as [a, b, a, b, ...]. */
  constructor(rest, links) {
    const count = rest.length / 3;
    this.rest = rest;
    this.position = rest.slice();
    this.stir = new Float32Array(count);
    this.offset = new Float32Array(rest.length);
    this.speed = new Float32Array(rest.length);
    this.links = new Uint32Array(links);
    this.share = new Float32Array(count);
    for (const node of this.links) this.share[node] += 1;
    for (let i = 0; i < count; i += 1) this.share[i] = this.share[i] ? JOIN / this.share[i] : 0;
    this.pull = new Float32Array(rest.length);

    this.line = [0, 0, 0];
    this.goal = [0, 0, 0];
    this.way = [0, 0, -1];
    this.motion = [0, 0, 0];
    this.presence = 0;
    this.inside = false;
    this.last = null;
    this.awake = false;
  }

  /** The cursor line: a point it passes through and its unit direction, away from the viewer. */
  aim({ x, y, z }, way) {
    /* Take the point of the line that is nearest to the middle of the shape. */
    const along = -(x * way.x + y * way.y + z * way.z);
    this.goal = [x + way.x * along, y + way.y * along, z + way.z * along];
    this.way = [way.x, way.y, way.z];
    if (this.presence < 0.02) this.line = [...this.goal];
    this.inside = true;
    this.awake = true;
  }

  leave() {
    this.inside = false;
  }

  /** Gives every node some speed at once. Each takes a little more or less than its neighbours. */
  kick(x, y, z) {
    for (let i = 0, n = 0; i < this.speed.length; i += 3, n += 1) {
      const share = 0.6 + 0.8 * ((n * 0.618034) % 1);
      this.speed[i] += x * share;
      this.speed[i + 1] += y * share;
      this.speed[i + 2] += z * share;
    }
    this.awake = true;
  }

  /** Moves the nodes up to the given time in seconds. Returns false once everything rests. */
  step(now) {
    const passed = this.last === null ? STEP : now - this.last;
    this.last = now;
    if (!this.awake) return false;
    const times = Math.min(6, Math.max(1, Math.round(passed / STEP)));
    let motion = 0;
    for (let i = 0; i < times; i += 1) motion = this.advance();
    this.settle();
    if (!this.inside && this.presence < 0.01 && motion < 1e-4) {
      this.awake = false;
      this.offset.fill(0);
      this.speed.fill(0);
      this.settle();
    }
    /* A cursor that stands still leaves a still dent, so nothing needs a new frame. */
    return this.awake && !(this.inside && this.presence > 0.99 && motion < 1e-4);
  }

  advance() {
    const { rest, offset, speed, pull, links, share, line, goal, way, motion } = this;
    this.presence += ((this.inside ? 1 : 0) - this.presence) * 0.06;

    /* The line follows the cursor with a short delay, which also gives its speed. */
    let fast = 0;
    for (let k = 0; k < 3; k += 1) {
      const move = (goal[k] - line[k]) * 0.2;
      line[k] += move;
      motion[k] += (move / STEP - motion[k]) * 0.3;
      fast += motion[k] * motion[k];
    }
    const sweep = (SWEEP * Math.min(1, FASTEST / Math.max(1e-6, Math.sqrt(fast)))) * this.presence;

    pull.fill(0);
    for (let i = 0; i < links.length; i += 2) {
      const a = links[i] * 3;
      const b = links[i + 1] * 3;
      for (let k = 0; k < 3; k += 1) {
        const gap = offset[b + k] - offset[a + k];
        pull[a + k] += gap;
        pull[b + k] -= gap;
      }
    }

    const slow = Math.exp(-DRAG * STEP);
    const reach = 1 / (2 * REACH * REACH);
    let most = 0;
    for (let i = 0, n = 0; i < rest.length; i += 3, n += 1) {
      const dx = rest[i] - line[0];
      const dy = rest[i + 1] - line[1];
      const dz = rest[i + 2] - line[2];
      const along = dx * way[0] + dy * way[1] + dz * way[2];
      const sx = dx - way[0] * along;
      const sy = dy - way[1] * along;
      const sz = dz - way[2] * along;
      const near = Math.exp(-(sx * sx + sy * sy + sz * sz) * reach);
      let fx = 0;
      let fy = 0;
      let fz = 0;
      if (near > 0.002) {
        /* The side that faces the viewer takes most of the push. */
        const front = 0.25 + 0.75 / (1 + Math.exp(along * 5));
        const away = (this.presence * PUSH * near * front * 1.65) / REACH;
        const dent = this.presence * DENT * near * front;
        const carry = sweep * near * front;
        fx = sx * away + way[0] * dent + motion[0] * carry;
        fy = sy * away + way[1] * dent + motion[1] * carry;
        fz = sz * away + way[2] * dent + motion[2] * carry;
      }
      const s = share[n];
      speed[i] = (speed[i] + (fx - HOLD * offset[i] + s * pull[i]) * STEP) * slow;
      speed[i + 1] = (speed[i + 1] + (fy - HOLD * offset[i + 1] + s * pull[i + 1]) * STEP) * slow;
      speed[i + 2] = (speed[i + 2] + (fz - HOLD * offset[i + 2] + s * pull[i + 2]) * STEP) * slow;
      offset[i] += speed[i] * STEP;
      offset[i + 1] += speed[i + 1] * STEP;
      offset[i + 2] += speed[i + 2] * STEP;
      const size = offset[i] ** 2 + offset[i + 1] ** 2 + offset[i + 2] ** 2;
      if (size > LIMIT * LIMIT) {
        const back = LIMIT / Math.sqrt(size);
        offset[i] *= back;
        offset[i + 1] *= back;
        offset[i + 2] *= back;
      }
      const energy = speed[i] ** 2 + speed[i + 1] ** 2 + speed[i + 2] ** 2;
      if (energy > most) most = energy;
    }
    return most;
  }

  /** Writes the places that the page draws. */
  settle() {
    const { rest, offset, position, stir } = this;
    for (let i = 0, n = 0; i < rest.length; i += 3, n += 1) {
      position[i] = rest[i] + offset[i];
      position[i + 1] = rest[i + 1] + offset[i + 1];
      position[i + 2] = rest[i + 2] + offset[i + 2];
      stir[n] = Math.min(1, Math.sqrt(offset[i] ** 2 + offset[i + 1] ** 2 + offset[i + 2] ** 2) / LIMIT);
    }
  }
}
