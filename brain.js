/**
 * Brain — a brain of nodes, lines and facets above stacked concentric rings.
 * The nodes can come apart and settle on the dots behind the page, and gather again.
 * Every node hangs on a spring. The cursor pushes the nodes near it a little, and the springs bring them back.
 * Each tier of the stack carries one name per direction, so a turn brings the next set forward.
 * brain.bin comes from tools/build-brain.mjs.
 */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { Springs } from "./springs.js";

export const YAWS = [-1.16, 0, 1.16];
const TAU = Math.PI * 2;
/* Blue and white light on black. The page adds this canvas to what lies behind it, so black shows the dots of the page. */
const LIGHT = new THREE.Color("#2f7dff");
const ICE = new THREE.Color("#eef5ff");
const VOID = new THREE.Color("#000000");

/* The brain is seen from its side, and it turns less than the rings so that every direction shows its folds. */
const SIDE = 1.5;
const SHARE = 0.42;
const SIZE = 0.86;
const CENTER = new THREE.Vector3(0, 0.3, 0);

/* The stack: height of each tier's floor and its radius. */
const TIERS = [0, 1, 2, 3, 4].map((i) => ({ y: -1.52 - i * 0.262, radius: 1.02 + i * 0.17 }));
const BAND = 0.236;

/** The same row of numbers on every visit. */
function dice(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function readBrain(buffer) {
  const [count, corners] = new Uint32Array(buffer, 0, 2);
  const at = 8 + count * 6;
  return {
    count,
    points: Float32Array.from(new Int16Array(buffer, 8, count * 3), (v) => v / 12000),
    depths: Float32Array.from(new Int8Array(buffer, at, count), (v) => v / 127),
    faces: new Uint16Array(buffer, at + count + (count % 2), corners),
  };
}

/** Each pair of joined nodes once, as [a, b, a, b, ...]. */
function edgesOf(faces) {
  const seen = new Set();
  const list = [];
  for (let i = 0; i < faces.length; i += 3) {
    for (let k = 0; k < 3; k += 1) {
      const a = faces[i + k];
      const b = faces[i + ((k + 1) % 3)];
      const key = a < b ? a * 65536 + b : b * 65536 + a;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(a, b);
    }
  }
  return list;
}

/** Flat arcs in one mesh. Each arc is [inner radius, outer radius, from, to, brightness]. */
function arcs(list) {
  const positions = [];
  const colors = [];
  const index = [];
  for (const [inner, outer, from, to, brightness] of list) {
    const parts = Math.max(1, Math.ceil((to - from) / 0.03));
    for (let i = 0; i <= parts; i += 1) {
      const angle = from + ((to - from) * i) / parts;
      for (const radius of [inner, outer]) {
        positions.push(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
        colors.push(LIGHT.r * brightness, LIGHT.g * brightness, LIGHT.b * brightness);
      }
      if (i) {
        const at = positions.length / 3 - 4;
        index.push(at, at + 1, at + 2, at + 1, at + 3, at + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(index);
  const material = new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  return new THREE.Mesh(geometry, material);
}

const circle = (radius, width, brightness) => [radius, radius + width, 0, TAU, brightness];
const dashes = (radius, width, count, share, brightness, skip = () => false) =>
  Array.from({ length: count }, (_, i) => i)
    .filter((i) => !skip(i))
    .map((i) => [radius, radius + width, (i * TAU) / count, ((i + share) * TAU) / count, brightness]);

const turnBetween = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/*
 * Every layer of the brain reads the same nodes. `stir` is how far a node has been pushed.
 * `apart` runs from 0, the whole brain, to 1, every node on a dot of the grid.
 * The faces and lines melt away first. Then the nodes leave one after another.
 */
const NODE = `
  attribute float depth;
  attribute float seed;
  attribute float stir;
  varying vec3 vView;
  varying vec3 vNormal;
  varying float vDepth;
  varying float vSeed;
  varying float vStir;
  uniform float lift;
  uniform float size;
  uniform float apart;
  uniform vec3 grid;
  uniform vec2 screen;
  varying float vGone;
  void main() {
    vec4 at = modelViewMatrix * vec4(position, 1.0);
    vView = at.xyz;
    vNormal = normalMatrix * normal;
    vDepth = depth;
    vSeed = seed;
    vStir = stir * stir;
    at.xyz *= 1.0 - lift;
    gl_Position = projectionMatrix * at;
    vGone = smoothstep(0.0, 1.0, clamp((apart - 0.2) * 2.0 - 0.6 * fract(seed * 5.13), 0.0, 1.0));
    if (vGone > 0.0) {
      vec2 cell = floor(vec2(fract(seed * 91.7), fract(seed * 47.3)) * (floor(screen / grid.z) + 1.0));
      vec2 place = (grid.xy + cell * grid.z) / screen;
      gl_Position.xy = mix(gl_Position.xy, vec2(place.x * 2.0 - 1.0, 1.0 - place.y * 2.0) * gl_Position.w, vGone);
    }
    gl_PointSize = size * (0.55 + 0.45 * fract(seed * 7.3) + 1.5 * step(0.965, seed) + 0.8 * stir);
  }`;

const READ = `
  varying vec3 vView;
  varying vec3 vNormal;
  varying float vDepth;
  varying float vSeed;
  varying float vStir;
  varying float vGone;
  uniform float apart;
  uniform vec3 light;
  uniform vec3 ice;
  uniform float time;
  uniform float middle;
  uniform float strength;
  /* Faces and lines are gone before the nodes leave. The nodes themselves fade on the grid. */
  float whole() { return 1.0 - smoothstep(0.0, 0.24, apart); }
  float seen() { return 1.0 - smoothstep(0.7, 1.0, vGone); }
  /* The brain is frosted glass on its left and clear light on its right. */
  float frost() { return 1.0 - smoothstep(-1.05, 0.7, vView.x - middle); }`;

const FACETS = `
  ${READ}
  void main() {
    if (apart > 0.24) discard;
    vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
    vec3 eye = normalize(-vView);
    float key = max(0.0, dot(n, normalize(vec3(-0.72, 0.5, 0.42))));
    float side = max(0.0, dot(n, normalize(vec3(0.8, 0.25, 0.45))));
    float rim = pow(1.0 - clamp(dot(n, eye), 0.0, 1.0), 2.2);
    float f = frost();
    float groove = smoothstep(-0.1, 0.75, vDepth);
    vec3 color = vec3(0.006, 0.03, 0.14) * (0.6 + 0.7 * f);
    color += ice * pow(key, 2.0) * (0.45 + 0.75 * vSeed) * (0.12 + 0.6 * f) * (1.0 - 0.75 * groove);
    color += light * side * 0.13 * (1.0 - groove);
    color += light * rim * (0.32 + 0.3 * (1.0 - f));
    color += light * groove * (0.12 + 0.3 * (1.0 - f));
    color += light * vStir * 0.12;
    gl_FragColor = vec4(color, mix(0.42, 0.95, f) * whole());
  }`;

const LINES = `
  ${READ}
  void main() {
    float f = frost();
    float edge = pow(1.0 - clamp(abs(normalize(vNormal).z), 0.0, 1.0), 1.5);
    float groove = smoothstep(0.0, 0.7, vDepth);
    float light1 = 0.1 + 0.3 * groove + 0.45 * edge + 0.4 * vStir;
    gl_FragColor = vec4(mix(light, ice, 0.25 + 0.4 * f) * light1 * strength * whole(), 1.0);
  }`;

const DOTS = `
  ${READ}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float body = 1.0 - smoothstep(0.5, 1.0, r);
    float blink = 0.72 + 0.28 * sin(time * (0.6 + vSeed * 1.4) + vSeed * 40.0);
    float power = (0.42 + 1.1 * step(0.965, vSeed) + 0.9 * vStir) * blink;
    gl_FragColor = vec4(mix(light, ice, 0.55) * body * power * strength * seen(), 1.0);
  }`;

/* Rays leave the brain, and a spark runs out along some of them. */
const RAYS = `
  ${READ}
  void main() {
    float along = vDepth;
    float start = fract(time * 0.16 + vSeed * 9.0) * 2.2;
    float spark = exp(-pow((along - start) * 16.0, 2.0)) * step(0.5, fract(vSeed * 31.0));
    float line = 0.07 + 0.2 * along * along + 0.7 * spark + 0.4 * vStir;
    gl_FragColor = vec4(mix(light, ice, 0.4) * line * whole(), 1.0);
  }`;

/* The ends of the rays are small discs that face outward, so most of them look like ellipses. */
const TIPS = `
  ${READ}
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * vec2(2.0, -2.0);
    vec3 n = normalize(vNormal);
    float z = -dot(n.xy, p) / max(0.22, abs(n.z)) * sign(n.z);
    float r = sqrt(dot(p, p) + z * z);
    float body = 1.0 - smoothstep(0.72, 1.0, r);
    gl_FragColor = vec4(mix(light, ice, 0.35) * body * (0.75 + 1.2 * vStir) * seen(), 1.0);
  }`;

const MOTES = `
  ${READ}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float blink = 0.6 + 0.4 * sin(time * (0.4 + vSeed) + vSeed * 50.0);
    float body = exp(-r * r * 9.0) * (1.0 - smoothstep(0.8, 1.0, r));
    vec3 color = fract(vSeed * 13.0) > 0.7 ? ice : light;
    gl_FragColor = vec4(color * body * blink * (1.5 + vStir) * seen(), 1.0);
  }`;

export class Brain {
  static async create(canvas) {
    const response = await fetch(new URL("brain.bin", import.meta.url));
    if (!response.ok) throw new Error(`brain.bin ${response.status}`);
    return new Brain(canvas, readBrain(await response.arrayBuffer()));
  }

  constructor(canvas, shape) {
    this.canvas = canvas;
    this.yaw = 0;
    this.apart = 0;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.scene = new THREE.Scene();
    this.scene.background = VOID;
    this.plates = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(24, 1, 1, 60);
    this.caster = new THREE.Raycaster();

    this.stack = new THREE.Group();
    this.scene.add(this.stack);
    this.uniforms = {
      light: { value: LIGHT },
      ice: { value: ICE },
      time: { value: 0 },
      middle: { value: 0 },
      apart: { value: 0 },
      grid: { value: new THREE.Vector3(0, 0, 28) },
      screen: { value: new THREE.Vector2(1, 1) },
    };

    this.buildBrain(shape);
    this.buildHaze();
    this.buildStack();

    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.55, 0.32);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  buildBrain({ count, points, depths, faces }) {
    const random = dice(11);
    const rest = [...points];
    const depth = [...depths];
    const seed = Array.from({ length: count }, random);
    const edges = edgesOf(faces);

    /* Rays start on the cortex and end in the air. */
    const rays = [];
    const tips = [];
    const outward = [];
    while (tips.length < 120) {
      const from = Math.floor(random() * count);
      const way = new THREE.Vector3(rest[from * 3], rest[from * 3 + 1] - 0.1, rest[from * 3 + 2]);
      if (depths[from] > 0 || way.y < -0.75) continue;
      way.normalize();
      const reach = 0.35 + random() ** 1.6 * 1.9;
      const root = rest.length / 3;
      const mark = random() * 0.96;
      for (const [far, along] of [[0, 0], [reach, 1]]) {
        rest.push(rest[from * 3] + way.x * far, rest[from * 3 + 1] + way.y * far, rest[from * 3 + 2] + way.z * far);
        depth.push(along);
        seed.push(mark);
        outward.push(way.x, way.y, way.z);
      }
      rays.push(root, root + 1);
      tips.push(root + 1);
    }

    /* Motes float in a wide shell around the brain. */
    const motes = [];
    while (motes.length < 60) {
      const way = new THREE.Vector3(random() * 2 - 1, random() * 1.5 - 0.65, random() * 2 - 1).multiplyScalar(4.4);
      if (way.length() < 1.75) continue;
      motes.push(rest.length / 3);
      rest.push(way.x, way.y, way.z);
      depth.push(0);
      seed.push(random() * 0.96);
      outward.push(0, 0, 1);
    }

    this.springs = new Springs(new Float32Array(rest), edges);
    const total = rest.length / 3;
    const surface = new THREE.BufferGeometry();
    surface.setAttribute("position", new THREE.BufferAttribute(points, 3));
    surface.setIndex(new THREE.BufferAttribute(faces, 1));
    surface.computeVertexNormals();
    const normals = new Float32Array(total * 3);
    normals.set(surface.attributes.normal.array);
    normals.set(outward, count * 3);

    this.moving = new THREE.BufferAttribute(this.springs.position, 3).setUsage(THREE.DynamicDrawUsage);
    this.stirred = new THREE.BufferAttribute(this.springs.stir, 1).setUsage(THREE.DynamicDrawUsage);
    const shared = {
      position: this.moving,
      stir: this.stirred,
      normal: new THREE.BufferAttribute(normals, 3),
      depth: new THREE.Float32BufferAttribute(depth, 1),
      seed: new THREE.Float32BufferAttribute(seed, 1),
    };
    const layer = (Kind, index, fragment, order, { size = 0, lift = 0, strength = 1, ...options } = {}) => {
      const geometry = new THREE.BufferGeometry();
      for (const [name, attribute] of Object.entries(shared)) geometry.setAttribute(name, attribute);
      geometry.setIndex(index);
      const material = new THREE.ShaderMaterial({
        vertexShader: NODE,
        fragmentShader: fragment,
        uniforms: { ...this.uniforms, size: { value: size }, lift: { value: lift }, strength: { value: strength } },
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        ...options,
      });
      const mesh = new Kind(geometry, material);
      mesh.renderOrder = order;
      mesh.frustumCulled = false;
      this.brain.add(mesh);
      return mesh;
    };

    this.brain = new THREE.Group();
    this.brain.position.copy(CENTER);
    this.brain.scale.setScalar(SIZE);
    this.scene.add(this.brain);

    const skin = [...faces];
    const nodes = Array.from({ length: count }, (_, i) => i).filter((i) => depths[i] < 0.25);
    /* First the far side shines through faintly, then a depth pass closes the front. */
    this.solid = [layer(THREE.LineSegments, edges, LINES, 1, { strength: 0.3, depthTest: false })];
    this.solid.push(layer(THREE.Mesh, skin, FACETS, 2, { blending: THREE.NoBlending, colorWrite: false, depthWrite: true }));
    this.solid.push(layer(THREE.Mesh, skin, FACETS, 3, { blending: THREE.NormalBlending, depthFunc: THREE.LessEqualDepth }));
    this.solid.push(layer(THREE.LineSegments, edges, LINES, 4, { lift: 0.0012 }));
    this.dots = [
      layer(THREE.Points, nodes, DOTS, 5, { lift: 0.003, size: 4 }),
      layer(THREE.Points, tips, TIPS, 5, { size: 8 }),
      layer(THREE.Points, motes, MOTES, 5, { size: 15 }),
    ].map((mesh) => ({ uniform: mesh.material.uniforms.size, size: mesh.material.uniforms.size.value }));
    this.solid.push(layer(THREE.LineSegments, rays, RAYS, 5));
  }

  /** A soft light behind the brain lifts its outline from the black. */
  buildHaze() {
    const haze = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 6),
      new THREE.ShaderMaterial({
        vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader: "uniform vec3 color; varying vec2 vUv; void main() { float r = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(color * pow(max(0.0, 1.0 - r), 1.7), 1.0); }",
        uniforms: { color: { value: new THREE.Color(0.003, 0.024, 0.11) } },
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      })
    );
    haze.position.copy(CENTER);
    haze.position.z = -2;
    haze.renderOrder = -1;
    this.scene.add(haze);
    this.haze = haze.material.uniforms.color.value;
    this.dusk = this.haze.clone();
  }

  buildStack() {
    this.spins = [];
    this.rings = [];
    const lay = (list, y, speed = 0) => {
      const mesh = arcs(list);
      mesh.position.y = y;
      mesh.renderOrder = 6;
      this.rings.push(mesh.material);
      (speed ? this.scene : this.stack).add(mesh);
      if (speed) this.spins.push({ mesh, speed });
    };

    TIERS.forEach(({ y, radius }, i) => {
      const top = y + BAND;
      lay([circle(radius, 0.012, 1.1), circle(radius - 0.05, 0.004, 0.5), circle(radius - 0.1, 0.004, 0.32)], top);
      lay([circle(radius, 0.006, 0.55)], y);
      lay(dashes(radius - 0.085, 0.022, 90 + i * 18, 0.35, 0.42), top, i % 2 ? 0.05 : -0.04);
    });
    const floor = TIERS[TIERS.length - 1].y;
    lay([circle(1.98, 0.008, 0.7), circle(2.3, 0.005, 0.4), circle(2.66, 0.02, 0.5), circle(3.1, 0.005, 0.3), circle(3.7, 0.005, 0.18)], floor);
    lay(dashes(2.06, 0.1, 160, 0.3, 0.3), floor, 0.03);
    lay(dashes(2.4, 0.16, 9, 0.62, 0.22), floor, -0.06);
    lay(dashes(2.78, 0.05, 220, 0.4, 0.24, (i) => i % 11 > 7), floor, 0.02);
    lay(dashes(3.2, 0.3, 5, 0.45, 0.09), floor, 0.045);
    lay([circle(0.34, 0.006, 0.7), circle(0.52, 0.006, 0.5), circle(0.72, 0.01, 0.6)], TIERS[0].y + BAND);

    this.names = [];
  }

  /** labels[direction][tier] is the text for that place on the stack. */
  write(labels, font) {
    for (const { mesh } of this.names) {
      this.plates.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.map.dispose();
      mesh.material.dispose();
    }
    this.names = labels.flatMap((list, direction) =>
      list.map((text, order) => {
        const { y, radius } = TIERS[order];
        const pen = document.createElement("canvas").getContext("2d");
        const height = 160;
        const style = `700 ${height * 0.76}px ${font}`;
        pen.font = style;
        const width = Math.ceil(pen.measureText(text).width) + 40;
        pen.canvas.width = width;
        pen.canvas.height = height;
        pen.font = style;
        pen.fillStyle = "#fff";
        pen.textAlign = "center";
        pen.textBaseline = "middle";
        pen.fillText(text, width / 2, height * 0.54);
        const map = new THREE.CanvasTexture(pen.canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        const span = Math.min(1.12, ((width / height) * BAND) / radius);
        const tall = (span * radius * height) / width;
        const geometry = new THREE.CylinderGeometry(radius + 0.004, radius + 0.004, tall, 40, 1, true, -YAWS[direction] - span / 2, span);
        const material = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, depthTest: false });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.y = y + BAND / 2;
        mesh.renderOrder = 8;
        this.plates.add(mesh);
        return { mesh, direction, span, radius, tall };
      })
    );
  }

  /** One model unit spans unit CSS pixels, and the axis of the brain stands at (x, y). */
  place(width, height, x, y, unit) {
    this.box = { width, height, unit };
    this.empty = false;
    this.uniforms.screen.value.set(width, height);
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    this.composer.setPixelRatio(ratio);
    this.composer.setSize(width, height);
    this.dots.forEach(({ uniform, size }) => (uniform.value = size * ratio * Math.min(1.15, Math.max(0.62, unit / 180))));
    const distance = height / unit / 2 / Math.tan(THREE.MathUtils.degToRad(12));
    const pitch = 0.24;
    this.camera.aspect = width / height;
    this.camera.position.set(0, Math.sin(pitch) * distance, Math.cos(pitch) * distance);
    this.camera.lookAt(0, 0, 0);
    this.camera.setViewOffset(width, height, width / 2 - x, height / 2 - y, width, height);
    this.camera.far = distance + 12;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }

  /** Where the dots of the page lie on the canvas: the first one and the gap between two, in CSS pixels. */
  rest(x, y, gap) {
    const first = (v) => ((v % gap) + gap) % gap;
    this.uniforms.grid.value.set(first(x), first(y), gap);
  }

  /** The cursor in CSS pixels on the canvas, or null when it has left. */
  point(place) {
    this.pointer = place;
    if (!place) this.springs.leave();
  }

  /** Turns the cursor into a line through the space of the brain. */
  aim() {
    const { width, height } = this.box;
    this.caster.setFromCamera(new THREE.Vector2((this.pointer.x / width) * 2 - 1, 1 - (this.pointer.y / height) * 2), this.camera);
    const inside = this.brain.matrixWorld.clone().invert();
    const from = this.caster.ray.origin.applyMatrix4(inside);
    const way = this.caster.ray.direction.transformDirection(inside);
    this.springs.aim(from, way);
  }

  pose() {
    this.stack.rotation.y = this.yaw;
    this.plates.rotation.y = this.yaw;
    this.brain.rotation.y = SIDE + this.yaw * SHARE;
    this.brain.updateMatrixWorld();
  }

  /** 1 when a direction is faced, 0 once it has turned away. */
  nearness(direction) {
    const near = Math.max(0, 1 - Math.abs(turnBetween(this.yaw, YAWS[direction])) / 1.0);
    return near * near * (3 - 2 * near);
  }

  /** 1 while the brain is whole, 0 once it has come apart. The rings and the names follow it. */
  get here() {
    return Math.max(0, 1 - this.apart * 1.7);
  }

  /** Where each name is on the canvas, in CSS pixels. */
  project() {
    const { width, height } = this.box;
    const point = new THREE.Vector3();
    return this.names.map(({ mesh, direction, span, radius, tall }) => {
      const at = (angle, lift) => {
        point.set(Math.sin(angle) * radius, mesh.position.y + lift, Math.cos(angle) * radius).project(this.camera);
        return [((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height];
      };
      const middle = this.yaw - YAWS[direction];
      const [left] = at(middle - span / 2, 0);
      const [right] = at(middle + span / 2, 0);
      const [, top] = at(middle, tall / 2);
      const [, bottom] = at(middle, -tall / 2);
      return { near: this.nearness(direction) * this.here, left, top, width: right - left, height: bottom - top };
    });
  }

  /** Draws one frame. Returns true while the nodes are still moving. */
  draw(seconds) {
    if (!this.box) return false;
    /* One last empty frame is enough once every node has settled on the grid. */
    const empty = this.apart > 0.995;
    if (empty && this.empty) return false;
    this.empty = empty;
    this.pose();
    if (this.pointer) this.aim();
    const moving = this.springs.step(seconds);
    if (moving) {
      this.moving.needsUpdate = true;
      this.stirred.needsUpdate = true;
    }
    this.uniforms.time.value = seconds;
    this.uniforms.apart.value = this.apart;
    /* Faces between scattered nodes would cover the whole canvas many times over, so they are not drawn at all. */
    for (const mesh of this.solid) mesh.visible = this.apart < 0.24;
    for (const material of this.rings) material.opacity = this.here;
    this.haze.copy(this.dusk).multiplyScalar(this.here);
    this.uniforms.middle.value = CENTER.clone().applyMatrix4(this.camera.matrixWorldInverse).x;
    this.spins.forEach(({ mesh, speed }) => (mesh.rotation.y = seconds * speed * 2));
    for (const { mesh, direction } of this.names) {
      const near = this.nearness(direction);
      mesh.material.opacity = near * this.here;
      mesh.material.color.copy(LIGHT).lerp(new THREE.Color(1, 1, 1), near);
    }
    this.composer.render();
    /* The names go on after the bloom, so their edges stay sharp. */
    this.renderer.autoClear = false;
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.plates, this.camera);
    this.renderer.autoClear = true;
    return moving;
  }
}
