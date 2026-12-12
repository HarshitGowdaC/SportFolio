const size = 448;
const solidCore = 0.43;
let maskPromise;

function smoothstep(start, end, value) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

async function createInkMask() {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const image = ctx.createImageData(size, size);
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const x = (column + 0.5) / (size / 2) - 1;
      const y = (row + 0.5) / (size / 2) - 1;
      const radius = Math.hypot(x, y);
      const pixel = (row * size + column) * 4;
      if (radius <= solidCore) {
        image.data[pixel + 3] = 255;
        continue;
      }
      if (radius >= 1) continue;

      // Angular warping bends fine pigment filaments around the larger blooms.
      const angle = Math.atan2(y, x);
      const curl = angle + 0.13 * Math.sin(radius * 15 + angle * 5)
        + 0.045 * Math.sin(radius * 30 - angle * 9);
      const lobes = 0.075 * Math.sin(angle * 5 + 0.8) + 0.045 * Math.cos(angle * 9 - 0.4);
      const fingers = 0.105 * (0.5 + 0.5 * Math.sin(curl * 19)) ** 3;
      const fibers = 0.025 * Math.sin(curl * 53 + radius * 12);
      const marble = Math.sin(radius * 43 + Math.sin(curl * 14) * 2.6);
      const edge = 0.72 + lobes + fingers + fibers;
      const feather = 0.075 + 0.018 * Math.cos(angle * 17);
      const bleed = 1 - smoothstep(edge - feather, edge + feather * 0.7, radius);
      const pigment = bleed * (1 - 0.18 * marble ** 2 * (1 - bleed));
      const fade = 1 - smoothstep(0.92, 0.995, radius);
      const core = 1 - smoothstep(solidCore, solidCore + 0.07, radius);
      image.data[pixel + 3] = Math.round(255 * Math.max(core, pigment * fade));
    }
  }
  ctx.putImageData(image, 0, 0);
  const mask = new Image();
  mask.src = canvas.toDataURL('image/png');
  await mask.decode();
  return mask.src;
}

export async function revealAppearance(button, apply) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || document.hidden || !document.startViewTransition
    || !CSS.supports('mask-image', 'url("mask.png")')) {
    apply();
    return;
  }

  maskPromise ??= createInkMask().catch(() => null);
  const mask = await maskPromise;
  if (!mask || motion.matches || document.hidden || !button.isConnected) {
    apply();
    return;
  }

  const root = document.documentElement;
  const bounds = button.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const farthest = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  // At the end, even the farthest corner is inside the opaque part of the mask.
  const properties = {
    '--sf-ink-radius': Math.ceil(farthest / solidCore) + 4 + 'px',
    '--sf-ink-x': x + 'px',
    '--sf-ink-y': y + 'px',
    '--sf-ink-mask': 'url("' + mask + '")',
  };
  for (const [key, value] of Object.entries(properties)) root.style.setProperty(key, value);
  root.setAttribute('data-ink-transition', '');
  try {
    const transition = document.startViewTransition(apply);
    // A skipped snapshot still runs the update callback.
    await Promise.allSettled([transition.ready, transition.finished]);
  } catch {
    apply();
  } finally {
    root.removeAttribute('data-ink-transition');
    for (const key of Object.keys(properties)) root.style.removeProperty(key);
  }
}
