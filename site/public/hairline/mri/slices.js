/**
 * Slices: an MRI volume split into eight thin axial plates, each carrying the
 * outline of the brain at that level and its midline. A tumor mask sits on
 * the three middle slices. The slice under the pointer slides out of the
 * stack, the plates above it rise to let it go, and its mask takes the bright
 * stroke. At rest the largest mask is half drawn out. The slider is how far.
 */
const {
  Cam, clamp, facing, fillet, fit, poly, proj, prism, put, rings, seg, solid,
  tdone, tset, tval, tween, unproj, disposer, mk, pointer, register,
} = HL;

const N = 8, X0 = 0, X1 = 96, Y0 = 0, Y1 = 112, R = 10, T = 2.4, PITCH = 7, OPEN = 9, STEP = 40;
const CX = 48, CY = 56, RX = 34, RY = 44, DMAX = 80, RI = 4, REST_SLIDE = 0.5, REST_RISE = 0.45;
// the tumor, slice by slice: centre offset from the brain's centre, and radius
const MASK = { 3: [15, 12, 6], 4: [16, 13, 10], 5: [17, 15, 6.5] };
const JIT = [1, 0.82, 1.08, 0.9, 1.04, 0.8, 0.97];
const z0 = (i) => i * PITCH;

/** The brain's outline at slice i: an egg, smaller towards the top and bottom of the volume. */
function brain(i) {
  const s = Math.sqrt(1 - ((i - 3.5) / 4.6) ** 2), pts = [];
  for (let k = 0; k < 40; k++) {
    const t = (k / 40) * Math.PI * 2;
    pts.push([CX + RX * s * Math.cos(t) * (1 + 0.07 * Math.sin(t)), CY + RY * s * Math.sin(t)]);
  }
  return { pts, ry: RY * s };
}

/** The mask on slice i, a rounded irregular blob, or null where the slice holds none. */
function mask(i) {
  const m = MASK[i];
  if (!m) return null;
  const pts = JIT.map((j, k) => {
    const t = (k / JIT.length) * Math.PI * 2 + i;
    return [CX + m[0] + m[2] * j * Math.cos(t), CY + m[1] + m[2] * j * Math.sin(t)];
  });
  return fillet(pts, JIT.map(() => m[2] * 0.45));
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let D = value, act = -1;

  // Fitted to the extreme pose: a slice slid out by the slider's far end, the upper plates risen.
  const C = Cam(45, 0.5, 1.5);
  const top = z0(N - 1) + T + OPEN;
  fit(C, [[X0, Y0, top], [X1, Y1, 0], [X1, Y0, top], [X0, Y1, 0], [X1 + DMAX, Y1, 0], [X1 + DMAX, Y0, top], [X0 + DMAX, Y1, 0]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const plates = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g), b = brain(i), m = mask(i);
    plates.push({
      s: solid(grp),
      outline: mk("path", { class: "nf" }, grp),
      mid: mk("path", { class: "nf lo" }, grp),
      mask: m && mk("path", { class: "nf lo" }, grp),
      b, m, slide: tween(i === RI ? REST_SLIDE : 0), rise: tween(i > RI ? REST_RISE : 0), last: "",
    });
  }

  function draw(i, sl, ri) {
    const p = plates[i], key = sl + "|" + ri + "|" + D;
    if (key === p.last) return;
    p.last = key;
    const dx = sl * D, z = z0(i) + ri * OPEN, zt = z + T;
    const [a, b] = rings(X0 + dx, Y0, X1 + dx, Y1, R, 1.4);
    put(p.s, prism(P, front, a, b, z, zt));
    p.outline.setAttribute("d", poly(p.b.pts.map(([x, y]) => P(x + dx, y, zt))));
    p.mid.setAttribute("d", seg(P(CX + dx, CY - p.b.ry * 0.86, zt), P(CX + dx, CY + p.b.ry * 0.92, zt)));
    if (p.m) p.mask.setAttribute("d", poly(p.m.map(([x, y]) => P(x + dx, y, zt))));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    plates.forEach((p, i) => {
      draw(i, tval(p.slide, now), tval(p.rise, now));
      if (!tdone(p.slide, now) || !tdone(p.rise, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  // Hit areas from the rest pose: the stack's height on screen split into N bands, bottom slice lowest.
  const ys = [];
  for (const z of [0, z0(N - 1) + T]) for (const [x, y] of [[X0, Y0], [X1, Y0], [X0, Y1], [X1, Y1]]) ys.push(P(x, y, z)[1]);
  const yTop = Math.min(...ys), yBot = Math.max(...ys), M = 4;
  const inside = (w, dx) => w[0] > X0 + dx - M && w[0] < X1 + dx + M && w[1] > Y0 - M && w[1] < Y1 + M;
  /** The slice under the point: on the resting stack, its band; off it, the chosen slice's target pose keeps it. */
  function hit([x, y]) {
    let on = false;
    for (let i = 0; i < N && !on; i++) on = inside(unproj(C, x, y, z0(i) + T), 0) || inside(unproj(C, x, y, z0(i)), 0);
    if (on) return clamp(Math.floor(((yBot - y) / (yBot - yTop)) * N), 0, N - 1);
    const k = act >= 0 ? act : RI, dx = (act >= 0 ? 1 : REST_SLIDE) * D;
    return inside(unproj(C, x, y, z0(k) + T), dx) ? k : -1;
  }

  const mark = (a) => plates.forEach((p, i) => {
    const on = a < 0 ? i === RI : i === a;
    p.s.sil.classList.toggle("hi", a >= 0 && on);
    if (p.mask) { p.mask.classList.toggle("hi", on); p.mask.classList.toggle("lo", !on); }
  });
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    plates.forEach((p, i) => {
      const delay = Math.abs(i - from) * STEP;
      tset(p.slide, a < 0 ? (i === RI ? REST_SLIDE : 0) : i === a ? 1 : 0, now, delay);
      tset(p.rise, a < 0 ? (i > RI ? REST_RISE : 0) : i > a ? 1 : 0, now, delay);
    });
    mark(a);
    read.textContent = a < 0 ? "rest" : "slice " + (a + 1) + " of " + N;
    B.wake();
  }
  mark(-1);
  B.wake();

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { D = clamp(v, 0, DMAX); B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "slices",
  means: "An MRI volume split into axial slices: the one you point at slides out, and its tumor mask lights up.",
  rules: [1, 2, 4, 5],
  range: [44, 62, 80],
  tour: [[130, 206], [130, 163], [130, 118], null],
  mount,
});
