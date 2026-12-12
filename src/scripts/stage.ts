import {
  ACESFilmicToneMapping,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  BufferAttribute,
  Color,
  LineBasicMaterial,
  LineSegments,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  WebGLRenderer,
  Shape,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { baseScreen, buildPhone, clamp01, easeOutCubic, lerp, roundedShape, rr, screenGeometry, smooth, text } from './scene';

export type Kind = 'laptop' | 'cards' | 'stack' | 'chat' | 'saas' | 'agent' | 'salesforce';

export interface Stage {
  setProgress(p: number): void;
  setRunning(on: boolean): void;
  /** Dev helper: jump to a state and render one frame (works in background tabs). */
  snap(p: number): void;
  /** Dev helper: render a transparent PNG of the object at a fixed size. */
  capture(w: number, h: number, p?: number, lay?: Partial<Layout>): string;
  destroy(): void;
}

export interface Layout { x: number; y: number; s: number }
export interface Built {
  root: Group;
  update(p: number, t: number): void;
  wide: Layout;
  narrow: Layout;
  still: Layout & { p: number };
}

export interface Ctx {
  renderer: WebGLRenderer;
  disposables: { dispose(): void }[];
  geos: BufferGeometry[];
  mats: (MeshPhysicalMaterial | MeshBasicMaterial)[];
  textures: CanvasTexture[];
  aniso: number;
}

const geo = <T extends BufferGeometry>(c: Ctx, g: T) => (c.geos.push(g), g);
const mat = <T extends MeshPhysicalMaterial | MeshBasicMaterial>(c: Ctx, m: T) => (c.mats.push(m), m);
const flat = (c: Ctx, map: CanvasTexture, transparent = false) => mat(c, new MeshBasicMaterial({ map, transparent, toneMapped: false }));

function tex(c: Ctx, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d')!, w, h);
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = c.aniso;
  c.textures.push(t);
  return t;
}

function wrap(g: CanvasRenderingContext2D, str: string, maxW: number) {
  const words = str.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (g.measureText(next).width > maxW && line) { lines.push(line); line = w; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// ============================================================================
// Laptop (software development): lid opens on scroll, code editor on screen
// ============================================================================
function drawEditor(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#1e1e1e'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2c2c2e'; g.fillRect(0, 0, w, 46);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { g.beginPath(); g.arc(28 + i * 26, 23, 7, 0, Math.PI * 2); g.fillStyle = col; g.fill(); });
  text(g, 'sync-call.ts', w / 2, 30, 17, '#98989d', 500, 'center');
  g.fillStyle = '#252527'; g.fillRect(0, 46, 250, h - 46 - 30);
  text(g, 'EXPLORER', 24, 86, 13, '#8e8e93', 600);
  ['sync-call.ts', 'presign.ts', 'upload.ts', 'crm.ts', 'types.ts'].forEach((f, i) => {
    if (i === 0) { g.fillStyle = '#37373d'; g.fillRect(0, 104, 250, 34); }
    text(g, f, 44, 128 + i * 34, 17, i === 0 ? '#fff' : '#b0b0b5', 400);
  });
  g.fillStyle = '#2a2a2c'; g.fillRect(250, 46, w - 250, 38);
  text(g, 'sync-call.ts', 280, 71, 16, '#fff', 500);
  const K = '#ff7ab2', F = '#4fc1ff', S = '#fc6a5d', C = '#7f8c98', T = '#e6e6e6';
  const lines: [string, string][][] = [
    [['export async function ', K], ['syncCall', F], ['(call: Call) {', T]],
    [['  const ', K], ['url = ', T], ['await ', K], ['presign', F], ['(call.id);', T]],
    [['  await ', K], ['upload', F], ['(call.audio, url);', T]],
    [['  await ', K], ['crm.', T], ['log', F], ['({', T]],
    [['    lead: ', T], ['call.leadId', T], [',', T]],
    [['    recording: ', T], ['url', T], [',', T]],
    [['    agent: ', T], ["'Priya S.'", S], [',', T]],
    [['    seconds: ', T], ['call.duration', T], [',', T]],
    [['  });', T]],
    [['  // visible to managers in seconds', C]],
    [['}', T]],
  ];
  g.font = "500 22px ui-monospace, Menlo, monospace";
  lines.forEach((ln, i) => {
    const y = 130 + i * 38;
    text(g, String(i + 1), 296, y, 18, '#5a5a5e', 400, 'right');
    let x = 324;
    g.font = "500 22px ui-monospace, Menlo, monospace";
    for (const [s, col] of ln) { g.fillStyle = col; g.textAlign = 'left'; g.fillText(s, x, y); x += g.measureText(s).width; }
  });
  g.fillStyle = '#227e0d'; g.fillRect(0, h - 30, w, 30);
  text(g, 'main', 16, h - 10, 14, '#fff', 500);
  text(g, 'TypeScript', w - 16, h - 10, 14, '#fff', 500, 'right');
}

function drawKeys(g: CanvasRenderingContext2D, w: number, h: number) {
  g.clearRect(0, 0, w, h);
  const cols = 14, rows = 5, gap = 8, kw = (w - gap * (cols + 1)) / cols, kh = 66;
  for (let r = 0; r < rows; r++) for (let cI = 0; cI < cols; cI++) {
    rr(g, gap + cI * (kw + gap), 12 + r * (kh + gap), kw, kh, 9); g.fillStyle = '#18181b'; g.fill();
  }
  rr(g, w / 2 - 210, h - 150, 420, 128, 14); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; g.stroke();
}

export function buildLaptop(c: Ctx): Built {
  const root = new Group();
  const metal = mat(c, new MeshPhysicalMaterial({ color: '#c9cace', metalness: 0.85, roughness: 0.33, clearcoat: 0.15 }));
  const base = new Mesh(geo(c, new RoundedBoxGeometry(4.8, 0.14, 3.2, 5, 0.06)), metal);
  base.position.y = -0.07;
  root.add(base);

  const keys = new Mesh(geo(c, new PlaneGeometry(4.4, 2.2)), flat(c, tex(c, 1100, 550, drawKeys), true));
  keys.rotation.x = -Math.PI / 2;
  keys.position.set(0, 0.002, 0.02);
  root.add(keys);

  const hinge = new Group();
  hinge.position.set(0, 0, -1.6);
  root.add(hinge);
  const lid = new Mesh(geo(c, new RoundedBoxGeometry(4.8, 0.1, 3.2, 5, 0.045)), metal);
  lid.position.set(0, 0.052, 1.6);
  hinge.add(lid);

  const bezel = new Mesh(geo(c, screenGeometry(4.66, 3.06, 0.1)), mat(c, new MeshBasicMaterial({ color: 0x000000, toneMapped: false })));
  bezel.rotation.x = Math.PI / 2;
  bezel.position.set(0, -0.002, 1.6);
  hinge.add(bezel);
  const screen = new Mesh(geo(c, screenGeometry(4.5, 2.9, 0.06)), flat(c, tex(c, 1160, 748, drawEditor)));
  screen.rotation.x = Math.PI / 2;
  screen.position.set(0, -0.004, 1.6);
  hinge.add(screen);

  return {
    root,
    update(p) {
      const open = smooth(clamp01(p / 0.7));
      hinge.rotation.x = -lerp(0, 1.85, open);
      root.rotation.y = lerp(0.6, -0.32, smooth(p));
      root.rotation.x = lerp(0.34, 0.1, smooth(clamp01(p / 0.6)));
    },
    wide: { x: 3.0, y: -1.05, s: 0.86 },
    narrow: { x: 0, y: -1.8, s: 0.68 },
    still: { x: 0, y: -1.2, s: 0.95, p: 0.75 },
  };
}

// ============================================================================
// Cards (SEO & digital marketing): search result, traffic, keywords
// ============================================================================

/** A thin white card with a drawn face, used for floating UI panels. */
function makeCard(c: Ctx, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, tw: number, th: number) {
  const g = new Group();
  const body = new Mesh(geo(c, new ExtrudeGeometry(roundedShape(w - 0.04, h - 0.04, 0.2), { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 24 })), mat(c, new MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: 0.4 })));
  body.geometry.translate(0, 0, -0.02);
  g.add(body);
  const face = new Mesh(geo(c, screenGeometry(w - 0.1, h - 0.1, 0.17)), flat(c, tex(c, tw, th, draw)));
  face.position.z = 0.042;
  g.add(face);
  return g;
}

const CARD_W = 3.4, CARD_H = 2.2, TW = 1020, TH = 660;

function drawSerp(g: CanvasRenderingContext2D) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, TW, TH);
  rr(g, 40, 40, 940, 76, 38); g.fillStyle = '#f2f2f4'; g.fill();
  g.strokeStyle = '#6e6e73'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.arc(90, 76, 13, 0, Math.PI * 2); g.moveTo(100, 87); g.lineTo(112, 99); g.stroke();
  text(g, 'accounting software for small business', 132, 90, 29, '#6e6e73', 400);
  rr(g, 40, 148, 940, 214, 26); g.fillStyle = '#f3faf0'; g.fill(); g.strokeStyle = '#227e0d'; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.arc(92, 206, 22, 0, Math.PI * 2); g.fillStyle = '#1d1d1f'; g.fill();
  text(g, '1', 92, 216, 26, '#fff', 600, 'center');
  text(g, 'yourbusiness.com', 136, 200, 23, '#6e6e73', 400);
  text(g, 'Accounting software built for small teams', 136, 246, 34, '#1c700b', 600);
  g.font = '400 25px system-ui, sans-serif';
  wrap(g, 'Send invoices, track expenses and file taxes without a spreadsheet.', 800).forEach((l, i) => text(g, l, 136, 292 + i * 34, 25, '#6e6e73', 400));
  g.globalAlpha = 0.5;
  [['2', 'competitor-one.com', 'Best accounting tools compared', 398], ['3', 'competitor-two.com', 'Small business finance guide', 510]].forEach(([n, u, t, y]) => {
    g.beginPath(); g.arc(92, (y as number) + 30, 20, 0, Math.PI * 2); g.fillStyle = '#6e6e73'; g.fill();
    text(g, n as string, 92, (y as number) + 39, 23, '#fff', 600, 'center');
    text(g, u as string, 136, (y as number) + 24, 22, '#6e6e73', 400);
    text(g, t as string, 136, (y as number) + 64, 30, '#1c700b', 600);
  });
  g.globalAlpha = 1;
}

function drawChart(g: CanvasRenderingContext2D) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, TW, TH);
  text(g, 'Organic traffic', 52, 84, 38, '#1d1d1f', 600);
  text(g, 'Last six months', 52, 124, 24, '#6e6e73', 400);
  const x0 = 60, x1 = 960, y0 = 170, y1 = 540;
  g.strokeStyle = '#ececf0'; g.lineWidth = 2;
  for (let i = 0; i < 4; i++) { const y = y0 + ((y1 - y0) / 3) * i; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].forEach((m, i) => text(g, m, x0 + ((x1 - x0) / 5) * i, 592, 22, '#8e8e93', 400, 'center'));
  const pts = [0.1, 0.18, 0.3, 0.42, 0.6, 0.9].map((v, i) => [x0 + ((x1 - x0) / 5) * i, y1 - v * (y1 - y0)]);
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i - 1], [cx, cy] = pts[i]; g.bezierCurveTo((px + cx) / 2, py, (px + cx) / 2, cy, cx, cy); } };
  path(); g.lineTo(x1, y1); g.lineTo(x0, y1); g.closePath();
  const grad = g.createLinearGradient(0, y0, 0, y1); grad.addColorStop(0, 'rgba(34,126,13,.28)'); grad.addColorStop(1, 'rgba(34,126,13,0)');
  g.fillStyle = grad; g.fill();
  path(); g.strokeStyle = '#227e0d'; g.lineWidth = 8; g.lineCap = 'round'; g.stroke();
  const [ex, ey] = pts[pts.length - 1];
  g.beginPath(); g.arc(ex, ey, 15, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 7; g.stroke();
  rr(g, ex - 150, ey - 30, 118, 50, 25); g.fillStyle = '#1d1d1f'; g.fill();
  text(g, 'Page one', ex - 91, ey + 4, 23, '#fff', 600, 'center');
}

function drawKeywords(g: CanvasRenderingContext2D) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, TW, TH);
  text(g, 'Keywords', 52, 84, 38, '#1d1d1f', 600);
  const rows: [string, string][] = [['accounting software', '1'], ['invoice app for small business', '2'], ['gst billing software', '3'], ['expense tracker', '4']];
  rows.forEach(([k, n], i) => {
    const y = 130 + i * 118;
    rr(g, 40, y, 940, 96, 22); g.fillStyle = '#f5f5f7'; g.fill();
    text(g, k, 76, y + 60, 31, '#1d1d1f', 500);
    rr(g, 840, y + 22, 100, 52, 26); g.fillStyle = i === 0 ? '#227e0d' : '#e8e8ed'; g.fill();
    text(g, `#${n}`, 890, y + 58, 27, i === 0 ? '#fff' : '#1d1d1f', 600, 'center');
    g.fillStyle = '#30d158'; g.beginPath(); g.moveTo(800, y + 60); g.lineTo(814, y + 34); g.lineTo(828, y + 60); g.closePath(); g.fill();
  });
}

export function buildCards(c: Ctx): Built {
  const root = new Group();
  const bodyMat = mat(c, new MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: 0.4 }));
  const cards: Group[] = [drawSerp, drawChart, drawKeywords].map((draw) => {
    const g = new Group();
    const body = new Mesh(geo(c, new ExtrudeGeometry(roundedShape(CARD_W - 0.04, CARD_H - 0.04, 0.2), { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 24 })), bodyMat);
    body.geometry.translate(0, 0, -0.02);
    g.add(body);
    const face = new Mesh(geo(c, screenGeometry(CARD_W - 0.1, CARD_H - 0.1, 0.17)), flat(c, tex(c, TW, TH, draw)));
    face.position.z = 0.042;
    g.add(face);
    root.add(g);
    return g;
  });
  const P0 = [[-0.5, 0.75, 0.9], [0, 0, 0], [0.5, -0.75, -0.9]];
  const P1 = [[-1.6, 1.2, 0.5], [1.5, 0.15, 0], [-0.9, -1.4, -0.5]];
  const RY0 = [-0.45, -0.45, -0.45], RY1 = [0.2, -0.22, 0.12];

  return {
    root,
    update(p, t) {
      const e = smooth(clamp01(p / 0.9));
      cards.forEach((card, i) => {
        card.position.set(lerp(P0[i][0], P1[i][0], e), lerp(P0[i][1], P1[i][1], e) + Math.sin(t * 0.9 + i * 1.7) * 0.05, lerp(P0[i][2], P1[i][2], e));
        card.rotation.y = lerp(RY0[i], RY1[i], e);
        card.rotation.x = lerp(0.06, 0, e);
      });
    },
    wide: { x: 3.2, y: 0, s: 0.78 },
    narrow: { x: 0, y: -1.4, s: 0.52 },
    still: { x: 0, y: 0, s: 0.9, p: 1 },
  };
}

// ============================================================================
// Stack (cloud & AWS): chip-style layers that explode apart on scroll
// ============================================================================
function drawSlab(label: string, accent: boolean) {
  return (g: CanvasRenderingContext2D, w: number, h: number) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = accent ? 'rgba(255,255,255,.35)' : 'rgba(29,29,31,.14)'; g.lineWidth = 3;
    for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(i * (w / 10), 40); g.lineTo(i * (w / 10), h - 40); g.moveTo(40, i * (h / 10)); g.lineTo(w - 40, i * (h / 10)); g.stroke(); }
    rr(g, 40, 40, w - 80, h - 80, 46); g.stroke();
    rr(g, w / 2 - 190, h / 2 - 62, 380, 124, 30); g.fillStyle = accent ? 'rgba(255,255,255,.18)' : '#fff'; g.fill();
    text(g, label, w / 2, h / 2 + 22, 62, accent ? '#fff' : '#1d1d1f', 600, 'center');
  };
}

function buildStack(c: Ctx): Built {
  const root = new Group();
  const labels: [string, boolean][] = [['Network', false], ['Storage', false], ['Database', false], ['App', true]];
  const slabs = labels.map(([label, accent]) => {
    const m = mat(c, new MeshPhysicalMaterial({ color: accent ? '#227e0d' : '#f2f2f4', metalness: accent ? 0.1 : 0.2, roughness: 0.35, clearcoat: 0.3 }));
    const g = new Group();
    g.add(new Mesh(geo(c, new RoundedBoxGeometry(3.6, 0.24, 3.6, 6, 0.11)), m));
    const top = new Mesh(geo(c, new PlaneGeometry(3.4, 3.4)), flat(c, tex(c, 700, 700, drawSlab(label, accent)), true));
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.123;
    g.add(top);
    root.add(g);
    return g;
  });
  return {
    root,
    update(p, t) {
      const gap = lerp(0.3, 1.3, smooth(clamp01(p / 0.85)));
      slabs.forEach((s, i) => { s.position.y = (i - 1.5) * gap + Math.sin(t * 0.9 + i) * 0.02; });
      root.rotation.x = lerp(0.6, 0.95, smooth(p));
      root.rotation.y = lerp(0.3, 0.75, smooth(p));
    },
    wide: { x: 3.0, y: 0, s: 0.78 },
    narrow: { x: 0, y: -1.5, s: 0.5 },
    still: { x: 0, y: 0, s: 0.85, p: 0.9 },
  };
}

// ============================================================================
// Chat phone (WhatsApp messaging)
// ============================================================================
function bubble(g: CanvasRenderingContext2D, x: number, y: number, w: number, lines: string[], out: boolean) {
  const h = 30 + lines.length * 36;
  rr(g, x, y, w, h, 26); g.fillStyle = out ? '#2a9210' : '#2a2a2e'; g.fill();
  lines.forEach((l, i) => text(g, l, x + 24, y + 46 + i * 36, 26, '#fff', 400));
  return h;
}

function chatHeader(g: CanvasRenderingContext2D) {
  baseScreen(g);
  g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, 110, 540, 96);
  g.beginPath(); g.arc(72, 158, 30, 0, Math.PI * 2); g.fillStyle = '#f5f5f7'; g.fill();
  text(g, 'S', 72, 170, 32, '#1d1d1f', 600, 'center');
  text(g, 'Sunrise Bakery', 118, 154, 30, '#fff', 600);
  text(g, 'Business account', 118, 186, 21, '#98989d', 400);
}

const chat1 = (g: CanvasRenderingContext2D) => { chatHeader(g); const h = bubble(g, 34, 250, 400, ['Hi Anita, your order', '1042 is out for delivery', 'today.'], false); text(g, '10:02', 34, 250 + h + 32, 20, '#8e8e93', 400); };
const chat2 = (g: CanvasRenderingContext2D) => {
  chatHeader(g); bubble(g, 34, 250, 400, ['Hi Anita, your order', '1042 is out for delivery', 'today.'], false);
  ['Track order', 'Change time'].forEach((b, i) => { const x = 34 + i * 200; rr(g, x, 470, 184, 56, 28); g.strokeStyle = '#5dd435'; g.lineWidth = 3; g.stroke(); text(g, b, x + 92, 506, 22, '#5dd435', 500, 'center'); });
  bubble(g, 130, 570, 376, ['Thanks! Can it come', 'after 5 pm?'], true);
};
const chat3 = (g: CanvasRenderingContext2D) => {
  chatHeader(g); bubble(g, 34, 250, 400, ['Hi Anita, your order', '1042 is out for delivery', 'today.'], false);
  bubble(g, 130, 400, 376, ['Thanks! Can it come', 'after 5 pm?'], true);
  bubble(g, 34, 540, 420, ['Done. New window is', '5 to 7 pm.'], false);
  rr(g, 34, 760, 300, 54, 27); g.fillStyle = 'rgba(48,209,88,.18)'; g.fill();
  g.beginPath(); g.arc(68, 787, 8, 0, Math.PI * 2); g.fillStyle = '#30d158'; g.fill();
  text(g, 'Logged in your CRM', 90, 795, 22, '#30d158', 500);
};

function buildChat(c: Ctx): Built {
  const { phone, screenMat, textures } = buildPhone(c.renderer, [chat1, chat2, chat3], c.geos, c.mats);
  textures.forEach((t) => c.textures.push(t));
  let shown = 0;
  return {
    root: phone,
    update(p) {
      const idx = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (idx !== shown) { shown = idx; screenMat.map = textures[idx]; }
      phone.rotation.y = lerp(-0.5, 0.35, smooth(p));
      phone.rotation.x = 0.04;
    },
    wide: { x: 2.4, y: 0, s: 1 },
    narrow: { x: 0, y: -1.3, s: 0.7 },
    still: { x: 0, y: 0, s: 0.95, p: 1 },
  };
}


// ============================================================================
// SaaS: a studio display showing an app dashboard, with panels that pop out
// ============================================================================
function drawDashboard(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f5f5f7'; g.fillRect(0, 0, 250, h);
  rr(g, 30, 34, 44, 44, 12); g.fillStyle = '#227e0d'; g.fill();
  text(g, 'YourApp', 90, 66, 28, '#1d1d1f', 600);
  ['Overview', 'Customers', 'Billing', 'Reports', 'Settings'].forEach((n, i) => {
    const y = 130 + i * 62;
    if (i === 0) { rr(g, 18, y - 6, 214, 50, 14); g.fillStyle = 'rgba(34,126,13,.12)'; g.fill(); }
    g.beginPath(); g.arc(50, y + 19, 9, 0, Math.PI * 2); g.fillStyle = i === 0 ? '#227e0d' : '#c7c7cc'; g.fill();
    text(g, n, 78, y + 28, 24, i === 0 ? '#227e0d' : '#424245', i === 0 ? 600 : 400);
  });
  text(g, 'Overview', 290, 78, 38, '#1d1d1f', 600);
  rr(g, w - 520, 36, 340, 56, 28); g.fillStyle = '#f2f2f4'; g.fill();
  text(g, 'Search', w - 480, 72, 22, '#8e8e93', 400);
  g.beginPath(); g.arc(w - 120, 64, 28, 0, Math.PI * 2); g.fillStyle = '#ff9f0a'; g.fill();
  text(g, 'P', w - 120, 74, 26, '#fff', 600, 'center');
  const kpis: [string, string, string][] = [['Active users', '12,480', '+12%'], ['Monthly revenue', '$48.2k', '+8%'], ['Trial conversions', '24%', '+3%']];
  kpis.forEach(([label, val, d], i) => {
    const x = 290 + i * 366;
    rr(g, x, 120, 340, 150, 24); g.fillStyle = '#f5f5f7'; g.fill();
    text(g, label, x + 26, 164, 21, '#6e6e73', 400);
    text(g, val, x + 26, 224, 52, '#1d1d1f', 600);
    text(g, d, x + 314, 224, 22, '#30d158', 600, 'right');
  });
  rr(g, 290, 296, 1064, 330, 26); g.fillStyle = '#f5f5f7'; g.fill();
  text(g, 'Active users', 322, 346, 26, '#1d1d1f', 600);
  const pts = [0.3, 0.4, 0.36, 0.52, 0.6, 0.58, 0.74, 0.84].map((v, i) => [322 + i * (1000 / 7), 590 - v * 210]);
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i - 1], [cx, cy] = pts[i]; g.bezierCurveTo((px + cx) / 2, py, (px + cx) / 2, cy, cx, cy); } };
  path(); g.lineTo(pts[7][0], 600); g.lineTo(pts[0][0], 600); g.closePath();
  const grad = g.createLinearGradient(0, 380, 0, 600); grad.addColorStop(0, 'rgba(34,126,13,.3)'); grad.addColorStop(1, 'rgba(34,126,13,0)');
  g.fillStyle = grad; g.fill();
  path(); g.strokeStyle = '#227e0d'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke();
  text(g, 'Recent signups', 290, 682, 26, '#1d1d1f', 600);
  [['Anita M.', 'Pro', 'Active'], ['Ravi K.', 'Team', 'Trial'], ['Sunrise Bakery', 'Pro', 'Active']].forEach(([n, plan, st], i) => {
    const y = 700 + i * 56;
    g.fillStyle = '#ececf0'; g.fillRect(290, y, 1064, 1.5);
    text(g, n, 300, y + 38, 22, '#1d1d1f', 500);
    text(g, plan, 820, y + 38, 22, '#6e6e73', 400);
    rr(g, 1200, y + 8, 130, 40, 20); g.fillStyle = st === 'Active' ? 'rgba(48,209,88,.18)' : 'rgba(255,159,10,.2)'; g.fill();
    text(g, st, 1265, y + 36, 20, st === 'Active' ? '#1a9b3c' : '#b36b00', 600, 'center');
  });
}

function drawBilling(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  text(g, 'Billing', 44, 72, 34, '#6e6e73', 500);
  text(g, 'Pro', 44, 170, 76, '#1d1d1f', 600);
  text(g, '$49 / month', 44, 224, 30, '#6e6e73', 400);
  g.fillStyle = '#ececf0'; g.fillRect(44, 262, w - 88, 2);
  text(g, 'Next invoice on Oct 1', 44, 314, 26, '#6e6e73', 400);
  rr(g, 44, 340, 250, 62, 31); g.fillStyle = '#227e0d'; g.fill();
  text(g, 'Manage plan', 169, 381, 26, '#fff', 600, 'center');
}

function drawTeam(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  text(g, 'Team', 44, 72, 34, '#6e6e73', 500);
  [['Priya S.', 'Admin', '#227e0d'], ['Ravi K.', 'Editor', '#ff9f0a'], ['Anita M.', 'Viewer', '#30d158']].forEach(([n, r, col], i) => {
    const y = 120 + i * 92;
    g.beginPath(); g.arc(80, y + 34, 30, 0, Math.PI * 2); g.fillStyle = col; g.fill();
    text(g, n[0], 80, y + 46, 30, '#fff', 600, 'center');
    text(g, n, 130, y + 30, 30, '#1d1d1f', 600);
    text(g, r, 130, y + 62, 22, '#6e6e73', 400);
  });
}

function drawUsage(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  text(g, 'API usage', 44, 72, 34, '#6e6e73', 500);
  const cx = w / 2, cy = 254, r = 112;
  g.lineWidth = 28; g.lineCap = 'round';
  g.strokeStyle = '#ececf0'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#227e0d'; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.72); g.stroke();
  text(g, '72%', cx, cy + 20, 62, '#1d1d1f', 600, 'center');
  text(g, 'of monthly limit', cx, 402, 24, '#6e6e73', 400, 'center');
}

/**
 * Shared "studio display on a stand" rig: a monitor showing a main screen, with a set of
 * cards that pop out in front of it as scroll/hold progress increases. Used by both the SaaS
 * dashboard and the Salesforce pipeline, so the same proven geometry carries different content.
 */
function buildDisplayRig(
  c: Ctx,
  mainDraw: (g: CanvasRenderingContext2D, w: number, h: number) => void,
  panelDraws: [(g: CanvasRenderingContext2D, w: number, h: number) => void, [number, number, number], [number, number, number], number][],
): Built {
  const root = new Group();
  const metal = mat(c, new MeshPhysicalMaterial({ color: '#c9cace', metalness: 0.85, roughness: 0.33, clearcoat: 0.15 }));
  const display = new Group();
  display.position.y = 0.4;
  root.add(display);
  display.add(new Mesh(geo(c, new RoundedBoxGeometry(5.7, 3.6, 0.16, 6, 0.07)), metal));
  const bezel = new Mesh(geo(c, screenGeometry(5.56, 3.46, 0.06)), mat(c, new MeshBasicMaterial({ color: 0x000000, toneMapped: false })));
  bezel.position.z = 0.081;
  display.add(bezel);
  const screen = new Mesh(geo(c, screenGeometry(5.4, 3.3, 0.04)), flat(c, tex(c, 1400, 855, mainDraw)));
  screen.position.z = 0.083;
  display.add(screen);
  const neck = new Mesh(geo(c, new RoundedBoxGeometry(0.8, 1.6, 0.12, 4, 0.05)), metal);
  neck.position.set(0, -2.05, -0.12);
  root.add(neck);
  const foot = new Mesh(geo(c, new RoundedBoxGeometry(2.2, 0.08, 1.3, 4, 0.035)), metal);
  foot.position.set(0, -2.86, 0.05);
  root.add(foot);

  const panels = panelDraws.map(([draw, from, to, ry]) => ({ g: makeCard(c, 2.2, 1.43, draw, 660, 430), from, to, ry }));
  panels.forEach((p) => { p.g.position.set(p.from[0], p.from[1] + 0.4, p.from[2]); display.add(p.g); });

  return {
    root,
    update(a, t) {
      const e = smooth(clamp01(a / 0.9));
      display.rotation.y = lerp(-0.42, 0.2, smooth(a));
      display.rotation.x = 0.03;
      panels.forEach((p, i) => {
        p.g.position.set(lerp(p.from[0], p.to[0], e), lerp(p.from[1], p.to[1], e) + 0.4 + Math.sin(t * 0.9 + i * 2) * 0.04 * e, lerp(p.from[2], p.to[2], e));
        p.g.rotation.y = p.ry * e;
        p.g.visible = e > 0.03;
        p.g.scale.setScalar(lerp(0.3, 1, e));
      });
    },
    wide: { x: 2.9, y: 0.1, s: 0.72 },
    narrow: { x: 0, y: -1.4, s: 0.48 },
    still: { x: 0, y: 0, s: 0.95, p: 1 },
  };
}

export function buildSaas(c: Ctx): Built {
  return buildDisplayRig(c, drawDashboard, [
    [drawBilling, [-1.4, -0.7, 0.2], [-3.05, -1.05, 1.5], 0.3],
    [drawTeam, [1.6, 0.7, 0.2], [3.1, 1.05, 1.15], -0.28],
    [drawUsage, [1.4, -0.9, 0.2], [2.5, -1.85, 1.9], -0.2],
  ]);
}

// ============================================================================
// Salesforce implementation: the same studio display, showing a pipeline board
// instead of a SaaS dashboard, with migration, automation and adoption panels.
// ============================================================================
function drawPipeline(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f5f5f7'; g.fillRect(0, 0, 250, h);
  rr(g, 30, 34, 44, 44, 12); g.fillStyle = '#227e0d'; g.fill();
  text(g, 'YourCRM', 90, 66, 28, '#1d1d1f', 600);
  ['Opportunities', 'Accounts', 'Leads', 'Reports', 'Settings'].forEach((n, i) => {
    const y = 130 + i * 62;
    if (i === 0) { rr(g, 18, y - 6, 214, 50, 14); g.fillStyle = 'rgba(34,126,13,.12)'; g.fill(); }
    g.beginPath(); g.arc(50, y + 19, 9, 0, Math.PI * 2); g.fillStyle = i === 0 ? '#227e0d' : '#c7c7cc'; g.fill();
    text(g, n, 78, y + 28, 22, i === 0 ? '#227e0d' : '#424245', i === 0 ? 600 : 400);
  });
  text(g, 'Opportunities', 290, 78, 38, '#1d1d1f', 600);
  rr(g, w - 520, 36, 340, 56, 28); g.fillStyle = '#f2f2f4'; g.fill();
  text(g, 'Search', w - 480, 72, 22, '#8e8e93', 400);
  g.beginPath(); g.arc(w - 120, 64, 28, 0, Math.PI * 2); g.fillStyle = '#ff9f0a'; g.fill();
  text(g, 'P', w - 120, 74, 26, '#fff', 600, 'center');
  const kpis: [string, string, string][] = [['Open pipeline', '$482k', '+14%'], ['Win rate', '38%', '+5%'], ['Avg. deal size', '$12.4k', '+2%']];
  kpis.forEach(([label, val, d], i) => {
    const x = 290 + i * 366;
    rr(g, x, 120, 340, 150, 24); g.fillStyle = '#f5f5f7'; g.fill();
    text(g, label, x + 26, 164, 21, '#6e6e73', 400);
    text(g, val, x + 26, 224, 52, '#1d1d1f', 600);
    text(g, d, x + 314, 224, 22, '#30d158', 600, 'right');
  });
  const cols: [string, [string, string][]][] = [
    ['Qualification', [['Grandeur Homes', '$18k'], ['Seagreen Log.', '$9k']]],
    ['Proposal', [['Om Shakthy', '$24k']]],
    ['Negotiation', [['Gsquare Tech.', '$31k']]],
    ['Closed Won', [['ICICI Bank', '$52k']]],
  ];
  const colW = 1064 / cols.length - 18;
  cols.forEach(([label, deals], i) => {
    const x = 290 + i * (colW + 18);
    text(g, label, x, 322, 22, '#6e6e73', 600);
    g.fillStyle = '#ececf0'; g.fillRect(x, 334, colW, 3);
    deals.forEach(([name, val], j) => {
      const y = 356 + j * 112;
      rr(g, x, y, colW, 92, 16); g.fillStyle = '#f5f5f7'; g.fill();
      text(g, name, x + 20, y + 38, 22, '#1d1d1f', 600);
      text(g, val, x + 20, y + 70, 26, '#227e0d', 600);
    });
  });
}

function drawMigration(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  text(g, 'Data migration', 44, 72, 34, '#6e6e73', 500);
  text(g, 'Complete', 44, 170, 58, '#1d1d1f', 600);
  text(g, '12,480 records migrated', 44, 220, 27, '#6e6e73', 400);
  g.fillStyle = '#ececf0'; g.fillRect(44, 254, w - 88, 2);
  ['Leads', 'Accounts', 'Deal history'].forEach((label, i) => {
    const y = 300 + i * 54;
    g.beginPath(); g.arc(60, y, 9, 0, Math.PI * 2); g.fillStyle = '#30d158'; g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(55, y); g.lineTo(59, y + 4); g.lineTo(66, y - 5); g.stroke();
    text(g, label, 84, y + 8, 25, '#1d1d1f', 500);
  });
}

function drawAutomationFlow(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  text(g, 'Automation', 44, 72, 34, '#6e6e73', 500);
  const steps = ['New lead', 'Auto-assign', 'Notify owner'];
  const bw = 170, bh = 70, y = 190, gap = (w - 88 - bw * steps.length) / (steps.length - 1);
  steps.forEach((label, i) => {
    const x = 44 + i * (bw + gap);
    rr(g, x, y, bw, bh, 16); g.fillStyle = i === 0 ? '#227e0d' : '#f5f5f7'; g.fill();
    text(g, label, x + bw / 2, y + bh / 2 + 8, 21, i === 0 ? '#fff' : '#1d1d1f', 600, 'center');
    if (i < steps.length - 1) {
      g.strokeStyle = '#c7c7cc'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x + bw, y + bh / 2); g.lineTo(x + bw + gap - 14, y + bh / 2); g.stroke();
      g.beginPath(); g.moveTo(x + bw + gap - 22, y + bh / 2 - 8); g.lineTo(x + bw + gap - 8, y + bh / 2); g.lineTo(x + bw + gap - 22, y + bh / 2 + 8); g.stroke();
    }
  });
  text(g, 'Built with Salesforce Flow, easy for any admin to change', 44, 340, 24, '#8e8e93', 400);
}

function drawAdoption(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  text(g, 'Team adoption', 44, 72, 34, '#6e6e73', 500);
  const cx = w / 2, cy = 254, r = 112;
  g.lineWidth = 28; g.lineCap = 'round';
  g.strokeStyle = '#ececf0'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#227e0d'; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.96); g.stroke();
  text(g, '96%', cx, cy + 20, 62, '#1d1d1f', 600, 'center');
  text(g, 'of the team active weekly', cx, 402, 24, '#6e6e73', 400, 'center');
}

/**
 * Salesforce's own object: a core crystal mounted on a stand, not a dressed-up cylinder.
 * A quiet dark base and stand lead the eye to one bright thing — a faceted gem with a
 * glowing core, slowly turning — matching how every other object on this site spends its
 * boldness in one place (the agent's visor, the laptop's lit screen), not spread thin.
 */
// A cloud silhouette built the same way a thought-bubble is drawn by hand: a cluster of
// overlapping circles, traced as a single outer outline (not separate shapes), so the result
// is one continuous bumpy-but-connected form with no seams between the bumps.
function cloudOutline(): Shape {
  const circles: [number, number, number][] = [
    [0, 0.3, 0.75],
    [-1.0, 0.0, 0.55],
    [1.02, -0.02, 0.53],
    [-0.8, -0.32, 0.55],
    [0.82, -0.34, 0.53],
    [0, -0.42, 0.6],
  ];
  const ox = 0, oy = -0.15; // sample origin, roughly central to the cluster
  const N = 140;
  const pts: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const theta = (i / N) * Math.PI * 2;
    const dx = Math.cos(theta), dy = Math.sin(theta);
    let best = 0;
    for (const [cx, cy, r] of circles) {
      const relX = ox - cx, relY = oy - cy;
      const b = 2 * (dx * relX + dy * relY);
      const cc = relX * relX + relY * relY - r * r;
      const disc = b * b - 4 * cc;
      if (disc < 0) continue;
      const tFar = (-b + Math.sqrt(disc)) / 2;
      if (tFar > best) best = tFar;
    }
    pts.push([ox + dx * best, oy + dy * best]);
  }
  const shape = new Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  return shape;
}

export function buildSalesforce(c: Ctx): Built {
  const root = new Group();
  const hub = new Group();
  root.add(hub);

  // A real cloud — Salesforce runs on one, and "the cloud" is the generic, decades-old
  // computing shape, not any one company's property. Built the same way the laptop body and
  // the orbiting cards are: a flat 2D silhouette, extruded with a heavy bevel for a soft,
  // rounded "pillow" edge, the one solid-shape technique this whole site already relies on.
  const cloudGeo = new ExtrudeGeometry(cloudOutline(), { depth: 0.55, bevelEnabled: true, bevelThickness: 0.24, bevelSize: 0.24, bevelSegments: 10, curveSegments: 32 });
  cloudGeo.translate(0, 0, -0.275);
  const cloudMat = mat(c, new MeshPhysicalMaterial({ color: '#4da3e0', metalness: 0, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35 }));
  const cloud = new Mesh(geo(c, cloudGeo), cloudMat);
  hub.add(cloud);

  // The signature detail: a soft glowing disc pulsing beneath the cloud, standing in for a
  // physical stand (a floating cloud doesn't sit on a plinth) while still grounding it in frame.
  const haloMat = flat(c, tex(c, 256, 256, (g, w, h) => {
    const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grad.addColorStop(0, 'rgba(34,126,13,0.55)');
    grad.addColorStop(0.55, 'rgba(34,126,13,0.22)');
    grad.addColorStop(1, 'rgba(34,126,13,0)');
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
  }), true);
  haloMat.toneMapped = false;
  const halo = new Mesh(geo(c, new PlaneGeometry(2.6, 2.6)), haloMat);
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = -1.4;
  hub.add(halo);

  // Synced records: small glowing spheres drifting down out of the cloud toward the halo,
  // looping — data flowing out of Salesforce into the boards it feeds.
  const dealMat = mat(c, new MeshBasicMaterial({ color: '#227e0d', toneMapped: false }));
  const deals = [0, 0.3, 0.6].map((phase) => {
    const d = new Mesh(geo(c, new SphereGeometry(0.06, 16, 16)), dealMat);
    hub.add(d);
    return { mesh: d, phase };
  });
  const dealTopY = -0.3, dealBotY = -1.32;

  // Each card gets its own quadrant, clear of the cloud's own silhouette (roughly
  // x: [-2.0, 2.1], y: [-1.1, 1.15] once scaled) so nothing physically overlaps it.
  const cardDefs: [ (g: CanvasRenderingContext2D, w: number, h: number) => void, number, number, [number, number, number], [number, number, number], number ][] = [
    [drawPipeline, 2.85, 1.73, [-0.4, -0.3, 0.3], [-2.75, -0.6, 1.4], 0.18],
    [drawMigration, 2.1, 1.37, [-0.8, 1.0, 0.2], [-2.9, 1.65, 0.75], 0.26],
    [drawAutomationFlow, 2.1, 1.37, [0.85, 1.05, 0.2], [2.95, 1.65, 0.75], -0.24],
    [drawAdoption, 2.1, 1.37, [0.6, -0.6, 0.2], [2.8, -1.5, 1.1], -0.16],
  ];
  const tw = (w: number) => (w === 2.85 ? 1400 : 660);
  const th = (w: number) => (w === 2.85 ? 855 : 430);
  const cards = cardDefs.map(([draw, w, h, from, to, ry]) => {
    const g = makeCard(c, w, h, draw, tw(w), th(w));
    g.position.set(from[0], from[1], from[2]);
    root.add(g);
    return { g, from, to, ry };
  });

  return {
    root,
    update(a, t) {
      const e = smooth(clamp01(a / 0.9));
      hub.rotation.y = lerp(-0.26, 0.3, smooth(a)) + Math.sin(t * 0.3) * 0.02;
      cloud.position.y = Math.sin(t * 0.5) * 0.05;
      haloMat.opacity = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.4));
      const speed = 0.3;
      deals.forEach(({ mesh, phase }) => {
        const u = (t * speed + phase) % 1; // 0 leaving the cloud, 1 reaching the halo
        const ang = phase * Math.PI * 2 + t * 0.4;
        const r = lerp(0.3, 0.75, u);
        mesh.position.set(Math.cos(ang) * r, lerp(dealTopY, dealBotY, u), Math.sin(ang) * r * 0.7);
        mesh.scale.setScalar(lerp(1, 0.4, u));
      });
      cards.forEach((p, i) => {
        p.g.position.set(
          lerp(p.from[0], p.to[0], e),
          lerp(p.from[1], p.to[1], e) + Math.sin(t * 0.9 + i * 2) * 0.04 * e,
          lerp(p.from[2], p.to[2], e),
        );
        p.g.rotation.y = p.ry * e;
        p.g.visible = e > 0.03;
        p.g.scale.setScalar(lerp(0.3, 1, e));
      });
    },
    wide: { x: 2.9, y: 0.1, s: 0.72 },
    narrow: { x: 0, y: -1.4, s: 0.48 },
    still: { x: 0, y: 0, s: 0.95, p: 1 },
  };
}


// ============================================================================
// Agent (AI agents & process automation): a glowing core, built as a real
// physical object (like the laptop, cards and phone) rather than a flat screen,
// built as real parts, like the laptop or the phone elsewhere, not a screen or a diagram.
// ============================================================================
export function buildAgent(c: Ctx): Built {
  const root = new Group();
  const hub = new Group();
  hub.position.y = 0.3;
  hub.scale.setScalar(1.45); // the head itself is bigger; the background network below keeps its own, unscaled size
  root.add(hub);

  // A small robot head: a smooth dome, a two-tone jaw plate, a dark visor with a brow trim, and a neck
  // collar with rivets, like EVE or Amazon Astro, not a cube with two dots glued on. No cards, no screen:
  // the head itself is the whole object, so it carries more built-in detail than before.
  const shell = mat(c, new MeshPhysicalMaterial({ color: '#f1f3f6', metalness: 0.22, roughness: 0.26, clearcoat: 0.55, clearcoatRoughness: 0.15 }));
  const trim = mat(c, new MeshPhysicalMaterial({ color: '#c9cace', metalness: 0.85, roughness: 0.3, clearcoat: 0.25 }));
  const jawShell = mat(c, new MeshPhysicalMaterial({ color: '#dde2e8', metalness: 0.25, roughness: 0.3, clearcoat: 0.4 }));
  const glow = mat(c, new MeshBasicMaterial({ color: '#227e0d', toneMapped: false }));

  const head = new Group();
  hub.add(head);
  const skull = new Mesh(geo(c, new SphereGeometry(0.95, 48, 36)), shell);
  skull.scale.set(1, 1.04, 0.92); // taller and slightly flatter front-to-back, so it reads as a head, not a ball
  head.add(skull);

  // A second, two-tone plate across the lower face, like a visor housing bolted onto the skull.
  const jawGeo = geo(c, new SphereGeometry(0.88, 40, 30));
  jawGeo.scale(1, 0.56, 0.86);
  const jaw = new Mesh(jawGeo, jawShell);
  jaw.position.set(0, -0.32, 0.12);
  head.add(jaw);

  // A dark glass visor set into the jaw plate: the one detail that makes this read as a robot's face.
  const visorGeo = geo(c, new SphereGeometry(1, 32, 20));
  visorGeo.scale(0.62, 0.27, 0.12);
  const visor = new Mesh(visorGeo, mat(c, new MeshPhysicalMaterial({ color: '#17181c', metalness: 0.35, roughness: 0.18, clearcoat: 0.75, clearcoatRoughness: 0.08 })));
  visor.position.set(0, 0.02, 0.92);
  head.add(visor);

  // A thin metal brow trim above the visor.
  const browGeo = geo(c, new SphereGeometry(1, 28, 10));
  browGeo.scale(0.66, 0.05, 0.14);
  const brow = new Mesh(browGeo, trim);
  brow.position.set(0, 0.24, 0.9);
  head.add(brow);

  // Eyes: bright, unlit "LEDs" set into the visor, so they actually glow instead of just looking like shaded marbles.
  const eyeGeo = geo(c, new SphereGeometry(0.12, 20, 20));
  eyeGeo.scale(1, 1, 0.5);
  const eyeL = new Mesh(eyeGeo, glow);
  eyeL.position.set(-0.33, 0.03, 1.0);
  head.add(eyeL);
  const eyeR = new Mesh(eyeGeo, glow);
  eyeR.position.set(0.33, 0.03, 1.0);
  head.add(eyeR);

  const rod = new Mesh(geo(c, new CylinderGeometry(0.025, 0.035, 0.42, 10)), trim);
  rod.position.set(0, 1.03, 0);
  head.add(rod);
  const tip = new Mesh(geo(c, new SphereGeometry(0.1, 18, 18)), glow);
  tip.position.set(0, 1.26, 0);
  head.add(tip);

  const earGeo = geo(c, new SphereGeometry(0.25, 20, 20));
  earGeo.scale(0.32, 1, 1);
  const earL = new Mesh(earGeo, shell);
  earL.position.set(-0.96, 0, 0);
  head.add(earL);
  const earR = new Mesh(earGeo, shell);
  earR.position.set(0.96, 0, 0);
  head.add(earR);

  // A neck collar, so it reads as a head built to sit on something, not a ball cut off at random, with
  // three small rivets for the kind of detail a real enclosure would actually have.
  const collar = new Mesh(geo(c, new CylinderGeometry(0.52, 0.58, 0.22, 28)), trim);
  collar.position.set(0, -0.95, 0);
  head.add(collar);
  const boltGeo = geo(c, new SphereGeometry(0.045, 12, 12));
  [-0.4, 0, 0.4].forEach((x) => {
    const bolt = new Mesh(boltGeo, trim);
    bolt.position.set(x, -0.95, 0.56);
    head.add(bolt);
  });

  return {
    root,
    update(a, t) {
      const sa = smooth(a);
      // Starts tilted down as if reading, rises to look forward once it has decided, with a gentle idle sway.
      head.rotation.x = lerp(0.22, -0.08, sa);
      head.rotation.y = lerp(-0.32, 0.26, sa) + Math.sin(t * 0.6) * 0.04;
      const pulse = 1 + Math.sin(t * 1.8) * 0.07;
      eyeL.scale.setScalar(pulse);
      eyeR.scale.setScalar(pulse);
      tip.scale.setScalar(1 + Math.sin(t * 2.6) * 0.14);
    },
    wide: { x: 2.9, y: 0.1, s: 0.72 },
    narrow: { x: 0, y: -1.4, s: 0.48 },
    still: { x: 0, y: 0, s: 0.95, p: 1 },
  };
}

// ============================================================================
// Abstract network: a neural net, a DNA helix or a node mesh behind each object
// ============================================================================
type V3 = [number, number, number];
export type NetKind = 'neural' | 'helix' | 'mesh';
export interface NetStyle { kind: NetKind; color: string; seed: number }

export const NETS: Record<string, NetStyle> = {
  saas: { kind: 'neural', color: '#227e0d', seed: 3 },
  cards: { kind: 'helix', color: '#2a9d4f', seed: 5 },
  laptop: { kind: 'mesh', color: '#e8952a', seed: 7 },
  core: { kind: 'mesh', color: '#7a6cf0', seed: 11 },
  chat: { kind: 'mesh', color: '#2a9d4f', seed: 13 },
  stack: { kind: 'neural', color: '#227e0d', seed: 17 },
  agent: { kind: 'neural', color: '#227e0d', seed: 19 },
  salesforce: { kind: 'neural', color: '#227e0d', seed: 23 },
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function layout(kind: NetKind, seed: number): { nodes: V3[]; edges: [number, number][]; drift: number } {
  const r = rng(seed);
  const nodes: V3[] = [];
  const edges: [number, number][] = [];
  if (kind === 'neural') {
    const layers = [4, 6, 7, 6, 4];
    const ids: number[][] = [];
    layers.forEach((n, li) => {
      ids.push([]);
      for (let i = 0; i < n; i++) {
        const y = (i - (n - 1) / 2) * (5.2 / Math.max(n - 1, 1)) * 0.95;
        nodes.push([(li - 2) * 1.75, y + (r() - 0.5) * 0.25, (r() - 0.5) * 1.4]);
        ids[li].push(nodes.length - 1);
      }
    });
    for (let li = 0; li < layers.length - 1; li++) for (const a of ids[li]) for (const b of ids[li + 1]) edges.push([a, b]);
    return { nodes, edges, drift: 0.05 };
  }
  if (kind === 'helix') {
    const n = 44, turns = 2.4, height = 7.2, rad = 1.15;
    for (let s2 = 0; s2 < 2; s2++) for (let i = 0; i < n; i++) {
      const u = i / (n - 1), ang = u * turns * Math.PI * 2 + s2 * Math.PI;
      nodes.push([Math.cos(ang) * rad, (u - 0.5) * height, Math.sin(ang) * rad]);
    }
    for (let s2 = 0; s2 < 2; s2++) for (let i = 0; i < n - 1; i++) edges.push([s2 * n + i, s2 * n + i + 1]);
    for (let i = 1; i < n - 1; i += 2) edges.push([i, n + i]);
    return { nodes, edges, drift: 0 };
  }
  // mesh: nodes in an ellipsoid, linked to their nearest neighbours
  const count = 64;
  while (nodes.length < count) {
    const p: V3 = [(r() * 2 - 1) * 3.6, (r() * 2 - 1) * 2.7, (r() * 2 - 1) * 1.6];
    if ((p[0] / 3.6) ** 2 + (p[1] / 2.7) ** 2 + (p[2] / 1.6) ** 2 <= 1) nodes.push(p);
  }
  const seen = new Set<string>();
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }))
      .filter((o) => o.j !== i && o.d < 1.9)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3)
      .forEach(({ j }) => { const k = i < j ? `${i}-${j}` : `${j}-${i}`; if (!seen.has(k)) { seen.add(k); edges.push([i, j]); } });
  });
  return { nodes, edges, drift: 0.12 };
}

let dotTexture: CanvasTexture | null = null;
function dot(): CanvasTexture {
  if (dotTexture) return dotTexture;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(255,255,255,.95)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  dotTexture = new CanvasTexture(cv);
  return dotTexture;
}

export function makeNetwork(c: Ctx, style: NetStyle, opts: { scale?: number; z?: number } = {}) {
  const { nodes, edges, drift } = layout(style.kind, style.seed);
  const r = rng(style.seed * 31);
  const group = new Group();

  const linePos = new Float32Array(edges.length * 6);
  const lineGeo = geo(c, new BufferGeometry());
  lineGeo.setAttribute('position', new BufferAttribute(linePos, 3));
  const lineMat = new LineBasicMaterial({ color: style.color, transparent: true, opacity: style.kind === 'neural' ? 0.2 : 0.32, depthWrite: false });
  const lines = new LineSegments(lineGeo, lineMat);
  c.disposables.push(lineMat);

  const nodePos = new Float32Array(nodes.length * 3);
  const nodeGeo = geo(c, new BufferGeometry());
  nodeGeo.setAttribute('position', new BufferAttribute(nodePos, 3));
  const pointMat = new PointsMaterial({ color: style.color, map: dot(), size: 0.13, transparent: true, opacity: 0.75, depthWrite: false, sizeAttenuation: true });
  const points = new Points(nodeGeo, pointMat);
  c.disposables.push(pointMat);

  // bright signal dots that travel along the connections
  const PULSES = 7;
  const pulsePos = new Float32Array(PULSES * 3);
  const pulseGeo = geo(c, new BufferGeometry());
  pulseGeo.setAttribute('position', new BufferAttribute(pulsePos, 3));
  const pulseMat = new PointsMaterial({ color: style.color, map: dot(), size: 0.26, transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true });
  const pulseMesh = new Points(pulseGeo, pulseMat);
  c.disposables.push(pulseMat);
  const pulses = Array.from({ length: PULSES }, () => ({ e: Math.floor(r() * edges.length), u: r(), speed: 0.35 + r() * 0.4 }));

  const spin = new Group();
  spin.add(lines, points, pulseMesh);
  group.add(spin);
  const cur: V3[] = nodes.map((n) => [...n] as V3);
  const phase = nodes.map(() => [r() * 6.28, r() * 6.28, r() * 6.28]);

  function update(t: number, dt: number) {
    nodes.forEach((n, i) => {
      cur[i][0] = n[0] + Math.sin(t * 0.5 + phase[i][0]) * drift;
      cur[i][1] = n[1] + Math.sin(t * 0.6 + phase[i][1]) * drift;
      cur[i][2] = n[2] + Math.sin(t * 0.4 + phase[i][2]) * drift;
      nodePos.set(cur[i], i * 3);
    });
    edges.forEach(([a, b], k) => { linePos.set(cur[a], k * 6); linePos.set(cur[b], k * 6 + 3); });
    pulses.forEach((p, i) => {
      p.u += p.speed * dt;
      if (p.u >= 1) { p.u = 0; p.e = Math.floor(r() * edges.length); }
      const [a, b] = edges[p.e];
      for (let k = 0; k < 3; k++) pulsePos[i * 3 + k] = cur[a][k] + (cur[b][k] - cur[a][k]) * p.u;
    });
    (lineGeo.attributes.position as BufferAttribute).needsUpdate = true;
    (nodeGeo.attributes.position as BufferAttribute).needsUpdate = true;
    (pulseGeo.attributes.position as BufferAttribute).needsUpdate = true;
    if (style.kind === 'helix') spin.rotation.y = t * 0.35;
    else if (style.kind === 'mesh') spin.rotation.y = Math.sin(t * 0.12) * 0.35;
  }
  update(0, 0);
  if (style.kind === 'helix') group.rotation.z = 0.55;
  group.scale.setScalar(opts.scale ?? 1);
  group.position.z = opts.z ?? -1.6;
  const setColor = (col: Color) => { lineMat.color.copy(col); pointMat.color.copy(col); pulseMat.color.copy(col); };
  return { group, update, setColor };
}

const builders: Record<Kind, (c: Ctx) => Built> = { laptop: buildLaptop, cards: buildCards, stack: buildStack, chat: buildChat, saas: buildSaas, agent: buildAgent, salesforce: buildSalesforce };

// ============================================================================
export function makeCtx(renderer: WebGLRenderer): Ctx {
  return { renderer, disposables: [], geos: [], mats: [], textures: [], aniso: Math.min(8, renderer.capabilities.getMaxAnisotropy()) };
}

export async function mountStage(canvas: HTMLCanvasElement, kind: Kind): Promise<Stage | null> {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.5 : 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
  scene.environment = env;
  scene.environmentIntensity = 0.95;
  const key = new DirectionalLight(0xffffff, 1.1);
  key.position.set(-3, 5, 6);
  scene.add(key);

  const camera = new PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0.8, 10);
  camera.lookAt(0, 0, 0);

  const ctx: Ctx = { renderer, disposables: [], geos: [], mats: [], textures: [], aniso: Math.min(8, renderer.capabilities.getMaxAnisotropy()) };
  // Split into two ticks (object, then background network) so this never shows up as one long task,
  // even when requestIdleCallback has to run it eagerly (its 2500ms timeout, or a device that lacks it).
  const built = builders[kind](ctx);
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
  const holder = new Group();
  holder.add(built.root);
  const orbit = makeNetwork(ctx, NETS[kind]);
  holder.add(orbit.group);
  scene.add(holder);

  let prog = 0, progT = 0, px = 0, py = 0, tx = 0, ty = 0;
  let layout: Layout = built.wide;
  let raf = 0, running = false, wanted = false, born = -1, lastW = 0, lastT = 0;

  function resize() {
    const w = innerWidth, h = innerHeight;
    if (w === lastW && Math.abs(h - canvas.clientHeight) < 140) return;
    lastW = w;
    const cw = canvas.clientWidth || w, ch = canvas.clientHeight || h;
    renderer.setSize(cw, ch, false);
    camera.aspect = cw / ch;
    camera.updateProjectionMatrix();
    layout = cw / ch > 1.2 ? built.wide : built.narrow;
  }
  const onPointer = (e: PointerEvent) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; };

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const t = now / 1000;
    const dtFrame = Math.min(0.05, t - lastT);
    lastT = t;
    if (born === -1) born = t;
    const intro = 1 - easeOutCubic(clamp01((t - born) / 1.4));
    prog += (progT - prog) * 0.08;
    px += (tx - px) * 0.05;
    py += (ty - py) * 0.05;
    holder.position.set(layout.x, layout.y - intro * 1.4, 0);
    holder.scale.setScalar(layout.s);
    holder.rotation.y = px * 0.1;
    holder.rotation.x = py * 0.05;
    built.update(prog, t);
    orbit.update(t, dtFrame);
    renderer.render(scene, camera);
  }

  function sync() {
    const on = wanted && !document.hidden;
    if (on === running) return;
    running = on;
    if (on) raf = requestAnimationFrame(frame);
    else cancelAnimationFrame(raf);
  }

  resize();
  addEventListener('resize', resize, { passive: true });
  addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', sync);

  return {
    setProgress: (p) => { progT = p; },
    setRunning: (on) => { wanted = on; sync(); },
    snap(p) {
      prog = progT = p; born = -100;
      frame(performance.now());
      cancelAnimationFrame(raf); running = false;
    },
    capture(w, h, p, lay) {
      const prevRatio = renderer.getPixelRatio();
      orbit.group.visible = false;
      renderer.setPixelRatio(1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const st = { ...built.still, ...lay };
      prog = progT = p ?? st.p; born = -100;
      holder.position.set(st.x, st.y, 0);
      holder.scale.setScalar(st.s);
      holder.rotation.set(0, 0, 0);
      built.update(prog, 0);
      renderer.render(scene, camera);
      const url = canvas.toDataURL('image/png');
      orbit.group.visible = true;
      renderer.setPixelRatio(prevRatio);
      lastW = 0;
      resize();
      return url;
    },
    destroy() {
      wanted = false; sync();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', sync);
      ctx.geos.forEach((g) => g.dispose());
      ctx.mats.forEach((m) => m.dispose());
      ctx.disposables.forEach((d) => d.dispose());
      ctx.textures.forEach((t) => t.dispose());
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
