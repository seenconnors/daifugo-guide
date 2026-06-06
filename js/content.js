/* ============================================================
   content.js — ALL copy + card data for the guide.
   ------------------------------------------------------------
   THIS IS THE ONE FILE TO EDIT for wording/content changes.
   Source of truth: daifugo_rules_organizer.md (house ruleset).

   Card spec shorthand:
     {rank:'3', suit:'spade'}      ->  3♠
     {joker:true}                  ->  Joker (wildcard)
     {faceUp:false}                ->  face-down back
   suits: 'spade' | 'heart' | 'diamond' | 'club'

   Animated sections carry `examples` (see animations.js for the
   frame schema). Player names used in examples:
     Sean · Cole · Ethan · Tommy · Will
   ============================================================ */

/* helper: a 5-seat roster with the listed seats marked out.
   p('Ethan','Sean') => everyone in except Ethan & Sean. */
const SEATS = ['Sean', 'Cole', 'Ethan', 'Tommy', 'Will'];
const p = (...out) => SEATS.map((name) => ({ name, out: out.includes(name) }));

window.CONTENT = {
  hero: {
    title: 'Daifugo',
    subtitle: 'Big Millionaire — learn it in five minutes.',
    cards: [
      { rank: '3', suit: 'spade' },
      { rank: '7', suit: 'heart' },
      { rank: '10', suit: 'club' },
      { rank: 'K', suit: 'diamond' },
      { joker: true },
    ],
    scrollCue: 'Scroll to begin',
  },

  sections: [
    {
      id: 'objective',
      kicker: 'The goal',
      title: 'Empty your hand first.',
      lede: 'Be the first player to dump every card. The last one still clutching a hand loses. It’s endlessly versatile — a pregame warm-up or a 2 a.m. wind-down with your boys — low-key enough to talk over, but the adrenaline’s always up, because nobody wants to be last.',
      type: 'cards',
      caption: 'First one out is the <b>Daifugo</b> — the Big Millionaire. Dead last is the <b>Daihinmin</b>, the Big Poor. The whole game is a frantic effort to not be that guy.',
      cards: [
        { rank: '4', suit: 'heart' },
        { rank: '9', suit: 'spade' },
        { rank: 'Q', suit: 'diamond' },
      ],
    },

    {
      id: 'setup',
      kicker: 'Who starts',
      title: 'The 3♦ kicks off the game.',
      lede: 'Whoever holds the three of diamonds leads the very first round. That’s the entire job.',
      felt: true,
      type: 'cards',
      cards: [{ rank: '3', suit: 'diamond' }],
      caption: 'After the opening move, the 3♦ goes right back to being dead weight — the most worthless card in the deck. Its whole personality was getting things started.',
    },

    {
      id: 'hierarchy',
      kicker: 'Card strength',
      title: 'Weakest is 3. Strongest is 2. Joker rules them all.',
      lede: 'Forget the order you know. In Daifugo the 3 is the runt and the 2 is king — with the Joker perched on top of the whole pile.',
      type: 'ladder',
      ladder: [
        { rank: '3', note: 'weakest' },
        { rank: '4' }, { rank: '5' }, { rank: '6' }, { rank: '7' },
        { rank: '8' }, { rank: '9' }, { rank: '10' },
        { rank: 'J' }, { rank: 'Q' }, { rank: 'K' }, { rank: 'A' },
        { rank: '2', note: 'highest number' },
        { rank: 'JKR', note: 'wildcard — beats all', top: true },
      ],
    },

    {
      id: 'turn',
      kicker: 'A turn, step by step',
      title: 'Beat the lead, or pass — and passing is permanent.',
      lede: 'The lead sets the format. To stay in, play something strictly greater — never a tie, and it needn’t be the next number up. Pass once and you’re frozen out for the whole round.',
      felt: true,
      type: 'anim',
      caption: 'Use Play, or step through with Back / Next at your own pace.',
      examples: [
        {
          title: 'A round unfolds',
          speed: 2000,
          frames: [
            { status: 'A fresh round. <b>Sean</b> leads — he can play whatever he likes.', players: p() },
            { status: '<b>Sean</b> opens with the 7♠.', players: p(), pile: [{ rank: '7', suit: 'spade', state: 'glow' }] },
            { status: '<b>Cole</b> tops it with the 10♥ — higher wins, suit doesn’t matter.', players: p(), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart', state: 'glow' }] },
            { status: '<b>Ethan</b> has nothing bigger. He passes — and he’s frozen out for the rest of the round.', players: p('Ethan'), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart', state: 'glow' }] },
            { status: '<b>Tommy</b> answers with the K♣.', players: p('Ethan'), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart' }, { rank: 'K', suit: 'club', state: 'glow' }] },
            { status: '<b>Will</b> drops the 2♦ — the highest number in the deck.', players: p('Ethan'), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart' }, { rank: 'K', suit: 'club' }, { rank: '2', suit: 'diamond', state: 'glow' }] },
            { status: 'Back to <b>Sean</b>. Only a Joker beats a 2, and he hasn’t got one. Pass.', players: p('Ethan', 'Sean'), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart' }, { rank: 'K', suit: 'club' }, { rank: '2', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Cole</b> folds too.', players: p('Ethan', 'Sean', 'Cole'), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart' }, { rank: 'K', suit: 'club' }, { rank: '2', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Tommy</b> can’t answer the 2 either. Pass.', players: p('Ethan', 'Sean', 'Cole', 'Tommy'), pile: [{ rank: '7', suit: 'spade' }, { rank: '10', suit: 'heart' }, { rank: 'K', suit: 'club' }, { rank: '2', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Will</b> is the last one standing. He scoops the pile and leads the next round.', note: 'Everyone who passed sat the whole thing out. Passing is permanent — spend it wisely.', players: p('Ethan', 'Sean', 'Cole', 'Tommy'), pile: [{ rank: '7', suit: 'spade', state: 'beaten' }, { rank: '10', suit: 'heart', state: 'beaten' }, { rank: 'K', suit: 'club', state: 'beaten' }, { rank: '2', suit: 'diamond', state: 'beaten' }] },
          ],
        },
        {
          title: 'The Joker’s assassin',
          speed: 2000,
          frames: [
            { status: 'Different round. <b>Ethan</b> leads the Q♦.', players: p(), pile: [{ rank: 'Q', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Tommy</b> climbs to the A♠.', players: p(), pile: [{ rank: 'Q', suit: 'diamond' }, { rank: 'A', suit: 'spade', state: 'glow' }] },
            { status: '<b>Cole</b> slams the 2♥ — surely that’s the round?', players: p(), pile: [{ rank: 'Q', suit: 'diamond' }, { rank: 'A', suit: 'spade' }, { rank: '2', suit: 'heart', state: 'glow' }] },
            { status: '<b>Will</b> plays the <b>Joker</b>. A lone Joker beats everything…', note: '…almost everything.', players: p(), pile: [{ rank: 'Q', suit: 'diamond' }, { rank: 'A', suit: 'spade' }, { rank: '2', suit: 'heart' }, { joker: true, state: 'glow' }] },
            { status: '<b>Sean</b> was sitting on the 3♠ — the one card on Earth that kills a lone Joker. He steals the round.', note: 'The runt of the deck, holding the deck’s biggest grudge.', players: p(), pile: [{ rank: 'Q', suit: 'diamond' }, { rank: 'A', suit: 'spade' }, { rank: '2', suit: 'heart' }, { joker: true, state: 'beaten' }, { rank: '3', suit: 'spade', state: 'glow' }] },
          ],
        },
      ],
    },

    {
      id: 'formats',
      kicker: 'What you can lead',
      title: 'Five ways to play cards.',
      lede: 'Whatever the leader plays, everyone must match the format that round — same shape, just higher.',
      type: 'formats',
      formats: [
        { name: 'Single', desc: 'One card.', cards: [{ rank: '7', suit: 'spade' }] },
        { name: 'Pair', desc: 'Two of the same rank.', cards: [{ rank: '9', suit: 'heart' }, { rank: '9', suit: 'spade' }] },
        { name: 'Trips', desc: 'Three of the same rank.', cards: [{ rank: 'J', suit: 'club' }, { rank: 'J', suit: 'diamond' }, { rank: 'J', suit: 'heart' }] },
        { name: 'Quads', desc: 'Four of a kind — also flips the game.', cards: [{ rank: '5', suit: 'spade' }, { rank: '5', suit: 'heart' }, { rank: '5', suit: 'club' }, { rank: '5', suit: 'diamond' }] },
        { name: 'Staircase', desc: 'A same-suit run of 3+. No length limit.', cards: [{ rank: '4', suit: 'diamond' }, { rank: '5', suit: 'diamond' }, { rank: '6', suit: 'diamond' }] },
      ],
    },

    {
      id: 'lock',
      kicker: 'Locks',
      title: 'The suit lock & the staircase lock.',
      lede: 'Stack the same suit twice in a row and the round locks to that suit. If those two are also consecutive, the run itself locks. Either way: follow it, or pass out.',
      felt: true,
      type: 'anim',
      caption: 'Four worked examples — flip between them with the tabs, step at your own pace.',
      examples: [
        {
          title: 'Suit lock · hearts',
          speed: 1900,
          frames: [
            { status: 'Stack two of the same suit in a row and the suit locks.' },
            { status: '<b>Cole</b> leads the 5♥.', pile: [{ rank: '5', suit: 'heart', state: 'glow' }] },
            { status: '<b>Will</b> answers the 9♥ — same suit, stacked on top.', pile: [{ rank: '5', suit: 'heart' }, { rank: '9', suit: 'heart', state: 'glow' }] },
            { status: '🔒 <b>Suit lock.</b> From here, every play must be a heart.', note: 'Hearts only now — or pass.', pile: [{ rank: '5', suit: 'heart', state: 'glow' }, { rank: '9', suit: 'heart', state: 'glow' }] },
            { status: '<b>Ethan</b>’s best card is a J♣ — wrong suit. It won’t go down.', pile: [{ rank: '5', suit: 'heart', state: 'glow' }, { rank: '9', suit: 'heart', state: 'glow' }, { rank: 'J', suit: 'club', state: 'locked' }] },
            { status: 'No hearts, no play. <b>Ethan</b> passes — the lock decides who survives.', pile: [{ rank: '5', suit: 'heart', state: 'glow' }, { rank: '9', suit: 'heart', state: 'glow' }] },
          ],
        },
        {
          title: 'Suit lock · spades',
          speed: 1900,
          frames: [
            { status: 'Same trick, different suit — and higher up the deck.' },
            { status: '<b>Sean</b> leads the 6♠.', pile: [{ rank: '6', suit: 'spade', state: 'glow' }] },
            { status: '<b>Tommy</b> stacks the J♠ — spades on spades.', pile: [{ rank: '6', suit: 'spade' }, { rank: 'J', suit: 'spade', state: 'glow' }] },
            { status: '🔒 <b>Suit lock.</b> Spades or bust.', note: 'Everyone follows spades now.', pile: [{ rank: '6', suit: 'spade', state: 'glow' }, { rank: 'J', suit: 'spade', state: 'glow' }] },
            { status: '<b>Cole</b>’s biggest spade is the 4♠ — too small to top a Jack.', pile: [{ rank: '6', suit: 'spade', state: 'glow' }, { rank: 'J', suit: 'spade', state: 'glow' }, { rank: '4', suit: 'spade', state: 'locked' }] },
            { status: 'Right suit, wrong size. <b>Cole</b> is out.', pile: [{ rank: '6', suit: 'spade', state: 'glow' }, { rank: 'J', suit: 'spade', state: 'glow' }] },
          ],
        },
        {
          title: 'Staircase lock · diamonds',
          speed: 1900,
          frames: [
            { status: 'If the two stacked cards are also consecutive, the run locks too.' },
            { status: '<b>Will</b> leads the 4♦.', pile: [{ rank: '4', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Ethan</b> plays the 5♦ — same suit, and the very next number.', pile: [{ rank: '4', suit: 'diamond' }, { rank: '5', suit: 'diamond', state: 'glow' }] },
            { status: '🔒 <b>Suit + staircase lock.</b> The next card must be the 6♦ — not any diamond, the 6♦.', note: 'Then the 7♦, then the 8♦…', pile: [{ rank: '4', suit: 'diamond', state: 'glow' }, { rank: '5', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Sean</b> has it — 6♦. The ladder climbs.', pile: [{ rank: '4', suit: 'diamond' }, { rank: '5', suit: 'diamond' }, { rank: '6', suit: 'diamond', state: 'glow' }] },
            { status: '<b>Tommy</b> needs the exact 7♦. His 9♦ can’t skip the line.', pile: [{ rank: '5', suit: 'diamond' }, { rank: '6', suit: 'diamond', state: 'glow' }, { rank: '9', suit: 'diamond', state: 'locked' }] },
            { status: 'No 7♦, no play. <b>Tommy</b> is out — the run marches on, or it dies.', pile: [{ rank: '5', suit: 'diamond' }, { rank: '6', suit: 'diamond', state: 'glow' }] },
          ],
        },
        {
          title: 'Staircase lock · clubs',
          speed: 1900,
          frames: [
            { status: 'Watch it lock again, with bigger cards.' },
            { status: '<b>Cole</b> leads the 8♣.', pile: [{ rank: '8', suit: 'club', state: 'glow' }] },
            { status: '<b>Sean</b> follows with the 9♣ — consecutive clubs.', pile: [{ rank: '8', suit: 'club' }, { rank: '9', suit: 'club', state: 'glow' }] },
            { status: '🔒 <b>Locked.</b> The next card must be the 10♣.', note: 'Then the J♣, the Q♣…', pile: [{ rank: '8', suit: 'club', state: 'glow' }, { rank: '9', suit: 'club', state: 'glow' }] },
            { status: '<b>Will</b> plays the 10♣ and keeps it alive.', pile: [{ rank: '8', suit: 'club' }, { rank: '9', suit: 'club' }, { rank: '10', suit: 'club', state: 'glow' }] },
            { status: 'Next up is the J♣. <b>Ethan</b>’s Q♣ jumps the queue — illegal.', pile: [{ rank: '9', suit: 'club' }, { rank: '10', suit: 'club', state: 'glow' }, { rank: 'Q', suit: 'club', state: 'locked' }] },
            { status: 'Only the exact next club keeps the staircase climbing.', pile: [{ rank: '9', suit: 'club' }, { rank: '10', suit: 'club', state: 'glow' }] },
          ],
        },
      ],
    },

    {
      id: 'specials',
      kicker: 'Special cards',
      title: 'The 8 washes. The Jack calls direction.',
      lede: 'Two ranks bend the rules the moment they hit the table.',
      type: 'specials',
      specials: [
        {
          name: 'The 8 — “toilet”',
          desc: 'Yes, it’s the toilet card. Play an 8 and the table flushes: the pile clears, the round ends, and you lead the next one — squeaky clean. Grabbing the lead is the point, so don’t waste it on a low card.',
          cards: [{ rank: '8', suit: 'spade' }],
        },
        {
          name: 'The Jack — direction',
          desc: 'Play a Jack and you call the direction: up (toward the 2) or down (toward the 3). The flip can change which end is strong, but the Jack never loses track of which way is up — even when everyone else does.',
          cards: [{ rank: 'J', suit: 'heart' }],
        },
      ],
    },

    {
      id: 'joker',
      kicker: 'The wildcard',
      title: 'The Joker beats anything — almost.',
      lede: 'The Joker is wild: it stands in for any card, in any combo. A lone Joker beats a lone 2 — and only the 3 of spades beats a lone Joker.',
      felt: true,
      type: 'jokers',
      caption: 'The only moment the 3♠ matters: the smallest card in the deck, built to assassinate the biggest.',
      duel: {
        joker: { joker: true },
        slayer: { rank: '3', suit: 'spade' },
      },
      run: {
        cards: [{ rank: '5', suit: 'diamond' }, { joker: true }, { rank: '7', suit: 'diamond' }],
        note: 'In a combo it’s a chameleon — here the Joker plays the 6♦ to complete a staircase.',
      },
    },

    {
      id: 'flip',
      kicker: 'The reversal',
      title: 'Four cards turn the world upside down.',
      lede: 'Play a quad and the entire hierarchy inverts. Weak becomes strong: the 2 and 3 trade places.',
      type: 'anim',
      caption: 'Count to four, or get caught with your pants down.',
      examples: [
        {
          title: 'The flip',
          speed: 2000,
          frames: [
            { status: 'Normally: the 3 is the runt, the 2 is king.', ladder: 'normal' },
            { status: '<b>Tommy</b> drops four 5s at once.', ladder: 'normal', pile: [{ rank: '5', suit: 'spade', state: 'glow' }, { rank: '5', suit: 'heart', state: 'glow' }, { rank: '5', suit: 'club', state: 'glow' }, { rank: '5', suit: 'diamond', state: 'glow' }] },
            { status: '💥 <b>The flip.</b> The entire hierarchy inverts.', ladder: 'flipped', pile: [{ rank: '5', suit: 'spade' }, { rank: '5', suit: 'heart' }, { rank: '5', suit: 'club' }, { rank: '5', suit: 'diamond' }] },
            { status: 'Now the <b>3 is your strongest card</b> and the <b>2 is nearly worthless</b>.', note: 'Always count to four — a flip is one quad away.', ladder: 'flipped' },
          ],
        },
        {
          title: '…and back again',
          speed: 2000,
          frames: [
            { status: 'While the game’s flipped, the lowly 3 wears the crown.', ladder: 'flipped' },
            { status: '<b>Will</b> lays down four 9s.', ladder: 'flipped', pile: [{ rank: '9', suit: 'spade', state: 'glow' }, { rank: '9', suit: 'heart', state: 'glow' }, { rank: '9', suit: 'club', state: 'glow' }, { rank: '9', suit: 'diamond', state: 'glow' }] },
            { status: '💥 Flipped back. The 2 is king again, the 3 demoted to runt.', ladder: 'normal', pile: [{ rank: '9', suit: 'spade' }, { rank: '9', suit: 'heart' }, { rank: '9', suit: 'club' }, { rank: '9', suit: 'diamond' }] },
            { status: 'Every quad swings the whole world over. Dizzy yet?', ladder: 'normal' },
          ],
        },
      ],
    },

    {
      id: 'triples',
      kicker: 'Triple triggers',
      title: '666 dumps red. KKK dumps black.',
      lede: 'Some triples don’t just beat the pile — they tax the whole table. Three 6s and everyone discards every red card; three Kings and everyone sheds every black one.',
      felt: true,
      type: 'triggers',
      caption: 'Three real 6s or Ks only — a Joker’s too cool to file the paperwork. (6-6-Joker is a legal play; it just won’t fire the dump.)',
      triggers: [
        {
          name: '666 → everyone dumps red',
          cards: [{ rank: '6', suit: 'club' }, { rank: '6', suit: 'spade' }, { rank: '6', suit: 'diamond' }],
          dump: { rank: 'Q', suit: 'heart' },
        },
        {
          name: 'KKK → everyone dumps black',
          cards: [{ rank: 'K', suit: 'heart' }, { rank: 'K', suit: 'diamond' }, { rank: 'K', suit: 'club' }],
          dump: { rank: '9', suit: 'spade' },
        },
      ],
    },

    {
      id: 'cantgoout',
      kicker: 'The trap',
      title: 'Don’t finish on a 2, an 8, or the Joker.',
      lede: 'These three divas refuse to make a quiet exit. Go out on any of them and you don’t win — it’s an instant loss for the round, even if you’d otherwise have finished first.',
      type: 'cards',
      cards: [
        { rank: '2', suit: 'spade' },
        { rank: '8', suit: 'heart' },
        { joker: true },
      ],
      caption: 'Same goes for two 2s, two 8s, or a Joker + 2. Holding a Joker and a 10? Play the Joker first, then bow out clean on the 10.',
    },

    {
      id: 'strategy',
      kicker: 'How to win',
      title: 'Dump the weak. Win the lead. Hit in bunches.',
      lede: 'Three habits that separate the Millionaire from the Big Poor — and the whole skill is reading which one matters right now.',
      felt: true,
      type: 'list',
      items: [
        { h: 'Bleed off weak cards', p: 'Shed your 3s, 4s and 5s while the stakes are low. Nobody wants to be the one left holding the runts when the music stops.' },
        { h: 'Win the lead — it’s optionality', p: 'Leading lets you set the format and dump what you want. Never lead a lone 3, though: nobody passes on it, so you gain precisely nothing.' },
        { h: 'Empty your hand in bunches', p: 'Play 3-4-5 as one staircase, don’t dribble it out a card at a time. And keep the 3♠ in your pocket — it’s your Joker-killer.' },
      ],
    },

    {
      id: 'players',
      kicker: 'At the table',
      title: 'Best with 4–5. Last place pays.',
      lede: 'Daifugo sings with four or five players. Fewer than four turns into a haymaker brawl — too many big combos. Six or more and it collapses into singles and doubles; the fun rules barely fire.',
      type: 'cards',
      cards: [
        { faceUp: false }, { faceUp: false }, { faceUp: false },
        { faceUp: false }, { faceUp: false },
      ],
      caption: 'The loser owes a punishment — a shot, a dare, whatever you cook up. Everyone ends up the Big Poor eventually.',
    },

    {
      id: 'cheatsheet',
      kicker: 'Quick reference',
      title: 'The whole game on one card.',
      lede: 'Everything above, abridged for the hungover.',
      felt: true,
      type: 'cheatsheet',
      rows: [
        { k: 'Goal', v: 'First to empty your hand wins; last one holding loses.' },
        { k: 'Ranking', v: '3 low → 2 high; the Joker beats all.' },
        { k: 'Beating a play', v: 'Strictly greater, never ties; needn’t be sequential.' },
        { k: 'Passing', v: 'Pass once = out for the rest of that round.' },
        { k: 'Formats', v: 'Single / Pair / Trips / Quads / Staircase (3+, same suit).' },
        { k: 'Starter', v: 'Holder of the 3♦ leads the first round.' },
        { k: 'The 8', v: 'Washes the table, ends the round — you start the next.' },
        { k: 'The Jack', v: 'Sets direction: up = toward 2, down = toward 3.' },
        { k: 'The Joker', v: 'Wild; beats a lone 2; only the 3♠ beats a lone Joker.' },
        { k: 'Quads', v: 'Flip the whole game — 2 ↔ 3 swap weak/strong.' },
        { k: '666 / KKK', v: 'Everyone dumps red / dumps black.' },
        { k: 'Can’t go out on', v: '2, 8, or Joker — auto-loss.' },
        { k: 'Best with', v: '4–5 players.' },
      ],
    },
  ],

  footer: 'A visual guide to Daifugo. Built as a static site — content lives in <code>js/content.js</code>.',
};
