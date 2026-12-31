/**
 * Writes brain.bin: the nodes and triangles of the brain on the first screen.
 * The folds come from fsaverage5, the average brain surface of FreeSurfer. LICENSE-brain.txt holds its terms.
 * The cerebellum and the brain stem are drawn by formula here, because fsaverage5 has only the cortex.
 *
 * Run it from a folder that has meshoptimizer 0.22 installed:
 *   node path/to/tools/build-brain.mjs path/to/fsaverage5
 * The folder needs pial_left, pial_right, sulc_left and sulc_right as .gii.gz, from
 * https://github.com/nilearn/nilearn/tree/main/nilearn/datasets/data/fsaverage5
 *
 * Layout: Uint32 nodes, Uint32 corners, Int16 xyz per node, Int8 depth per node, padding to 2 bytes, Uint16 corners.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { gunzipSync, inflateSync } from "node:zlib";

const { MeshoptSimplifier } = createRequire(join(process.cwd(), "x.js"))("meshoptimizer");
await MeshoptSimplifier.ready;

const folder = process.argv[2];
const CORTEX_FACES = 4300;
const SCALE = 1 / 58;

function readGifti(name) {
  const xml = gunzipSync(readFileSync(join(folder, `${name}.gii.gz`))).toString("latin1");
  return [...xml.matchAll(/<DataArray([\s\S]*?)<Data>([\s\S]*?)<\/Data>/g)].map(([, head, data]) => {
    const bytes = inflateSync(Buffer.from(data.trim(), "base64"));
    const whole = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    return head.includes("NIFTI_TYPE_INT32") ? new Int32Array(whole) : new Float32Array(whole);
  });
}

/** Moves every point toward the mean of its neighbours, then back a little, so noise goes and size stays. */
function smooth(points, faces, times) {
  const near = Array.from({ length: points.length / 3 }, () => new Set());
  for (let i = 0; i < faces.length; i += 3) {
    const [a, b, c] = [faces[i], faces[i + 1], faces[i + 2]];
    near[a].add(b).add(c);
    near[b].add(a).add(c);
    near[c].add(a).add(b);
  }
  for (let step = 0; step < times * 2; step += 1) {
    const weight = step % 2 ? -0.52 : 0.5;
    const before = points.slice();
    near.forEach((set, i) => {
      for (let k = 0; k < 3; k += 1) {
        let sum = 0;
        for (const j of set) sum += before[j * 3 + k];
        points[i * 3 + k] += weight * (sum / set.size - before[i * 3 + k]);
      }
    });
  }
}

const nodes = [];
const depths = [];
const corners = [];

/** Reduces one part to about `target` triangles and adds it. */
function add(points, faces, depth, target) {
  const [kept] = MeshoptSimplifier.simplify(new Uint32Array(faces), new Float32Array(points), 3, target * 3, 1, []);
  /* A closed part whose volume comes out negative has its triangles facing inward. */
  let volume = 0;
  for (let i = 0; i < kept.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => [0, 1, 2].map((axis) => points[kept[i + k] * 3 + axis]));
    volume += a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  }
  if (volume < 0) kept.reverse();
  const names = new Map();
  for (const old of kept) {
    if (!names.has(old)) {
      names.set(old, nodes.length / 3);
      nodes.push(points[old * 3], points[old * 3 + 1], points[old * 3 + 2]);
      depths.push(depth(old));
    }
    corners.push(names.get(old));
  }
}

for (const side of ["left", "right"]) {
  const [raw, faces] = readGifti(`pial_${side}`);
  const [sulc] = readGifti(`sulc_${side}`);
  /* The file has x right, y front, z up. The page has x right, y up, z front. */
  const points = new Float32Array(raw.length);
  for (let i = 0; i < raw.length; i += 3) {
    points[i] = raw[i] * SCALE;
    points[i + 1] = (raw[i + 2] - 14) * SCALE;
    points[i + 2] = (raw[i + 1] + 18) * SCALE;
  }
  smooth(points, faces, 2);
  add(points, faces, (i) => Math.max(-1, Math.min(1, sulc[i] / 1.2)), CORTEX_FACES);
}

/** A closed tube of rings around a spine, used for the soft parts. */
function tube(rings, sides, place) {
  const points = [];
  const faces = [];
  for (let i = 0; i <= rings; i += 1) for (let j = 0; j < sides; j += 1) points.push(...place(i / rings, (j / sides) * Math.PI * 2));
  for (let i = 0; i < rings; i += 1) {
    for (let j = 0; j < sides; j += 1) {
      const [a, b] = [i * sides + j, i * sides + ((j + 1) % sides)];
      faces.push(a, a + sides, b, b, a + sides, b + sides);
    }
  }
  return [points, faces];
}

/* Cerebellum: two flattened lobes with thin level folds. */
const folds = 9;
for (const side of [-1, 1]) {
  const [points, faces] = tube(54, 40, (t, turn) => {
    const lift = Math.cos(t * Math.PI);
    const ridge = 1 + 0.045 * Math.cos(t * folds * Math.PI * 2);
    const wide = Math.sin(t * Math.PI) * ridge;
    return [side * 0.4 + Math.cos(turn) * wide * 0.5, -0.86 + lift * 0.33 + 0.1 * Math.sin(turn) * wide, -0.86 + Math.sin(turn) * wide * 0.46];
  });
  add(points, faces, (i) => Math.cos((Math.floor(i / 40) / 54) * folds * Math.PI * 2 + Math.PI) * 0.8, 620);
}

/* Stem: a thick start under the cortex that narrows and leans back. */
const [stemPoints, stemFaces] = tube(26, 16, (t, turn) => {
  const bulge = Math.exp(-(((t - 0.3) / 0.16) ** 2)) * 0.07;
  const wide = 0.24 - 0.12 * t + bulge - 0.07 * Math.max(0, t - 0.86) / 0.14;
  return [Math.cos(turn) * wide, -0.5 - t * 1.36, -0.22 - 0.2 * t * t + Math.sin(turn) * wide];
});
add(stemPoints, stemFaces, () => -0.2, 330);

const count = nodes.length / 3;
const low = [0, 1, 2].map((k) => Math.min(...nodes.filter((_, i) => i % 3 === k)).toFixed(2));
const high = [0, 1, 2].map((k) => Math.max(...nodes.filter((_, i) => i % 3 === k)).toFixed(2));
const bytes = (view) => Buffer.from(view.buffer);
const pad = Buffer.alloc(count % 2);
const file = Buffer.concat([
  bytes(new Uint32Array([count, corners.length])),
  bytes(Int16Array.from(nodes, (v) => Math.round(v * 12000))),
  bytes(Int8Array.from(depths, (v) => Math.round(v * 127))),
  pad,
  bytes(Uint16Array.from(corners)),
]);
writeFileSync(new URL("../brain.bin", import.meta.url), file);
console.log({ nodes: count, faces: corners.length / 3, bytes: file.length, low, high });
