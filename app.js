/* ============================================
   ChronoGlass — Stopwatch Engine
   Glassmorphism × Neo-Brutalism
   ============================================ */

;(function () {
  'use strict';

  /* ── DOM ── */
  const $ = (s) => document.querySelector(s);

  const D = {
    h1: $('#t-h1'),   h2: $('#t-h2'),
    m1: $('#t-m1'),   m2: $('#t-m2'),
    s1: $('#t-s1'),   s2: $('#t-s2'),
    ms1: $('#t-ms1'), ms2: $('#t-ms2'),
  };

  const timer       = $('#timer');
  const timerPanel  = $('#timer-panel');
  const statusLine  = $('#status-line');
  const statusText  = statusLine.querySelector('.status-line__text');
  const btnStart    = $('#btn-start');
  const btnPause    = $('#btn-pause');
  const btnLap      = $('#btn-lap');
  const btnReset    = $('#btn-reset');
  const lapsSection = $('#laps-section');
  const lapsList    = $('#laps-list');
  const lapCount    = $('#lap-count');
  const canvas      = $('#particle-field');

  /* ── State ── */
  let running  = false;
  let ts       = 0;       // start timestamp
  let banked   = 0;       // accumulated ms while paused
  let raf      = null;
  let laps     = [];      // { lapMs, totalMs }
  let prevLap  = 0;

  /* ── Helpers ── */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function split(ms) {
    return {
      h:  Math.floor(ms / 3600000),
      m:  Math.floor(ms / 60000) % 60,
      s:  Math.floor(ms / 1000) % 60,
      cs: Math.floor(ms / 10) % 100,
    };
  }

  function fmt(ms) {
    const t = split(ms);
    return `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}.${pad(t.cs)}`;
  }

  function set(el, v) {
    const s = String(v);
    if (el.textContent !== s) el.textContent = s;
  }

  function elapsed() {
    return running ? banked + (performance.now() - ts) : banked;
  }

  /* ── Display ── */
  function paint(ms) {
    const t = split(ms);
    const h = pad(t.h), m = pad(t.m), s = pad(t.s), c = pad(t.cs);
    set(D.h1, h[0]); set(D.h2, h[1]);
    set(D.m1, m[0]); set(D.m2, m[1]);
    set(D.s1, s[0]); set(D.s2, s[1]);
    set(D.ms1, c[0]); set(D.ms2, c[1]);
  }

  /* ── Render loop ── */
  function tick() {
    if (!running) return;
    paint(elapsed());
    raf = requestAnimationFrame(tick);
  }

  /* ── Status management ── */
  function setStatus(mode) {
    statusLine.className = 'status-line';
    if (mode === 'run') {
      statusLine.classList.add('status-line--run');
      statusText.textContent = 'RUNNING';
    } else if (mode === 'pause') {
      statusLine.classList.add('status-line--pause');
      statusText.textContent = 'PAUSED';
    } else {
      statusText.textContent = 'IDLE';
    }
  }

  /* ── Actions ── */
  function doStart() {
    if (running) return;
    running = true;
    ts = performance.now();

    timer.classList.add('timer--on');
    timerPanel.classList.add('timer-panel--active');
    setStatus('run');

    btnStart.hidden = true;
    btnPause.hidden = false;
    btnLap.disabled = false;
    btnReset.disabled = false;

    tick();
  }

  function doPause() {
    if (!running) return;
    running = false;
    banked += performance.now() - ts;
    cancelAnimationFrame(raf);

    timer.classList.remove('timer--on');
    timerPanel.classList.remove('timer-panel--active');
    setStatus('pause');

    btnPause.hidden = true;
    btnStart.hidden = false;
  }

  function doReset() {
    running = false;
    banked = 0;
    ts = 0;
    prevLap = 0;
    laps = [];
    cancelAnimationFrame(raf);

    paint(0);
    timer.classList.remove('timer--on');
    timerPanel.classList.remove('timer-panel--active');
    setStatus('idle');

    btnPause.hidden = true;
    btnStart.hidden = false;
    btnLap.disabled = true;
    btnReset.disabled = true;

    lapsList.innerHTML = '';
    lapsSection.hidden = true;
    lapCount.textContent = '0';
  }

  function doLap() {
    if (btnLap.disabled) return;
    const total = elapsed();
    const lap = total - prevLap;
    prevLap = total;
    laps.push({ lapMs: lap, totalMs: total });
    renderLaps();
  }

  /* ── Lap rendering ── */
  function renderLaps() {
    lapsSection.hidden = false;
    lapCount.textContent = laps.length;

    // Best / worst (≥2 laps)
    let bestI = -1, worstI = -1;
    if (laps.length >= 2) {
      let lo = Infinity, hi = -1;
      for (let i = 0; i < laps.length; i++) {
        if (laps[i].lapMs < lo) { lo = laps[i].lapMs; bestI = i; }
        if (laps[i].lapMs > hi) { hi = laps[i].lapMs; worstI = i; }
      }
    }

    lapsList.innerHTML = '';

    for (let i = laps.length - 1; i >= 0; i--) {
      const l = laps[i];
      const li = document.createElement('li');
      li.className = 'lap';
      if (i === bestI)  li.classList.add('lap--best');
      if (i === worstI) li.classList.add('lap--worst');

      // Only animate newest
      if (i !== laps.length - 1) li.style.animation = 'none';

      li.innerHTML = `
        <span class="lap__num">${pad(i + 1)}</span>
        <span class="lap__time">${fmt(l.lapMs)}</span>
        <span class="lap__total">${fmt(l.totalMs)}</span>
      `;

      lapsList.appendChild(li);
    }
  }

  /* ── Events ── */
  btnStart.addEventListener('click', doStart);
  btnPause.addEventListener('click', doPause);
  btnReset.addEventListener('click', doReset);
  btnLap.addEventListener('click', doLap);

  /* Keyboard */
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    switch (e.code) {
      case 'Space':
        e.preventDefault();
        running ? doPause() : doStart();
        break;
      case 'KeyL':
        doLap();
        break;
      case 'KeyR':
        if (!btnReset.disabled) doReset();
        break;
    }
  });

  /* Ripple coords */
  document.querySelectorAll('.btn').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--rx', ((e.clientX - r.left) / r.width * 100) + '%');
      b.style.setProperty('--ry', ((e.clientY - r.top)  / r.height * 100) + '%');
    });
  });

  /* ============================================
     PARTICLE SYSTEM
     Floating dust / micro-stars
     Very low opacity, ice-blue & silver
     ============================================ */
  function initParticles() {
    const ctx = canvas.getContext('2d');
    let w, h;

    function resize() {
      w = canvas.width  = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const N = 55;
    const pts = [];

    class Dot {
      constructor() { this.reset(); }
      reset() {
        this.x  = Math.random() * w;
        this.y  = Math.random() * h;
        this.r  = Math.random() * 1.4 + 0.3;
        this.vx = (Math.random() - 0.5) * 0.12;
        this.vy = (Math.random() - 0.5) * 0.12;
        this.o  = Math.random() * 0.12 + 0.02;
        this.to = this.o;
        this.blue = Math.random() > 0.55;
      }
      tick() {
        this.x += this.vx;
        this.y += this.vy;
        if (Math.random() < 0.003) this.to = Math.random() * 0.12 + 0.02;
        this.o += (this.to - this.o) * 0.012;
        if (this.x < -5) this.x = w + 5;
        if (this.x > w + 5) this.x = -5;
        if (this.y < -5) this.y = h + 5;
        if (this.y > h + 5) this.y = -5;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.blue
          ? `rgba(125, 211, 252, ${this.o})`
          : `rgba(148, 163, 184, ${this.o})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < N; i++) pts.push(new Dot());

    (function loop() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) { p.tick(); p.draw(); }
      requestAnimationFrame(loop);
    })();
  }

  // Defer particle init
  if ('requestIdleCallback' in window) {
    requestIdleCallback(initParticles);
  } else {
    setTimeout(initParticles, 100);
  }

})();
