import type { Kind, Stage } from './stage';

const canvas = document.getElementById('stage') as HTMLCanvasElement | null;
const svc = document.getElementById('svc');
const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const nav = navigator as Navigator & { deviceMemory?: number };
const coarse = matchMedia('(pointer: coarse)').matches;
const query = new URLSearchParams(location.search);
const force = query.get('3d');
const modest = Boolean(conn?.saveData) || (nav.hardwareConcurrency ?? 8) <= 2 || (coarse && ((nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency ?? 8) <= 4));
const lowPower = force === 'on' ? false : force === 'off' ? true : modest;

async function boot() {
  if (reduce || lowPower || !canvas || !svc || !document.documentElement.classList.contains('svc-on')) return;
  const { mountStage } = await import('./stage');
  const stage: Stage | null = await mountStage(canvas, canvas.dataset.kind as Kind);
  if (!stage) {
    document.documentElement.classList.remove('svc-on');
    return;
  }
  if (import.meta.env.DEV) (window as unknown as { __stage: Stage }).__stage = stage;

  const onScroll = () => {
    const total = svc.offsetHeight - innerHeight;
    stage.setProgress(total > 0 ? clamp01(-svc.getBoundingClientRect().top / total) : 0);
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  new IntersectionObserver(([entry]) => stage.setRunning(entry.isIntersecting)).observe(svc);
  canvas.style.opacity = '1';
}

// Start only once the page has finished loading and the browser is idle, so building the 3D
// object (geometry, canvas textures, the background network) never competes with first paint.
const go = () => ('requestIdleCallback' in window ? requestIdleCallback(boot, { timeout: 2500 }) : setTimeout(boot, 800));
if (document.readyState === 'complete') go();
else addEventListener('load', go, { once: true });
