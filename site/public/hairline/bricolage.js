/**
 * Bricolage: a rounded tray holding the three things people combine to track
 * fitness: a watch, a paper notebook and a phone. The item under the pointer
 * lifts and takes the bright stroke. The notebook slides out of the tray, and
 * the watch settles lower, dimmed by its height. The slider is the lift.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, proj, prism, put, ringAt, rings, rrect, run, seg, solid, spring, stepS,
  tdone, tset, tval, tween, unproj, disposer, mk, place, pointer, reflect, register,
} = HL;

const X0 = -4, X1 = 136, Y0 = -4, Y1 = 84, WH = 8, WR = 10, WT = 2.4, SLIDE = 20, STEP = 40;
// footprints at rest, then the rest-top height used by the hit test
const NB = { x0: 8, y0: 8, x1: 52, y1: 66, r: 3, h: 3.4 };
const PH = { x0: 64, y0: 12, x1: 88, y1: 64, r: 6, h: 2.6 };
const PUCK = { x0: 98, y0: 20, x1: 126, y1: 48, r: 14, h: 7 };
const STRAPS = [[105, 0, 119, 20], [105, 48, 119, 68]];
const ITEMS = ["notebook", "phone", "watch"], TOPS = [NB.h, PH.h, PUCK.h];
const HITS = [[NB.x0, NB.y0, NB.x1, NB.y1], [PH.x0, PH.y0, PH.x1, PH.y1], [98, 0, 126, 68]];

/** The tray, which never moves: `far` is painted before the items, `near` after them. */
function tray(P, front, outer, inner) {
  const far = [
    [poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), "sil"],
    [poly(ringAt(P, inner, WH)), "nf"],
    [open(ringAt(P, run(inner, (q) => !front(q)), 2.5)), "nf lo"],
  ];
  const LR = (a) => (a[0][0] <= a[a.length - 1][0] ? a : a.slice().reverse());
  const iF = LR(ringAt(P, run(inner, front), WH)), oT = LR(ringAt(P, run(outer, front), WH)), oB = LR(ringAt(P, run(outer, front), 0));
  const near = [
    [poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), "fo"],
    [open(oT), "nf lo"], [open(iF), "nf"], [open([oT[0], ...oB, oT[oT.length - 1]]), "nf sil"],
  ];
  return { far, near };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value, act = -1;

  // Fitted to the extreme pose: every item lifted by the slider's far end, the notebook slid out.
  const C = Cam(45, 0.5, 2.0);
  fit(C, [[X0, Y0, 0], [X1, Y1, -8], [X1, Y0, 0], [X0, Y1, 0], [NB.x0, NB.y1 + SLIDE, NB.h + 12], [PUCK.x1, PUCK.y0, PUCK.h + 12]], 200, 166);
  const P = proj(C), front = facing(C);
  const outer = rrect(X0, Y0, X1, Y1, WR, 6), inner = rrect(X0 + WT, Y0 + WT, X1 - WT, Y1 - WT, WR - WT, 6);
  const paths = tray(P, front, outer, inner);

  const g = mk("g", {}, svg);
  reflect(svg, g, P, front, outer, 0, 14);
  for (const [d, cls] of paths.far) mk("path", { d, class: cls }, g);

  const mkp = (cls) => mk("path", { class: cls }, g);
  const dots = (n, cls) => Array.from({ length: n }, () => mk("circle", { r: 1.05, class: cls }, g));
  const nb = { s: solid(g), spine: mkp("nf lo"), ring: dots(8, "dot off") };
  const ph = { s: solid(g), pill: mkp("nf lo"), cam: dots(1, "dot off") };
  const wa = { far: solid(g), s: solid(g), near: solid(g), dial: mkp("nf lo"), hole: dots(3, "dot off") };
  for (const [d, cls] of paths.near) mk("path", { d, class: cls }, g);
  // the notebook slides over the near wall, so it is painted after it
  g.append(nb.s.g, nb.spine, ...nb.ring);

  // per item: which one (tweens), and a spring for the pointer
  const T = ITEMS.map(() => ({ z: tween(0), slide: tween(0), low: tween(0) }));
  const aim = { x: spring(60, { eps: 0.02 }), y: spring(40, { eps: 0.02 }) };
  let last = "";

  function draw(now) {
    const v = T.map((t) => ({ z: tval(t.z, now) * lift, sl: tval(t.slide, now) * SLIDE, low: tval(t.low, now) }));
    const d = (i, c) => clamp((c === 0 ? aim.x.x - 60 : aim.y.x - 40) * 0.05, -2, 2) * (v[i].z / Math.max(lift, 1));
    const key = v.map((q) => q.z + "|" + q.sl + "|" + q.low).join() + aim.x.x + aim.y.x;
    if (key === last) return;
    last = key;
    // notebook
    const n1 = d(0, 0), dy = d(0, 1) + v[0].sl, nz = v[0].z, top = nz + NB.h;
    const [r1, r2] = rings(NB.x0 + n1, NB.y0 + dy, NB.x1 + n1, NB.y1 + dy, NB.r, 0.9);
    put(nb.s, prism(P, front, r1, r2, nz, top));
    nb.spine.setAttribute("d", seg(P(NB.x0 + 8 + n1, NB.y0 + 4 + dy, top), P(NB.x0 + 8 + n1, NB.y1 - 4 + dy, top)));
    nb.ring.forEach((el, k) => place(el, P(NB.x0 + 4 + n1, NB.y0 + 5 + k * 6.6 + dy, top)));
    // phone
    const px = d(1, 0), py = d(1, 1), pz = v[1].z, pt = pz + PH.h, pm = (PH.x0 + PH.x1) / 2 + px;
    const [p1, p2] = rings(PH.x0 + px, PH.y0 + py, PH.x1 + px, PH.y1 + py, PH.r, 1.2);
    put(ph.s, prism(P, front, p1, p2, pz, pt));
    ph.pill.setAttribute("d", seg(P(pm - 4, PH.y0 + 4 + py, pt), P(pm + 4, PH.y0 + 4 + py, pt)));
    place(ph.cam[0], P(pm + 7, PH.y0 + 4 + py, pt));
    // watch: the puck sinks when the notebook is out
    const wx = d(2, 0), wy = d(2, 1), wz = v[2].z, wh = PUCK.h * (1 - 0.5 * v[2].low), wt = wz + wh, sh = 1.8;
    const strap = (box, s) => { const [a, b] = rings(box[0] + wx, box[1] + wy, box[2] + wx, box[3] + wy, 3, 0.6); put(s, prism(P, front, a, b, wz, wz + sh)); };
    strap(STRAPS[0], wa.far); strap(STRAPS[1], wa.near);
    const [x0, y0, x1, y1] = [PUCK.x0 + wx, PUCK.y0 + wy, PUCK.x1 + wx, PUCK.y1 + wy], w1 = rrect(x0, y0, x1, y1, PUCK.r, 14), w2 = rrect(x0 + 1.4, y0 + 1.4, x1 - 1.4, y1 - 1.4, PUCK.r - 1.4, 14);
    put(wa.s, prism(P, front, w1, w2, wz, wt));
    wa.dial.setAttribute("d", open(ringAt(P, rrect(PUCK.x0 + 6 + wx, PUCK.y0 + 6 + wy, PUCK.x1 - 6 + wx, PUCK.y1 - 6 + wy, 8, 8), wt)));
    wa.hole.forEach((el, k) => place(el, P(112 + wx, 54 + k * 5 + wy, wz + sh)));
  }

  const B = register(stage, (dt, now) => {
    const m = stepS(aim.x, dt) | stepS(aim.y, dt);
    draw(now);
    return !!m || T.some((t) => !tdone(t.z, now) || !tdone(t.slide, now) || !tdone(t.low, now));
  });
  bag.add(B.unregister);

  /** Hit test on the rest poses only: each item's own rest top, never the lifted pose. */
  function hit([x, y]) {
    for (let i = 2; i >= 0; i--) {
      const [wx, wy] = unproj(C, x, y, TOPS[i]), b = HITS[i];
      if (wx > b[0] - 3 && wx < b[2] + 3 && wy > b[1] - 3 && wy < b[3] + 3) return i;
    }
    return -1;
  }
  const mark = (a) => {
    const on = (i) => (a < 0 ? i === 2 : i === a);
    nb.s.sil.classList.toggle("hi", on(0)); ph.s.sil.classList.toggle("hi", on(1));
    for (const s of [wa.far, wa.s, wa.near]) s.sil.classList.toggle("hi", on(2));
    nb.ring.forEach((el) => { el.classList.toggle("off", a !== 0); });
  };
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    T.forEach((t, i) => {
      const delay = Math.abs(i - from) * STEP;
      tset(t.z, a === i ? 1 : 0, now, delay);
      tset(t.slide, a === 0 && i === 0 ? 1 : 0, now, delay);
      tset(t.low, a === 0 && i === 2 ? 1 : 0, now, delay);
    });
    mark(a);
    read.textContent = a < 0 ? "rest" : ITEMS[a];
    B.wake();
  }
  mark(-1);
  last = ""; draw(performance.now());

  bag.add(pointer(stage, {
    move: (p) => { const w = unproj(C, p[0], p[1], 0); aim.x.t = clamp(w[0], 0, 120); aim.y.t = clamp(w[1], 0, 70); setActive(hit(p)); B.wake(); },
    leave: () => { aim.x.t = 60; aim.y.t = 40; setActive(-1); B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { lift = v; last = ""; B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "bricolage",
  means: "A tray holding a watch, a notebook and a phone: the one you touch lifts, and the notebook slides out while the watch settles.",
  rules: [1, 4, 5, 8],
  range: [4, 8, 12],
  tour: [[274, 175], [155, 125], [217, 160], null],
  mount,
});
