/* ============================================================
   main.js — render the page from CONTENT, then wire motion.
   Renderers are keyed by section.type so adding a new section
   type = add a function here + a block in content.js.
   ============================================================ */

(function () {
  'use strict';
  const { Card, Hand } = window.Cards;
  const C = window.CONTENT;
  const app = document.getElementById('app');

  // --- tiny DOM helpers -------------------------------------
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const cardsRow = (specs, cls) => {
    const row = el('div', cls || 'hand');
    specs.forEach((s) => row.appendChild(Card(s)));
    return row;
  };

  // --- header builder shared by sections --------------------
  function header(s) {
    const frag = document.createDocumentFragment();
    if (s.kicker) frag.appendChild(el('p', 'section__kicker reveal', s.kicker));
    if (s.title) frag.appendChild(el('h2', 'section__title reveal', s.title));
    if (s.lede) frag.appendChild(el('p', 'section__lede reveal', s.lede));
    return frag;
  }
  function caption(s, parent) {
    if (s.caption) parent.appendChild(el('p', 'section__caption reveal', s.caption));
  }

  // --- per-type renderers -----------------------------------
  const renderers = {
    cards(s, inner) {
      const wrap = el('div', 'reveal');
      wrap.appendChild(Hand(s.cards, { fan: s.cards.length > 3 }));
      inner.appendChild(wrap);
      caption(s, inner);
    },

    ladder(s, inner) {
      const lad = el('div', 'ladder reveal');
      s.ladder.forEach((r, i) => {
        const rung = el('div', 'ladder__rung' + (r.top ? ' ladder__rung--top' : ''));
        rung.style.setProperty('--reveal-delay', (i * 0.03) + 's');
        const rank = el('span', 'ladder__rank' + (r.rank.length > 2 ? ' ladder__rank--sm' : ''), r.rank);
        const bar = el('div', 'ladder__bar');
        // bar width grows up the ladder
        const frac = (i + 1) / s.ladder.length;
        bar.style.width = Math.round(20 + frac * 80) + '%';
        const note = el('span', 'ladder__note', r.note || '');
        rung.append(rank, bar, note);
        lad.appendChild(rung);
      });
      inner.appendChild(lad);
      caption(s, inner);
    },

    formats(s, inner) {
      const grid = el('div', 'grid');
      s.formats.forEach((f, i) => {
        const tile = el('div', 'tile reveal');
        tile.style.setProperty('--reveal-delay', (i * 0.06) + 's');
        const cc = el('div', 'tile__cards');
        f.cards.forEach((c) => cc.appendChild(Card(c)));
        tile.append(cc, el('div', 'tile__name', f.name), el('p', 'tile__desc', f.desc));
        grid.appendChild(tile);
      });
      inner.appendChild(grid);
      caption(s, inner);
    },

    specials(s, inner) {
      s.specials.forEach((sp, i) => {
        const row = el('div', 'special reveal');
        row.style.setProperty('--reveal-delay', (i * 0.08) + 's');
        const cc = el('div', 'special__cards');
        sp.cards.forEach((c) => cc.appendChild(Card(c)));
        const txt = el('div');
        txt.append(el('div', 'special__name', sp.name), el('p', 'special__desc', sp.desc));
        row.append(cc, txt);
        inner.appendChild(row);
      });
      caption(s, inner);
    },

    jokers(s, inner) {
      const stage = el('div', 'stage reveal');
      const row = el('div', 'stage__row');
      const joker = Card(s.duel.joker);
      joker.classList.add('is-glow');
      const vs = el('div', 'combo__label', 'only beaten by →');
      vs.style.color = 'rgba(247,244,236,0.8)';
      const slayer = Card(s.duel.slayer);
      row.append(joker, vs, slayer);
      stage.append(row, el('div', 'stage__status', 'A lone Joker beats a lone 2 — and <b>only the 3♠</b> beats a lone Joker.'));
      stage.querySelector('.stage__status b').style.color = 'var(--accent)';

      // Joker filling a gap in a same-suit run
      if (s.run) {
        const runRow = el('div', 'stage__row');
        s.run.cards.forEach((c) => runRow.appendChild(Card(c)));
        stage.append(runRow, el('div', 'stage__status', s.run.note));
      }
      inner.appendChild(stage);
      caption(s, inner);
    },

    cheatsheet(s, inner) {
      const table = el('dl', 'cheat reveal');
      s.rows.forEach((r, i) => {
        const row = el('div', 'cheat__row');
        row.style.setProperty('--reveal-delay', (i * 0.02) + 's');
        row.append(el('dt', 'cheat__k', r.k), el('dd', 'cheat__v', r.v));
        table.appendChild(row);
      });
      inner.appendChild(table);
      caption(s, inner);
    },

    triggers(s, inner) {
      const grid = el('div', 'grid');
      s.triggers.forEach((t, i) => {
        const tile = el('div', 'tile reveal');
        tile.style.setProperty('--reveal-delay', (i * 0.08) + 's');
        const cc = el('div', 'tile__cards');
        t.cards.forEach((c) => cc.appendChild(Card(c)));
        const arrow = el('div', 'combo__label', 'everyone discards →');
        const dump = el('div', 'tile__cards');
        const d = Card(t.dump);
        d.classList.add('is-beaten');
        dump.appendChild(d);
        tile.append(el('div', 'tile__name', t.name), cc, arrow, dump);
        grid.appendChild(tile);
      });
      inner.appendChild(grid);
      caption(s, inner);
    },

    list(s, inner) {
      const grid = el('div', 'grid');
      s.items.forEach((it, i) => {
        const tile = el('div', 'tile reveal');
        tile.style.setProperty('--reveal-delay', (i * 0.06) + 's');
        tile.append(el('div', 'tile__name', it.h), el('p', 'tile__desc', it.p));
        grid.appendChild(tile);
      });
      inner.appendChild(grid);
      caption(s, inner);
    },

    anim(s, inner) {
      const host = el('div', 'reveal anim-host');
      host.__ctrl = window.Animations.buildStepPlayer(host, s.examples);
      inner.appendChild(host);
      caption(s, inner);
    },
  };

  // --- build hero -------------------------------------------
  function buildHero() {
    const hero = el('section', 'hero');
    hero.id = 'top';
    const inner = el('div', 'hero__inner');
    inner.appendChild(el('h1', 'hero__title', C.hero.title));
    inner.appendChild(el('p', 'hero__subtitle', C.hero.subtitle));
    const cards = Hand(C.hero.cards, { fan: true, className: 'hero__cards' });
    inner.appendChild(cards);
    inner.appendChild(el('div', 'hero__scrollcue', C.hero.scrollCue + ' ↓'));
    hero.appendChild(inner);
    return hero;
  }

  // --- build a content section ------------------------------
  function buildSection(s) {
    const sec = el('section', 'section' + (s.felt ? ' section--felt' : '') +
      (s.center ? ' section--center' : ''));
    sec.id = s.id;
    const inner = el('div', 'section__inner');
    inner.appendChild(header(s));
    (renderers[s.type] || renderers.cards)(s, inner);
    sec.appendChild(inner);
    return sec;
  }

  // --- render everything ------------------------------------
  app.appendChild(buildHero());
  C.sections.forEach((s) => app.appendChild(buildSection(s)));
  const footer = el('footer', 'footer', C.footer);
  app.appendChild(footer);

  /* ---------- progress bar + section dots ----------------- */
  const progressBar = document.querySelector('.progress__bar');
  const nav = document.querySelector('.sectionnav');
  const navTargets = [{ id: 'top', label: 'Top' }]
    .concat(C.sections.map((s) => ({ id: s.id, label: s.kicker || s.title })));
  const dots = navTargets.map((t) => {
    const dot = el('button', 'sectionnav__dot');
    dot.dataset.label = t.label;
    dot.setAttribute('aria-label', 'Jump to ' + t.label);
    dot.addEventListener('click', () =>
      document.getElementById(t.id).scrollIntoView({ behavior: 'smooth' }));
    nav.appendChild(dot);
    return { dot, id: t.id };
  });

  function onScroll() {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    progressBar.style.width = (scrolled * 100).toFixed(1) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll (IntersectionObserver) ----- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((n) => revealObserver.observe(n));

  /* ---------- active section dot -------------------------- */
  const sectionEls = navTargets.map((t) => document.getElementById(t.id));
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const idx = sectionEls.indexOf(e.target);
        dots.forEach((d, i) => d.dot.classList.toggle('is-active', i === idx));
      }
    });
  }, { threshold: 0.5 });
  sectionEls.forEach((n) => n && activeObserver.observe(n));

  /* ---------- animations: autostart once on scroll-in ----- */
  document.querySelectorAll('.anim-host').forEach((host) => {
    const ctrl = host.__ctrl;
    if (!ctrl) return;
    let started = false;
    const playObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          ctrl.autostart();
        }
      });
    }, { threshold: 0.4 });
    playObserver.observe(host);
  });
})();
