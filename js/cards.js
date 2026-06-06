/* ============================================================
   cards.js — Reusable playing-card components (custom SVG)
   No images, no emoji. Every card is crisp vector + animatable.
   ------------------------------------------------------------
   Public API:
     Card({rank, suit, faceUp})  -> HTMLElement (a .card)
     Hand(cards, opts)           -> HTMLElement (fanned/row of cards)
     Pile(cards, opts)           -> HTMLElement (stacked cards)
   ============================================================ */

(function (global) {
  'use strict';

  // --- Suit metadata -----------------------------------------
  // color: red | black ; the Joker is its own thing.
  const SUITS = {
    spade:   { glyph: '♠', color: 'black', name: 'Spades' },
    heart:   { glyph: '♥', color: 'red',   name: 'Hearts' },
    diamond: { glyph: '♦', color: 'red',   name: 'Diamonds' },
    club:    { glyph: '♣', color: 'black', name: 'Clubs' },
  };

  // Hand-tuned SVG path data for each suit (viewBox 0 0 100 100).
  const SUIT_PATHS = {
    heart:
      'M50 86 C50 86 14 60 14 36 C14 22 26 14 38 19 C44 21 48 26 50 31 ' +
      'C52 26 56 21 62 19 C74 14 86 22 86 36 C86 60 50 86 50 86 Z',
    diamond:
      'M50 8 L84 50 L50 92 L16 50 Z',
    spade:
      'M50 10 C50 10 86 42 86 62 C86 75 75 81 65 77 C60 75 56 71 54 66 ' +
      'C55 75 59 84 66 90 L34 90 C41 84 45 75 46 66 C44 71 40 75 35 77 ' +
      'C25 81 14 75 14 62 C14 42 50 10 50 10 Z',
  };

  // SVG markup for a suit symbol, sized to fill a 100x100 box.
  function suitSVG(suit, cls) {
    const klass = cls ? ' class="' + cls + '"' : '';
    if (suit === 'club') {
      // Club = three lobes + a stem, drawn from primitives.
      return (
        '<svg viewBox="0 0 100 100"' + klass + ' aria-hidden="true">' +
        '<circle cx="50" cy="32" r="18"/>' +
        '<circle cx="30" cy="58" r="18"/>' +
        '<circle cx="70" cy="58" r="18"/>' +
        '<path d="M44 60 C44 74 40 84 32 92 L68 92 C60 84 56 74 56 60 Z"/>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 100 100"' + klass + ' aria-hidden="true">' +
      '<path d="' + SUIT_PATHS[suit] + '"/>' +
      '</svg>'
    );
  }

  // SVG illustration of a jester — the Joker's character.
  // currentColor drives the cap/face line (red or black joker);
  // the bells pick up the gold accent. All vector, all crisp.
  function jokerSVG() {
    return (
      '<svg viewBox="0 0 100 100" class="joker-art" aria-hidden="true">' +
        '<circle class="joker-bell" cx="15" cy="27" r="4.5"/>' +
        '<circle class="joker-bell" cx="50" cy="14" r="4.8"/>' +
        '<circle class="joker-bell" cx="85" cy="27" r="4.5"/>' +
        '<path class="joker-cap" d="M30 53 C24 46 18 37 15 27 C23 32 31 38 35 43 ' +
          'C40 33 46 23 50 15 C54 23 60 33 65 43 C69 38 77 32 85 27 ' +
          'C82 37 76 46 70 53 C58 48 42 48 30 53 Z"/>' +
        '<ellipse class="joker-face" cx="50" cy="64" rx="15.5" ry="16.5"/>' +
        '<circle class="joker-eye" cx="44" cy="62" r="2.2"/>' +
        '<circle class="joker-eye" cx="56" cy="62" r="2.2"/>' +
        '<path class="joker-smile" d="M43 70 Q50 77 57 70"/>' +
        '<path class="joker-cap" d="M35 79 L40 89 L45 80 L50 90 L55 80 ' +
          'L60 89 L65 79 C56 83 44 83 35 79 Z"/>' +
      '</svg>'
    );
  }

  // --- Card --------------------------------------------------
  // spec = { rank, suit, faceUp }
  //   rank: '3'..'10','J','Q','K','A','2'  (string)
  //   suit: spade|heart|diamond|club
  //   joker: pass {joker:true} (optionally {joker:'red'|'black'})
  function Card(spec) {
    spec = spec || {};
    const el = document.createElement('div');
    el.className = 'card';

    // Face-down back.
    if (spec.faceUp === false) {
      el.classList.add('card--back');
      el.innerHTML = '<div class="card__backplate"></div>';
      el.setAttribute('aria-label', 'face-down card');
      return el;
    }

    // Joker — wildcard, top of the hierarchy.
    if (spec.joker) {
      const tone = spec.joker === 'black' ? 'black' : 'red';
      el.classList.add('card--joker', 'card--' + tone);
      el.innerHTML =
        '<span class="card__corner card__corner--tl">' +
          '<span class="card__rank">JKR</span>' +
        '</span>' +
        '<span class="card__center card__center--joker">' + jokerSVG() + '</span>' +
        '<span class="card__corner card__corner--br">' +
          '<span class="card__rank">JKR</span>' +
        '</span>';
      el.setAttribute('aria-label', 'Joker');
      el.dataset.rank = 'JOKER';
      el.dataset.suit = 'joker';
      return el;
    }

    const suit = SUITS[spec.suit];
    if (!suit) throw new Error('Card: unknown suit "' + spec.suit + '"');
    const rank = String(spec.rank);

    el.classList.add('card--' + suit.color);
    el.dataset.rank = rank;
    el.dataset.suit = spec.suit;

    const corner = (pos) =>
      '<span class="card__corner card__corner--' + pos + '">' +
        '<span class="card__rank">' + rank + '</span>' +
        '<span class="card__suit">' + suitSVG(spec.suit) + '</span>' +
      '</span>';

    el.innerHTML =
      corner('tl') +
      '<span class="card__center">' + suitSVG(spec.suit) + '</span>' +
      corner('br');

    el.setAttribute('aria-label', rank + ' of ' + suit.name);
    return el;
  }

  // --- Hand / row -------------------------------------------
  // cards: array of specs ; opts: { fan: bool, className }
  function Hand(cards, opts) {
    opts = opts || {};
    const el = document.createElement('div');
    el.className = 'hand' + (opts.fan ? ' hand--fan' : '') +
      (opts.className ? ' ' + opts.className : '');
    (cards || []).forEach((c, i) => {
      const card = (c instanceof Node) ? c : Card(c);
      card.style.setProperty('--i', i);
      el.appendChild(card);
    });
    el.style.setProperty('--n', (cards || []).length);
    return el;
  }

  // --- Pile / stack -----------------------------------------
  function Pile(cards, opts) {
    opts = opts || {};
    const el = document.createElement('div');
    el.className = 'pile' + (opts.className ? ' ' + opts.className : '');
    (cards || []).forEach((c, i) => {
      const card = (c instanceof Node) ? c : Card(c);
      card.style.setProperty('--i', i);
      el.appendChild(card);
    });
    return el;
  }

  global.Cards = { Card, Hand, Pile, SUITS, suitSVG };
})(window);
