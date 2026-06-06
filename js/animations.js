/* ============================================================
   animations.js — frame-based step player for the demos.
   ------------------------------------------------------------
   One generic player drives every animated section. It renders
   a sequence of declarative FRAMES, so stepping forward/back is
   trivial and reliable (each frame is a full state, not a diff).

   Data lives in content.js as `examples` on each anim section:
     examples = [ { title, speed, frames:[ frame, ... ] }, ... ]
     frame = {
       status: 'html',                 // main caption
       note:   'html',                 // optional italic subline
       players:[ {name, out:bool} ],   // optional player tags
       pile:   [ {…cardSpec, state} ], // optional row of cards
       ladder: 'normal' | 'flipped',   // optional flip strip
     }
   card state: 'glow' | 'beaten' | 'locked'  (deal-in is automatic
   for cards that are new vs. the previous frame).
   ============================================================ */

(function (global) {
  'use strict';
  const { Card } = global.Cards;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- tiny builders ----------------------------------------
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const btn = (label, cls) => {
    const b = document.createElement('button');
    b.className = cls;
    b.innerHTML = label;
    return b;
  };
  const cardKey = (spec, i) => {
    if (spec.joker) return i + ':JKR';
    if (spec.faceUp === false) return i + ':back';
    return i + ':' + spec.rank + spec.suit;
  };

  function buildStepPlayer(host, examples) {
    examples = examples || [];
    let exIndex = 0, frameIndex = 0, timer = null, playing = false;
    let prevKeys = [], prevLadder = null;

    // --- shell ---
    host.innerHTML = '';
    const stage = el('div', 'stage');
    const tabs = el('div', 'stage__tabs');
    const board = el('div', 'stage__board');
    const statusEl = el('div', 'stage__status');
    const noteEl = el('div', 'stage__note');
    const controls = el('div', 'stage__controls');

    const backBtn = btn('◀&nbsp;Back', 'btn btn--ghost');
    const playBtn = btn('Play ▶', 'btn');
    const nextBtn = btn('Next&nbsp;▶', 'btn btn--ghost');
    const counter = el('span', 'stage__counter');
    controls.append(backBtn, playBtn, nextBtn, counter);
    stage.append(tabs, board, statusEl, noteEl, controls);
    host.appendChild(stage);

    // --- example tabs (only if more than one) ---
    let tabBtns = [];
    if (examples.length > 1) {
      tabBtns = examples.map((ex, i) => {
        const t = btn(ex.title, 'tab');
        t.addEventListener('click', () => selectExample(i));
        tabs.appendChild(t);
        return t;
      });
    } else {
      tabs.style.display = 'none';
    }

    const curEx = () => examples[exIndex] || { frames: [] };
    const curFrames = () => curEx().frames || [];
    const lastIndex = () => Math.max(0, curFrames().length - 1);

    function flipStrip(mode) {
      const wrap = el('div', 'flipstrip');
      const mk = (card, label, glow) => {
        const d = el('div', 'combo');
        if (glow) card.classList.add('is-glow');
        if (prevLadder && prevLadder !== mode && !reduce) card.classList.add('is-flipping');
        d.append(card, el('span', 'combo__label', label));
        return d;
      };
      const flipped = mode === 'flipped';
      wrap.append(
        mk(Card({ rank: '3', suit: 'spade' }), flipped ? 'now STRONGEST' : 'weakest', flipped),
        mk(Card({ rank: '2', suit: 'heart' }), flipped ? 'now weak' : 'strongest', !flipped)
      );
      return wrap;
    }

    function renderFrame() {
      const f = curFrames()[frameIndex] || {};
      board.innerHTML = '';

      if (f.players) {
        const pr = el('div', 'stage__players');
        f.players.forEach((p) =>
          pr.appendChild(el('span', 'player-tag' + (p.out ? ' is-out' : ''), p.name)));
        board.appendChild(pr);
      }

      if (f.ladder) {
        board.appendChild(flipStrip(f.ladder));
        prevLadder = f.ladder;
      } else {
        prevLadder = null;
      }

      if (f.pile && f.pile.length) {
        const row = el('div', 'stage__row');
        const keys = f.pile.map((s, i) => cardKey(s, i));
        f.pile.forEach((spec, i) => {
          const c = Card(spec);
          if (spec.state) c.classList.add('is-' + spec.state);
          if (!prevKeys.includes(keys[i]) && !reduce) c.classList.add('is-played');
          row.appendChild(c);
        });
        board.appendChild(row);
        prevKeys = keys;
      } else {
        prevKeys = [];
      }

      statusEl.innerHTML = f.status || '';
      noteEl.innerHTML = f.note || '';
      noteEl.style.visibility = f.note ? 'visible' : 'hidden';
      counter.textContent = (frameIndex + 1) + ' / ' + curFrames().length;
      backBtn.disabled = frameIndex === 0;
      nextBtn.disabled = frameIndex === lastIndex();
    }

    function gotoFrame(i) {
      frameIndex = Math.max(0, Math.min(lastIndex(), i));
      renderFrame();
    }
    function next() {
      if (frameIndex < lastIndex()) { gotoFrame(frameIndex + 1); return true; }
      return false;
    }

    function tick() {
      if (!next()) { stop('Replay ↺'); return; }
      timer = setTimeout(tick, curEx().speed || 1900);
    }
    function play() {
      if (playing) return;
      if (frameIndex === lastIndex()) gotoFrame(0); // restart from end
      playing = true;
      playBtn.innerHTML = 'Pause ⏸';
      timer = setTimeout(tick, curEx().speed || 1900);
    }
    function stop(label) {
      playing = false;
      if (timer) { clearTimeout(timer); timer = null; }
      playBtn.innerHTML = label || 'Play ▶';
    }
    function toggle() { playing ? stop() : play(); }

    function selectExample(i) {
      stop();
      exIndex = i;
      frameIndex = 0;
      prevKeys = [];
      prevLadder = null;
      tabBtns.forEach((t, k) => t.classList.toggle('is-active', k === i));
      renderFrame();
    }

    backBtn.addEventListener('click', () => { stop(); gotoFrame(frameIndex - 1); });
    nextBtn.addEventListener('click', () => {
      stop();
      next();
      if (frameIndex === lastIndex()) stop('Replay ↺');
    });
    playBtn.addEventListener('click', toggle);

    if (tabBtns.length) tabBtns[0].classList.add('is-active');
    renderFrame();

    return {
      // autoplay once when scrolled into view (skipped if reduced-motion)
      autostart() { if (!reduce && !playing) play(); },
      stop,
    };
  }

  global.Animations = { buildStepPlayer };
})(window);
