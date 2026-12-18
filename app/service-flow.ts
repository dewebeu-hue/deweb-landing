// The canvas and the real links share a curve so their positions agree at any size.
const tau = Math.PI * 2;
export const pathHeight = (x: number) => .58 + .115 * Math.cos((x - .5) * tau / .74);

export function connectFlow(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  const hero = canvas.closest("section");
  const nav = canvas.parentElement;
  if (!context || !hero || !nav) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0, height = 0, frame = 0, last = 0;
  let visible = false, started = 0, signalStart = 0, signalFrom = .5;
  let x = .5, y = .5, intensity = 0, targetX = x, targetY = y, strength = 0;
  const ctx = context;
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const bell = (v: number) => Math.exp(-v * v);

  function render(now: number) {
    frame = 0;
    if (!visible || !width || !height || document.hidden) return;
    if (!started) started = now;
    const reduced = motion.matches;
    const ease = 1 - Math.exp(-Math.min(60, now - last) / 85);
    last = now;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    intensity += (strength - intensity) * ease;
    const intro = reduced ? 0 : 1 - clamp((now - started) / 2700);
    const pulse = reduced || !signalStart ? 1 : clamp((now - signalStart) / 740);
    const signal = signalFrom + (.5 - signalFrom) * (1 - (1 - pulse) ** 2);
    const power = reduced ? 0 : intensity;
    const mobile = width < 700;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    const columns = Math.max(1, Math.min(290, Math.round(width / (mobile ? 4 : 5.2))));
    const rows = mobile ? 24 : 34;
    const phase = intro * intro * 2.8;
    const points = [];
    // Project a twisting surface in vertical slices. The central line stays pinned
    // under the links, while the outer fibres bend towards the pointer.
    for (let i = 0; i <= columns; i++) {
      const t = i / columns;
      const edge = Math.abs(t - .5) * 2;
      const near = bell((t - x) * 6) * power;
      const lift = (.53 - y) * near;
      const angle = t * tau * 1.65 + phase + near * 1.15;
      const spread = (.11 + .29 * edge ** 1.5) * (mobile ? .78 : 1);
      const flash = pulse < 1 ? bell((t - signal) * 18) * Math.sin(Math.PI * pulse) : 0;
      points.push({
        px: t * width,
        shift: width * .055 * Math.sin(Math.PI * t) * Math.sin(t * tau * 1.35 - phase + near),
        py: pathHeight(t) * height,
        depth: (Math.sin(angle + .48) * spread + lift * .26) * height,
        bend: (Math.cos(t * tau * 2.18 - phase + near) * spread * .78 - edge * .12 - lift * .28) * height,
        light: near * .5 + flash,
      });
    }

    // Closely spaced strokes make the folds bright without a blur filter per particle.
    for (let j = -rows; j <= rows; j++) {
      const v = j / rows;
      const side = Math.abs(v);
      const dots = j % 4 !== 0;
      const fade = 1 - side ** 2;
      const size = (mobile ? 1.24 : 1.65) * (1.24 - side * .56);
      ctx.beginPath();
      for (const point of points) {
        const px = point.px + point.shift * v;
        const py = point.py + point.depth * v + point.bend * v * v;
        if (dots) ctx.rect(px, py, size, size);
        else ctx.lineTo(px, py);
      }
      if (dots) {
        ctx.fillStyle = v < 0 ? "rgba(54,111,255," + .64 * fade + ")" : "rgba(98,134,255," + .72 * fade + ")";
        ctx.fill();
      } else {
        ctx.lineWidth = j === 0 ? 1.35 : .8;
        ctx.strokeStyle = j === 0 ? "#7daeff" : "rgba(48,103,255," + .49 * fade + ")";
        ctx.stroke();
      }
    }
    for (const point of points) {
      if (point.light < .03) continue;
      ctx.fillStyle = "rgba(102,170,255," + Math.min(.95, point.light) + ")";
      ctx.beginPath();
      ctx.arc(point.px, point.py, 1 + point.light * 3.5, 0, tau);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    const moving = Math.abs(strength - intensity) > .002 ||
      (power > .002 && Math.abs(x - targetX) + Math.abs(y - targetY) > .002);
    if (!reduced && (moving || intro > 0 || pulse < 1)) request();
  }

  function request() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, width > 1000 ? 1.5 : 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    request();
  }
  function point(event: PointerEvent) {
    if (motion.matches || !visible) return;
    const bounds = canvas.getBoundingClientRect();
    targetX = clamp((event.clientX - bounds.left) / width);
    targetY = clamp((event.clientY - bounds.top) / height);
    strength = 1;
    if (event.pointerType === "touch" && event.type === "pointerdown") {
      signalFrom = targetX;
      signalStart = performance.now();
    }
    request();
  }
  function activate(event: Event) {
    const link = event.target instanceof Element && event.target.closest("a");
    if (!link || motion.matches) return;
    if (event instanceof PointerEvent && event.relatedTarget instanceof Node && link.contains(event.relatedTarget)) return;
    signalFrom = targetX = link.offsetLeft / width;
    targetY = link.offsetTop / height;
    signalStart = performance.now();
    strength = 1;
    request();
  }
  function rest() {
    strength = 0;
    if (!motion.matches) request();
  }
  function visibility() {
    if (visible && !document.hidden) request();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibility();
  });
  const sizes = new ResizeObserver(resize);
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  observer.observe(canvas);
  sizes.observe(canvas);
  hero.addEventListener("pointermove", point, options);
  hero.addEventListener("pointerdown", point, options);
  hero.addEventListener("pointerleave", rest, options);
  hero.addEventListener("pointercancel", rest, options);
  nav.addEventListener("pointerover", activate, options);
  nav.addEventListener("focusin", activate, options);
  nav.addEventListener("focusout", rest, options);
  document.addEventListener("visibilitychange", visibility, options);
  motion.addEventListener("change", () => {
    strength = intensity = signalStart = 0;
    request();
  }, options);
  return () => {
    controller.abort();
    observer.disconnect();
    sizes.disconnect();
    cancelAnimationFrame(frame);
  };
}
