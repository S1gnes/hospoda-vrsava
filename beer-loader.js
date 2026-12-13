/*
  beer-loader.js - "pouring a beer" page loader for Hospoda a pivotéka Vršava.
  Usage: <script src="beer-loader.js"></script> right after <body>.
  The page must define CSS variables --paper --ink --beer --beer-dark --beer-light --foam --mint --grain
  and load the Amatic SC font. Built from index.html.
*/
(() => {
  const style = document.createElement('style');
  style.textContent = "  /* ---------- loader ---------- */\n  .bl{position:fixed;inset:0;z-index:1000;pointer-events:auto;touch-action:none;overscroll-behavior:none;font-family:'Amatic SC','Comic Sans MS',cursive;font-weight:700;color:var(--ink)}\n  .bl-panel,.bl-stage{\n    position:absolute;left:-10vw;right:-10vw;top:0;height:125vh;\n    border-radius:0 0 50% 50% / 0 0 22vh 22vh;\n    will-change:transform;\n    transition:transform 1s cubic-bezier(.7,0,.2,1);\n  }\n  .bl-panel--mint{background:var(--mint)}\n  .bl-panel--amber{background:var(--beer)}\n  .bl-stage{\n    background-color:var(--paper);background-image:var(--grain);\n    display:flex;flex-direction:column;align-items:center;justify-content:center;\n    padding-bottom:25vh; /* offsets the 125vh height */\n  }\n  .bl.is-leaving .bl-stage{transform:translateY(-130%)}\n  .bl.is-leaving .bl-panel--amber{transform:translateY(-130%);transition-delay:.13s}\n  .bl.is-leaving .bl-panel--mint{transform:translateY(-130%);transition-delay:.26s}\n\n  .bl-art{width:auto;height:min(64vh, 118vw);display:block;overflow:visible}\n\n  .bl-caption{\n    margin-top:1.2vh;text-align:center;line-height:1;\n    min-height:4.6em;\n  }\n  .bl-status{\n    display:inline-block;\n    font-size:clamp(28px, 4.4vh, 46px);\n    letter-spacing:.02em;\n    filter:url(#boilText);\n  }\n  .bl.is-lite .bl-status{filter:none}\n  .bl-status.pop{animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n  .bl-status.final{font-size:clamp(40px, 7vh, 72px)}\n  @keyframes pop{0%{transform:translateY(6px) rotate(-2deg);opacity:0}100%{transform:none;opacity:1}}\n  .bl-liters{\n    display:block;margin-top:.5vh;\n    font-size:clamp(20px, 2.8vh, 28px);\n    opacity:.55;\n    font-variant-numeric:tabular-nums;\n  }\n\n  @media (prefers-reduced-motion: reduce){\n    .bl-panel,.bl-stage{transition:opacity .4s linear}\n    .bl.is-leaving .bl-stage,.bl.is-leaving .bl-panel{transform:none;opacity:0}\n    .bl-status{filter:none}\n  }\n\n  html.bl-lock,html.bl-lock body{overflow:hidden!important;overscroll-behavior:none}\n";
  document.head.appendChild(style);
  document.documentElement.classList.add('bl-lock');
  document.body.classList.add('is-loading');
  document.body.insertAdjacentHTML('afterbegin', "<div class=\"bl\" id=\"beerLoader\" role=\"progressbar\" aria-label=\"Načítání stránky\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\">\n  <div class=\"bl-panel bl-panel--mint\"></div>\n  <div class=\"bl-panel bl-panel--amber\"></div>\n  <div class=\"bl-stage\">\n\n    <svg class=\"bl-art\" viewBox=\"0 -175 420 655\" aria-hidden=\"true\">\n      <defs>\n        <!-- line \"boil\": three wobble variants, swapped ~8 times per second -->\n        <filter id=\"b0\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".021\" numOctaves=\"2\" seed=\"3\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <filter id=\"b1\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".021\" numOctaves=\"2\" seed=\"11\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <filter id=\"b2\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".021\" numOctaves=\"2\" seed=\"27\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <filter id=\"boilText\" x=\"-5%\" y=\"-20%\" width=\"110%\" height=\"140%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".05\" numOctaves=\"1\" seed=\"5\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"2.5\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <!-- dry brush: breaks up the ink edges -->\n        <filter id=\"dry\" x=\"-5%\" y=\"-5%\" width=\"110%\" height=\"110%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".22 .028\" numOctaves=\"2\" seed=\"8\" result=\"t\"/>\n          <feColorMatrix in=\"t\" type=\"matrix\" values=\"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 12 -4.05\" result=\"m\"/>\n          <feComposite in=\"SourceGraphic\" in2=\"m\" operator=\"in\"/>\n        </filter>\n\n        <path id=\"interiorShape\" d=\"M133,176 C129,250 131,336 142,398 C182,409 234,410 273,401 C283,330 285,250 279,170 Z\"/>\n        <clipPath id=\"interior\"><use href=\"#interiorShape\"/></clipPath>\n        <clipPath id=\"liqClip\"><path id=\"liqClipPath\" d=\"\"/></clipPath>\n      </defs>\n\n      <g id=\"boil\" filter=\"url(#b0)\">\n\n        <!-- shadow -->\n        <path id=\"shadow\" fill=\"var(--mint)\" d=\"M150,414 C200,411 300,402 358,410 C374,418 365,432 336,436 C282,443 214,441 176,431 C160,427 150,421 150,414 Z\"/>\n\n        <!-- excitement marks on the sides, shown at the end -->\n        <g id=\"ticks\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0\">\n          <path d=\"M80,258 L88,284\" stroke=\"var(--ink)\" stroke-width=\"8\"/>\n          <path d=\"M96,250 L101,270\" stroke=\"var(--ink)\" stroke-width=\"7\"/>\n          <path d=\"M326,214 C334,202 344,196 354,194\" stroke=\"var(--beer)\" stroke-width=\"11\"/>\n          <path d=\"M338,246 L356,252\" stroke=\"var(--beer)\" stroke-width=\"9\"/>\n          <path d=\"M92,332 C98,348 108,356 120,358\" stroke=\"var(--beer)\" stroke-width=\"11\"/>\n        </g>\n\n        <!-- tap -->\n        <g id=\"tap\" stroke=\"var(--ink)\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n          <g id=\"lever\">\n            <path d=\"M170,-80 L164,-150 C163,-162 187,-164 188,-151 L190,-80 Z\" fill=\"var(--ink)\"/>\n            <path d=\"M172,-142 L175,-96\" stroke=\"var(--mint)\" stroke-width=\"4\"/>\n          </g>\n          <rect x=\"196\" y=\"-74\" width=\"74\" height=\"22\" rx=\"6\" fill=\"var(--foam)\"/>\n          <circle cx=\"276\" cy=\"-63\" r=\"19\" fill=\"var(--mint)\"/>\n          <path d=\"M156,-86 C156,-92 204,-92 204,-86 L204,-50 C204,-42 196,-40 192,-40 L192,-20 C192,-14 168,-14 168,-20 L168,-40 C160,-40 156,-44 156,-50 Z\" fill=\"var(--foam)\"/>\n          <path d=\"M163,-80 L163,-56\" stroke=\"var(--mint)\" stroke-width=\"5\"/>\n        </g>\n\n        <!-- mug (rotates) -->\n        <g id=\"mug\">\n          <!-- fills, slightly offset from the outline like hand colouring -->\n          <g transform=\"translate(4 3)\">\n            <use href=\"#interiorShape\" fill=\"#FFF8E6\" opacity=\".55\"/>\n            <path id=\"handle\" fill=\"#FBF4E2\" fill-rule=\"evenodd\" d=\"M282,206 C320,200 348,208 352,236 C358,282 354,320 341,342 C327,358 299,360 279,354 Z M284,236 C303,231 322,236 324,252 C328,282 324,306 316,320 C306,330 292,330 282,328 Z\"/>\n            <path d=\"M336,250 C340,280 338,310 330,332\" stroke=\"var(--mint)\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>\n          </g>\n\n          <!-- back edge of the rim -->\n          <path d=\"M128,180 C170,166 240,162 284,172\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"7\" stroke-linecap=\"round\" filter=\"url(#dry)\"/>\n\n          <!-- stream (world coordinates, cancels the tilt) -->\n          <g id=\"streamG\" stroke-linecap=\"round\" fill=\"none\">\n            <path id=\"streamInk\" stroke=\"var(--ink)\" stroke-width=\"18\" d=\"\"/>\n            <path id=\"streamBeer\" stroke=\"var(--beer)\" stroke-width=\"13\" d=\"\"/>\n          </g>\n\n          <!-- beer -->\n          <g clip-path=\"url(#interior)\">\n            <path id=\"liquid\" fill=\"var(--beer)\" d=\"\"/>\n            <g clip-path=\"url(#liqClip)\">\n              <g stroke-linecap=\"round\" fill=\"none\">\n                <path d=\"M152,190 C150,260 154,330 150,410\" stroke=\"var(--beer-dark)\" stroke-width=\"12\"/>\n                <path d=\"M198,186 C201,250 197,320 202,410\" stroke=\"var(--beer-light)\" stroke-width=\"15\"/>\n                <path d=\"M226,190 C224,240 228,300 225,410\" stroke=\"var(--beer-dark)\" stroke-width=\"7\"/>\n                <path d=\"M258,186 C262,260 256,330 260,410\" stroke=\"var(--beer-dark)\" stroke-width=\"13\"/>\n                <path d=\"M171,230 C172,280 169,330 173,380\" stroke=\"var(--beer-light)\" stroke-width=\"6\"/>\n                <path d=\"M140,380 C180,396 236,396 276,386\" stroke=\"var(--mint)\" stroke-width=\"10\"/>\n              </g>\n              <g id=\"bubbles\" fill=\"var(--beer-light)\"></g>\n            </g>\n            <path id=\"foamLine\" fill=\"none\" stroke=\"var(--mint)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"34 10 20 16 8 12\" d=\"\"/>\n            <path id=\"foam\" fill=\"var(--foam)\" d=\"\"/>\n          </g>\n\n          <!-- glass highlights -->\n          <g stroke=\"#FFFDF5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".8\">\n            <path d=\"M150,204 C146,262 148,320 153,372\" stroke-width=\"7\"/>\n            <path d=\"M163,214 L163,246\" stroke-width=\"4\"/>\n          </g>\n\n          <!-- ink outline: two passes of different width = lively brush -->\n          <g filter=\"url(#dry)\" fill=\"none\" stroke=\"var(--ink)\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n            <g id=\"inkMug\" stroke-width=\"9\">\n              <path d=\"M128,180 C123,250 125,340 138,406 C180,419 236,421 279,410 C289,330 291,250 284,172\"/>\n              <path d=\"M128,180 C170,190 240,188 284,172\"/>\n              <path d=\"M141,392 C190,402 236,402 276,394\" stroke-width=\"6\"/>\n              <path d=\"M283,206 C320,200 348,208 352,236 C358,282 354,320 341,342 C327,358 299,360 280,354\"/>\n              <path d=\"M284,236 C303,231 322,236 324,252 C328,282 324,306 316,320 C306,330 292,330 283,328\"/>\n              <path d=\"M244,214 L268,212\" stroke-width=\"5\"/>\n            </g>\n            <use href=\"#inkMug\" transform=\"translate(2 1.5)\" stroke-width=\"4\"/>\n          </g>\n          <text x=\"236\" y=\"236\" font-family=\"Amatic SC, cursive\" font-weight=\"700\" font-size=\"21\" fill=\"var(--ink)\">0,5</text>\n\n          <!-- face -->\n          <g id=\"face\" fill=\"none\" stroke=\"var(--ink)\" stroke-linecap=\"round\" filter=\"url(#dry)\">\n            <g id=\"eyes\" stroke-width=\"14\">\n              <path id=\"eyeL\" d=\"M181,262 L183,293\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n              <path id=\"eyeR\" d=\"M234,260 L236,291\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n            </g>\n            <path id=\"smile\" stroke-width=\"10\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"\n                  d=\"M154,323 L164,317 M162,320 C172,352 230,356 251,316 M248,313 L259,320\"/>\n          </g>\n\n          <!-- foam drip -->\n          <g id=\"drip\" fill=\"none\" stroke-linecap=\"round\">\n            <path id=\"dripInk\" d=\"M125,204 C119,228 124,252 119,280\" stroke=\"var(--ink)\" stroke-width=\"22\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n            <path id=\"dripFoam\" d=\"M125,204 C119,228 124,252 119,280\" stroke=\"var(--foam)\" stroke-width=\"11\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n          </g>\n\n          <!-- foam head: built from bubbles; outline = union of circles -->\n          <g id=\"head\">\n            <g id=\"headInk\" fill=\"var(--ink)\" filter=\"url(#dry)\"></g>\n            <g id=\"headMint\" fill=\"var(--mint)\"></g>\n            <g id=\"headFill\" fill=\"var(--foam)\"></g>\n            <g id=\"swirls\" fill=\"none\" stroke=\"var(--ink)\" stroke-linecap=\"round\" stroke-width=\"4.5\" opacity=\"0\">\n              <path d=\"M184,160 C176,152 188,142 196,150 C202,157 192,164 188,157\"/>\n              <path d=\"M240,154 C234,148 244,140 250,146\"/>\n            </g>\n          </g>\n        </g>\n\n        <!-- bubbles flying out of the foam -->\n        <g id=\"outBubbles\" fill=\"var(--foam)\" stroke=\"var(--ink)\" stroke-width=\"6\" opacity=\"0\">\n          <circle id=\"ob1\" cx=\"300\" cy=\"128\" r=\"13\"/>\n          <circle id=\"ob2\" cx=\"334\" cy=\"92\" r=\"7\" fill=\"var(--ink)\"/>\n        </g>\n      </g>\n    </svg>\n\n    <div class=\"bl-caption\" aria-live=\"polite\">\n      <span class=\"bl-status\" id=\"blStatus\">leštíme sklenici…</span>\n      <span class=\"bl-liters\" id=\"blLiters\">0,00 l</span>\n    </div>\n  </div>\n</div>\n\n");
})();

/*
  BeerLoader
  - by default it simulates progress and finishes after window.load
    (but not before MIN_TIME, so the animation can play out).
  - manual control:
      BeerLoader.setProgress(0.4)   // 0..1
      BeerLoader.done()
  - when the loader is gone, 'beerloader:done' is dispatched on document.
*/
(() => {
  const MIN_TIME = 3300;     // ms, minimum pour duration
  const POUR_RATE = .55;     // max pour speed, share of the mug per second

  const $ = id => document.getElementById(id);
  const root = $('beerLoader');
  const el = {
    boil: $('boil'), mug: $('mug'), shadow: $('shadow'), lever: $('lever'),
    streamG: $('streamG'), streamInk: $('streamInk'), streamBeer: $('streamBeer'),
    liquid: $('liquid'), liqClip: $('liqClipPath'), foam: $('foam'), foamLine: $('foamLine'),
    bubbles: $('bubbles'), swirls: $('swirls'), eyes: $('eyes'), eyeL: $('eyeL'), eyeR: $('eyeR'),
    smile: $('smile'), dripInk: $('dripInk'), dripFoam: $('dripFoam'), ticks: $('ticks'),
    outBubbles: $('outBubbles'), ob1: $('ob1'), ob2: $('ob2'),
    status: $('blStatus'), liters: $('blLiters')
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PX = 205, PY = 410;            // mug pivot (centre of the base)
  const BOTTOM_LEVEL = 448, FULL_LEVEL = 206;
  const SPOUT_X = 180, SPOUT_Y = -20;
  const STEPS = [
    [0,   'leštíme sklenici…'],
    [.12, 'nakláníme pod pětačtyřicet…'],
    [.32, 'točíme po stěně, pomalu…'],
    [.58, 'narovnáváme, ať vyroste pěna…'],
    [.85, 'doléváme po rysku…']
  ];

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const f1 = n => n.toFixed(1);

  // bubbles inside the beer
  const NS = 'http://www.w3.org/2000/svg';
  const bubbles = Array.from({ length: 18 }, () => {
    const c = document.createElementNS(NS, 'circle');
    el.bubbles.appendChild(c);
    const b = { c, x0: 145 + Math.random() * 125, y: 300 + Math.random() * 110,
                r: 1.6 + Math.random() * 2.6, v: 22 + Math.random() * 36, ph: Math.random() * 6 };
    c.setAttribute('r', b.r);
    return b;
  });

  // foam head: [cx, cy, r, delay]
  const RIM_Y = 176;
  const HEAD = [
    [128,197,15,.00],[160,201,17,.06],[194,203,17,.02],[228,202,17,.10],[261,199,16,.04],[289,193,14,.14],
    [166,184,23,.16],[205,181,28,.12],[246,183,23,.22],
    [140,170,20,.30],[178,154,25,.38],[219,149,25,.46],[258,161,22,.34],[287,177,16,.42]
  ].map(([cx, cy, r, d], i) => {
    const mk = (g) => { const c = document.createElementNS(NS, 'circle'); g.appendChild(c); return c; };
    return { cx, cy, r, d, ph: i * 1.7, ink: mk($('headInk')), mint: mk($('headMint')), fill: mk($('headFill')) };
  });
  const backOut = k => { const c = 2.2; k -= 1; return 1 + (c + 1) * k * k * k + c * k * k; };

  // hand-drawn "boil" without filters: every static line gets three slightly
  // bent copies (a smooth wave, so neighbouring points move together) and they are swapped
  function lineBoil(scope, amp) {
    const PH = [[0.3, 2.1], [2.6, 4.4], [4.9, 0.8]];
    const NUM = /-?\d*\.?\d+/g;
    const items = [];
    scope.querySelectorAll('path[d]').forEach(p => {
      const d = p.getAttribute('d');
      if (!d || /[^MLCQZ\d\s,.\-]/.test(d)) return;
      const n = d.match(NUM).map(Number);
      const vars = PH.map(([a, b]) => { let k = 0; return d.replace(NUM, () => {
        const i = k++, x = i % 2 ? n[i - 1] : n[i], y = i % 2 ? n[i] : n[i + 1];
        const o = i % 2 ? amp * Math.sin(x * .05 + b) * Math.cos(y * .021 + a) : amp * Math.sin(y * .045 + a) * Math.cos(x * .018 + b);
        return (n[i] + o).toFixed(1);
      }); });
      items.push({ p, vars, cur: d });
    });
    return idx => {
      for (let j = items.length - 1; j >= 0; j--) {
        const it = items[j];
        if (it.p.getAttribute('d') !== it.cur) { items.splice(j, 1); continue; } // redrawn by the animation: leave it alone
        it.cur = it.vars[(idx + j) % 3];
        it.p.setAttribute('d', it.cur);
      }
    };
  }
  // phones: SVG noise filters re-run on every frame there and stutter,
  // so the lines wobble by swapping bent copies instead
  const lite = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
  if (lite) {
    root.classList.add('is-lite');
    el.boil.removeAttribute('filter');
    root.querySelectorAll('[filter]').forEach(n => n.removeAttribute('filter'));
  }
  const wobble = lite ? lineBoil(el.boil, 2.4) : null;

  // no page scrolling under the loader (iOS ignores overflow:hidden on body alone)
  document.documentElement.classList.add('bl-lock');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  const block = e => e.preventDefault();
  root.addEventListener('touchmove', block, { passive: false });
  root.addEventListener('wheel', block, { passive: false });
  const unlock = () => {
    document.documentElement.classList.remove('bl-lock');
    document.body.classList.remove('is-loading');
  };

  // line boil
  let boilIdx = 0;
  const boilTimer = reduce ? null : setInterval(() => {
    boilIdx = (boilIdx + 1) % 3;
    if (lite) wobble(boilIdx);
    else el.boil.setAttribute('filter', `url(#b${boilIdx})`);
  }, 120);

  // state
  const t0 = performance.now();
  let last = t0, shown = 0, target = 0, manual = false;
  let loaded = document.readyState === 'complete';
  let finishedAt = null, leaving = false, stepIdx = -1;
  let prevA = null, slosh = 0, sloshV = 0;
  let nextJump = t0 + 350;
  addEventListener('load', () => { loaded = true; });

  function setStatus(text, final) {
    el.status.textContent = text;
    el.status.classList.remove('pop');
    void el.status.offsetWidth;
    el.status.classList.add('pop');
    el.status.classList.toggle('final', !!final);
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;

    // --- progress ---
    if (!manual && !loaded && now > nextJump && target < .9) {
      target = Math.min(.9, target + .05 + Math.random() * .15);   // uneven steps, like a real load
      nextJump = now + 200 + Math.random() * 520;
    }
    if (!manual && loaded && target < .9) target = Math.min(.9, target + dt * .8);
    if (loaded && now - t0 > MIN_TIME) target = 1;
    if (reduce && loaded) { target = 1; shown = 1; }

    if (t > .55 && finishedAt === null) {
      shown += clamp((target - shown) * dt * 4, 0, POUR_RATE * dt);
      if (target === 1 && shown > .993) { shown = 1; finishedAt = now; }
    }
    const p = shown;
    const fin = finishedAt === null ? -1 : (now - finishedAt) / 1000;

    root.setAttribute('aria-valuenow', Math.round(p * 100));
    el.liters.textContent = (p * .5).toFixed(2).replace('.', ',') + ' l';

    // --- captions ---
    if (fin < 0) {
      let i = 0; for (let k = 0; k < STEPS.length; k++) if (p >= STEPS[k][0]) i = k;
      if (i !== stepIdx) { stepIdx = i; setStatus(STEPS[i][1]); }
    } else if (stepIdx !== 99 && fin > .12) {
      stepIdx = 99; setStatus('na zdraví!', true);
    }

    // --- mug tilt: held at an angle, then straightened ---
    const a = -15 * (1 - sm(.18, .8, p));
    const ar = a * Math.PI / 180, ca = Math.cos(ar), sa = Math.sin(ar);
    if (prevA === null) prevA = a;
    const omega = (a - prevA) / Math.max(dt, .001); prevA = a;
    sloshV += (-95 * slosh - 5.5 * sloshV - omega * .05) * dt;
    slosh += sloshV * dt;

    let sx = 1, sy = 1;
    if (fin >= 0) {
      const k = Math.exp(-fin * 6) * Math.sin(fin * 17);
      sx = 1 + .05 * k; sy = 1 - .06 * k;
      if (fin < .02) sloshV += .9;
    }
    el.mug.setAttribute('transform',
      `translate(${PX} ${PY}) rotate(${f1(a)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-PX} ${-PY})`);
    el.shadow.setAttribute('transform', `translate(${f1(a * 1.6)} 0)`);

    // --- tap ---
    const pull = fin < 0 ? sm(.1, .32, t) : 1 - sm(0, .22, fin);
    el.lever.setAttribute('transform', `rotate(${f1(lerp(6, -26, pull))} 180 -82)`);

    // --- level and surface ---
    const level = lerp(BOTTOM_LEVEL, FULL_LEVEL, p);
    const slope = Math.tan(-ar) + slosh;
    const surfW = PY + (level - PY) * ca;                   // surface height in world coords
    const pouring = fin < 0 ? sm(.3, .52, t) : 1 - sm(0, .2, fin);
    const ix = PX + (SPOUT_X - PX) * ca + (surfW - PY) * sa; // where the stream hits (mug coords)
    const amp = .8 + 2.2 * pouring;
    const surface = x =>
      level + slope * (x - 205)
      + amp * (Math.sin(x * .07 + t * 5.1) * .6 + Math.sin(x * .13 - t * 7.3) * .4)
      - pouring * 4 * Math.exp(-(((x - ix) / 13) ** 2));

    let top = '', line = '';
    const pts = [];
    for (let x = 116; x <= 300; x += 6) { const y = surface(x); pts.push([x, y]); }
    pts.forEach(([x, y], i) => { top += (i ? 'L' : 'M') + x + ',' + f1(y); });
    const liqD = top + 'L300,470L116,470Z';
    el.liquid.setAttribute('d', liqD);
    el.liqClip.setAttribute('d', liqD);

    // foam on the surface
    const ft = 2 + 15 * sm(.42, 1, p) + 3 * pouring * sm(.05, .3, p);
    let foamD = '';
    pts.forEach(([x, y], i) => {
      const yt = y - ft - 1.6 * Math.sin(x * .16 + 1) - .8 * Math.sin(x * .29 + t * 1.6);
      foamD += (i ? 'L' : 'M') + x + ',' + f1(yt);
    });
    for (let i = pts.length - 1; i >= 0; i--) foamD += 'L' + pts[i][0] + ',' + f1(pts[i][1] + 1.5);
    el.foam.setAttribute('d', foamD + 'Z');
    pts.forEach(([x, y], i) => { line += (i ? 'L' : 'M') + x + ',' + f1(y + 4); });
    el.foamLine.setAttribute('d', line);

    // bubbles
    bubbles.forEach(b => {
      b.y -= b.v * dt;
      const x = b.x0 + Math.sin(t * 2.2 + b.ph) * 2.2;
      if (b.y < surface(x) + 4) { b.y = 405 + Math.random() * 20; b.x0 = 145 + Math.random() * 125; }
      b.c.setAttribute('cx', f1(x)); b.c.setAttribute('cy', f1(b.y));
    });

    // --- stream ---
    el.streamG.setAttribute('transform', `rotate(${f1(-a)} ${PX} ${PY})`);
    // mug bottom straight below the tap
    const xl = (SPOUT_X - PX - 12 * sa) / ca;
    const bottomW = PY + xl * sa - 12 * ca;
    const endY = Math.min(surfW + 10, bottomW);
    let sTop = SPOUT_Y, sBot = endY;
    if (fin < 0) sBot = lerp(SPOUT_Y, endY, sm(.3, .5, t));
    else sTop = lerp(SPOUT_Y, endY, sm(0, .22, fin));
    if (sBot - sTop > 2) {
      const sway = Math.sin(t * 9) * 1.5;
      const mid = (sTop + sBot) / 2;
      const d = `M${SPOUT_X},${f1(sTop)} Q${f1(SPOUT_X + sway)},${f1(mid)} ${SPOUT_X},${f1(sBot)}`;
      const w = fin < 0 ? 1 : 1 - .5 * sm(0, .22, fin);
      el.streamInk.setAttribute('d', d); el.streamBeer.setAttribute('d', d);
      el.streamInk.setAttribute('stroke-width', f1(23 * w));
      el.streamBeer.setAttribute('stroke-width', f1(13 * w));
    } else {
      el.streamInk.setAttribute('d', ''); el.streamBeer.setAttribute('d', '');
    }

    // --- foam head ---
    // fa: how much foam rose above the rim. Starts while topping up,
    // keeps growing after the tap closes, then settles a little.
    let fa = .4 * sm(.86, 1, p);
    if (fin >= 0) fa = .4 + .7 * sm(0, .75, fin) - .1 * sm(.75, 1.4, fin);
    const spawnY = Math.max(RIM_Y + 18, level - ft + 10);
    HEAD.forEach(c => {
      const k0 = clamp((fa - c.d) / .38, 0, 1);
      const k = k0 > 0 ? backOut(k0) : 0;
      const breathe = k0 >= 1 ? Math.sin(t * 2.3 + c.ph) * .7 : 0;
      const r = Math.max(0, c.r * k + breathe);
      const cy = lerp(spawnY, c.cy, Math.min(1, k));
      // outline -> mint shadow -> white bubble shifted up-left: leaves a shadow crescent bottom-right
      [c.ink, c.mint].forEach(n => { n.setAttribute('cx', c.cx); n.setAttribute('cy', f1(cy)); });
      c.ink.setAttribute('r', r > .5 ? f1(r + 4.5) : 0);
      c.mint.setAttribute('r', f1(r));
      c.fill.setAttribute('cx', f1(c.cx - r * .1)); c.fill.setAttribute('cy', f1(cy - r * .13));
      c.fill.setAttribute('r', f1(r * .9));
    });
    el.swirls.setAttribute('opacity', sm(.85, 1.02, fa));

    // --- finale: drip, face, bubbles, marks ---
    const F = fin < 0 ? 0 : 1;
    const drip = F * sm(.15, .85, fin);
    el.dripInk.setAttribute('stroke-dashoffset', 1 - drip);
    el.dripFoam.setAttribute('stroke-dashoffset', 1 - drip);
    el.eyeL.setAttribute('stroke-dashoffset', 1 - F * sm(.3, .45, fin));
    el.eyeR.setAttribute('stroke-dashoffset', 1 - F * sm(.38, .53, fin));
    el.smile.setAttribute('stroke-dashoffset', 1 - F * sm(.5, .85, fin));
    const blink = F * (1 - .9 * Math.sin(Math.PI * sm(1.12, 1.28, fin)));
    el.eyes.setAttribute('transform', `translate(0 277) scale(1 ${F ? blink.toFixed(3) : 1}) translate(0 -277)`);

    const tk = F * sm(.08, .3, fin);
    el.ticks.setAttribute('opacity', tk);
    const tks = tk ? 1 + .25 * Math.exp(-fin * 7) * Math.sin(fin * 20) : 1;
    el.ticks.setAttribute('transform', `translate(210 280) scale(${tks.toFixed(3)}) translate(-210 -280)`);

    const ob = F * sm(.3, .5, fin);
    el.outBubbles.setAttribute('opacity', ob);
    const rise = F ? Math.max(0, fin - .3) : 0;
    el.ob1.setAttribute('transform', `translate(${f1(-30 * (1 - ob))} ${f1(40 * (1 - ob) - rise * 14)})`);
    el.ob2.setAttribute('transform', `translate(${f1(-50 * (1 - ob) + Math.sin(rise * 4) * 3)} ${f1(70 * (1 - ob) - rise * 22)})`);

    // --- exit ---
    if (fin > (reduce ? .4 : 1.55) && !leaving) {
      leaving = true;
      root.classList.add('is-leaving');
      unlock();
      document.dispatchEvent(new CustomEvent('beerloader:leave'));
      setTimeout(() => {
        clearInterval(boilTimer);
        root.remove();
        document.dispatchEvent(new CustomEvent('beerloader:done'));
      }, 1400);
    }
    if (!root.isConnected) return;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.BeerLoader = {
    setProgress(v) { manual = true; target = Math.max(target, clamp(+v || 0, 0, 1)); },
    done() { manual = true; loaded = true; }
  };
})();
