/* ==========================================================================
   Purble Place Tribute Engine (Comfy Cakes · Purble Pairs · Purble Shop)
   Bilingual TR/EN, dark minimal styling, zero external dependencies
   ========================================================================== */

export type PurbleLang = "tr" | "en";
type SubMode = "cakes" | "pairs" | "shop";

interface CakeSpec {
  shape: number;    // 0: square, 1: round, 2: heart
  batter: number;   // 0: vanilla, 1: cocoa, 2: berry
  frosting: number; // 0: cream, 1: caramel, 2: plum
  topping: number;  // 0: star, 1: berry, 2: sprinkle
}

const LABELS = {
  tr: {
    modes: { cakes: "Pasta Fabrikası", pairs: "Eşleştirme", shop: "Tahmin (Shop)" },
    cakes: {
      sub: "Hedef siparişe göre katmanları seç ve servis et",
      target: "HEDEF SİPARİŞ",
      yours: "SENİN PASTAN",
      shape: "Kalıp",
      batter: "Kek",
      frosting: "Krema",
      topping: "Süs",
      shapes: ["Kare", "Yuvarlak", "Kalp"],
      batters: ["Vanilya", "Kakaolu", "Çilekli"],
      frostings: ["Beyaz", "Karamel", "Böğürtlen"],
      toppings: ["Yıldız ★", "Kiraz ●", "Konfeti ✦"],
      serve: "Servis Et",
      newOrder: "Yeni Sipariş",
      score: "SKOR",
      streak: "SERİ",
      hit: "Harika! Sipariş eksiksiz teslim edildi.",
      miss: "Malzemeler tam eşleşmedi — hedefi kontrol et!"
    },
    pairs: {
      sub: "Tüm 8 çifti en az hamlede eşleştir",
      moves: "HAMLE",
      matched: "ÇİFT",
      reset: "Yeniden Dağıt",
      won: (m: number) => `Tebrikler! ${m} hamlede tüm çiftler bulundu.`
    },
    shop: {
      sub: "4 gizli parçayı bul · ● doğru yer · ○ yanlış yer (6 hak)",
      slots: ["Şapka", "Göz", "Burun", "Ağız"],
      opts: [
        ["▲", "■", "●", "◆"],
        ["◉", "◎", "◐", "✦"],
        ["▾", "▴", "▪", "◈"],
        ["◡", "▭", "〰", "⌣"]
      ],
      guess: "Tahmin Et",
      reset: "Yeni Bulmaca",
      tries: "HAK",
      won: (n: number) => `Buldun! ${n}. denemede karakter çözüldü.`,
      lost: "Haklar bitti! Gizli kombinasyon yukarıda."
    }
  },
  en: {
    modes: { cakes: "Comfy Cakes", pairs: "Purble Pairs", shop: "Purble Shop" },
    cakes: {
      sub: "Match the target order layer-by-layer and serve",
      target: "TARGET ORDER",
      yours: "YOUR CAKE",
      shape: "Pan",
      batter: "Batter",
      frosting: "Icing",
      topping: "Topping",
      shapes: ["Square", "Round", "Heart"],
      batters: ["Vanilla", "Cocoa", "Berry"],
      frostings: ["Cream", "Caramel", "Plum"],
      toppings: ["Star ★", "Cherry ●", "Sparkle ✦"],
      serve: "Serve Cake",
      newOrder: "Skip Order",
      score: "SCORE",
      streak: "STREAK",
      hit: "Perfect! Order delivered cleanly.",
      miss: "Mismatch — check the target order carefully!"
    },
    pairs: {
      sub: "Match all 8 pairs in the fewest moves",
      moves: "MOVES",
      matched: "PAIRS",
      reset: "Reshuffle",
      won: (m: number) => `Cleared! All pairs matched in ${m} moves.`
    },
    shop: {
      sub: "Crack the 4 hidden features · ● exact · ○ wrong slot (6 tries)",
      slots: ["Hat", "Eyes", "Nose", "Mouth"],
      opts: [
        ["▲", "■", "●", "◆"],
        ["◉", "◎", "◐", "✦"],
        ["▾", "▴", "▪", "◈"],
        ["◡", "▭", "〰", "⌣"]
      ],
      guess: "Check Guess",
      reset: "New Puzzle",
      tries: "TRIES",
      won: (n: number) => `Solved in ${n} tries!`,
      lost: "Out of tries! Secret pattern revealed above."
    }
  }
} as const;

const BATTER_COLORS = ["#c8c2b2", "#6a5244", "#b87a8c"];
const FROSTING_COLORS = ["#eceef3", "#c9a87c", "#9c82b8"];

function renderCakeSvg(spec: CakeSpec): string {
  const bCol = BATTER_COLORS[spec.batter];
  const fCol = FROSTING_COLORS[spec.frosting];

  let baseSvg = "";
  let icingSvg = "";
  if (spec.shape === 0) {
    baseSvg = `<rect x="26" y="42" width="68" height="44" rx="6" fill="${bCol}" stroke="rgba(255,255,255,0.22)" />`;
    icingSvg = `<path d="M26 48 Q38 58 50 48 T74 48 T94 48 L94 42 Q94 36 88 36 L32 36 Q26 36 26 42 Z" fill="${fCol}" />`;
  } else if (spec.shape === 1) {
    baseSvg = `<ellipse cx="60" cy="78" rx="35" ry="12" fill="${bCol}" /><rect x="25" y="44" width="70" height="34" fill="${bCol}" /><ellipse cx="60" cy="44" rx="35" ry="12" fill="${fCol}" stroke="rgba(255,255,255,0.2)" />`;
    icingSvg = `<path d="M25 46 Q35 58 45 49 T65 50 T85 49 T95 46 L95 44 L25 44 Z" fill="${fCol}" />`;
  } else {
    baseSvg = `<path d="M60 88 C30 70 22 52 28 40 C34 29 50 31 60 43 C70 31 86 29 92 40 C98 52 90 70 60 88 Z" fill="${bCol}" stroke="rgba(255,255,255,0.22)" />`;
    icingSvg = `<path d="M60 66 C42 56 34 47 38 40 C42 34 52 36 60 45 C68 36 78 34 82 40 C86 47 78 56 60 66 Z" fill="${fCol}" opacity="0.92" />`;
  }

  let topSvg = "";
  if (spec.topping === 0) {
    topSvg = `<text x="60" y="32" text-anchor="middle" font-size="18" fill="#f4f6fa">★</text>`;
  } else if (spec.topping === 1) {
    topSvg = `<circle cx="48" cy="34" r="5" fill="#e58f8f" /><circle cx="60" cy="30" r="5.5" fill="#e58f8f" /><circle cx="72" cy="34" r="5" fill="#e58f8f" />`;
  } else {
    topSvg = `<text x="60" y="32" text-anchor="middle" font-size="17" fill="#dce2ee">✦ ✦ ✦</text>`;
  }

  return `<svg viewBox="0 0 120 100" width="120" height="100" aria-hidden="true">
    <ellipse cx="60" cy="90" rx="44" ry="6" fill="rgba(255,255,255,0.08)" />
    ${baseSvg}
    ${icingSvg}
    ${topSvg}
  </svg>`;
}

export function mountPurblePlace(root: HTMLElement, initialLang: PurbleLang) {
  let lang: PurbleLang = initialLang;
  let mode: SubMode = "cakes";

  // Comfy Cakes state
  const randSpec = (): CakeSpec => ({
    shape: Math.floor(Math.random() * 3),
    batter: Math.floor(Math.random() * 3),
    frosting: Math.floor(Math.random() * 3),
    topping: Math.floor(Math.random() * 3)
  });
  let targetCake: CakeSpec = randSpec();
  let playerCake: CakeSpec = { shape: 0, batter: 0, frosting: 0, topping: 0 };
  let cakeScore = 0;
  let cakeStreak = 0;
  let cakeMsg = "";

  // Purble Pairs state
  const PAIR_SYMBOLS = ["★", "◆", "●", "▲", "✦", "❖", "✿", "♛"];
  interface PairCard {
    sym: string;
    flipped: boolean;
    matched: boolean;
  }
  let pairDeck: PairCard[] = [];
  let pairSelected: number[] = [];
  let pairMoves = 0;
  let pairLock = false;

  function resetPairs() {
    const raw = [...PAIR_SYMBOLS, ...PAIR_SYMBOLS];
    for (let i = raw.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [raw[i], raw[j]] = [raw[j], raw[i]];
    }
    pairDeck = raw.map((sym) => ({ sym, flipped: false, matched: false }));
    pairSelected = [];
    pairMoves = 0;
    pairLock = false;
  }

  // Purble Shop (Mastermind) state
  const MAX_TRIES = 6;
  let shopSecret: number[] = [];
  let shopCurrent: number[] = [0, 0, 0, 0];
  let shopHistory: { guess: number[]; exact: number; partial: number }[] = [];
  let shopStatus: "playing" | "won" | "lost" = "playing";

  function resetShop() {
    shopSecret = Array.from({ length: 4 }, () => Math.floor(Math.random() * 4));
    shopCurrent = [0, 0, 0, 0];
    shopHistory = [];
    shopStatus = "playing";
  }

  function submitShopGuess() {
    if (shopStatus !== "playing") return;
    const guess = [...shopCurrent];
    let exact = 0;
    const sRem: number[] = [];
    const gRem: number[] = [];
    for (let i = 0; i < 4; i++) {
      if (guess[i] === shopSecret[i]) exact++;
      else {
        sRem.push(shopSecret[i]);
        gRem.push(guess[i]);
      }
    }
    let partial = 0;
    for (const g of gRem) {
      const idx = sRem.indexOf(g);
      if (idx !== -1) {
        partial++;
        sRem.splice(idx, 1);
      }
    }
    shopHistory.push({ guess, exact, partial });
    if (exact === 4) shopStatus = "won";
    else if (shopHistory.length >= MAX_TRIES) shopStatus = "lost";
    render();
  }

  function render() {
    const t = LABELS[lang];
    root.innerHTML = "";

    // Sub-mode switcher bar
    const bar = document.createElement("div");
    bar.className = "arc-subtabs";
    (["cakes", "pairs", "shop"] as SubMode[]).forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `nf-mini-btn ${mode === m ? "is-active" : ""}`;
      b.textContent = t.modes[m];
      b.onclick = () => {
        mode = m;
        render();
      };
      bar.appendChild(b);
    });
    root.appendChild(bar);

    if (mode === "cakes") renderCakes(t.cakes);
    else if (mode === "pairs") renderPairs(t.pairs);
    else renderShop(t.shop);
  }

  function renderCakes(c: (typeof LABELS)["tr"]["cakes"] | (typeof LABELS)["en"]["cakes"]) {
    const wrap = document.createElement("div");
    wrap.className = "pp-wrap";
    wrap.innerHTML = `
      <div class="nf-game-head">
        <div>
          <h2 class="nf-game-title">PURBLE_PLACE // ${LABELS[lang].modes.cakes.toUpperCase()}</h2>
          <p class="nf-game-sub">${c.sub}</p>
        </div>
        <div class="nf-scores">
          <div class="nf-score-pill"><span>${c.score}</span><strong>${cakeScore}</strong></div>
          <div class="nf-score-pill"><span>${c.streak}</span><strong>${cakeStreak}</strong></div>
        </div>
      </div>
      <div class="pp-cake-stage">
        <div class="pp-cake-box">
          <span class="pp-cake-label">${c.target}</span>
          ${renderCakeSvg(targetCake)}
          <span class="pp-cake-desc">${c.shapes[targetCake.shape]} · ${c.batters[targetCake.batter]} · ${c.frostings[targetCake.frosting]} · ${c.toppings[targetCake.topping]}</span>
        </div>
        <div class="pp-cake-box pp-cake-box--active">
          <span class="pp-cake-label">${c.yours}</span>
          ${renderCakeSvg(playerCake)}
          <span class="pp-cake-desc">${c.shapes[playerCake.shape]} · ${c.batters[playerCake.batter]} · ${c.frostings[playerCake.frosting]} · ${c.toppings[playerCake.topping]}</span>
        </div>
      </div>
      <div class="pp-controls" id="pp-cake-controls"></div>
      <div class="pp-footer-row">
        <button type="button" class="nf-play-btn" id="pp-serve">${c.serve}</button>
        <button type="button" class="nf-mini-btn" id="pp-skip">${c.newOrder}</button>
        <span class="ms-status">${cakeMsg}</span>
      </div>
    `;
    root.appendChild(wrap);

    const ctrl = wrap.querySelector("#pp-cake-controls")!;
    const rows: { key: keyof CakeSpec; label: string; options: readonly string[] }[] = [
      { key: "shape", label: c.shape, options: c.shapes },
      { key: "batter", label: c.batter, options: c.batters },
      { key: "frosting", label: c.frosting, options: c.frostings },
      { key: "topping", label: c.topping, options: c.toppings }
    ];

    rows.forEach((row) => {
      const rEl = document.createElement("div");
      rEl.className = "pp-ctrl-row";
      const lbl = document.createElement("span");
      lbl.className = "pp-ctrl-lbl";
      lbl.textContent = row.label;
      rEl.appendChild(lbl);

      const opts = document.createElement("div");
      opts.className = "pp-ctrl-opts";
      row.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `nf-mini-btn ${playerCake[row.key] === idx ? "is-active" : ""}`;
        btn.textContent = optText;
        btn.onclick = () => {
          playerCake[row.key] = idx;
          cakeMsg = "";
          render();
        };
        opts.appendChild(btn);
      });
      rEl.appendChild(opts);
      ctrl.appendChild(rEl);
    });

    wrap.querySelector("#pp-serve")?.addEventListener("click", () => {
      const ok =
        playerCake.shape === targetCake.shape &&
        playerCake.batter === targetCake.batter &&
        playerCake.frosting === targetCake.frosting &&
        playerCake.topping === targetCake.topping;
      if (ok) {
        cakeStreak++;
        cakeScore += 100 + (cakeStreak - 1) * 25;
        cakeMsg = c.hit;
        targetCake = randSpec();
      } else {
        cakeStreak = 0;
        cakeMsg = c.miss;
      }
      render();
    });

    wrap.querySelector("#pp-skip")?.addEventListener("click", () => {
      cakeStreak = 0;
      cakeMsg = "";
      targetCake = randSpec();
      render();
    });
  }

  function renderPairs(p: (typeof LABELS)["tr"]["pairs"] | (typeof LABELS)["en"]["pairs"]) {
    const matchedPairs = pairDeck.filter((c) => c.matched).length / 2;
    const allWon = matchedPairs === PAIR_SYMBOLS.length;

    const wrap = document.createElement("div");
    wrap.className = "pp-wrap";
    wrap.innerHTML = `
      <div class="nf-game-head">
        <div>
          <h2 class="nf-game-title">PURBLE_PLACE // ${LABELS[lang].modes.pairs.toUpperCase()}</h2>
          <p class="nf-game-sub">${p.sub}</p>
        </div>
        <div class="nf-scores">
          <div class="nf-score-pill"><span>${p.moves}</span><strong>${pairMoves}</strong></div>
          <div class="nf-score-pill"><span>${p.matched}</span><strong>${matchedPairs}/8</strong></div>
        </div>
      </div>
      <div class="ms-controls">
        <span class="ms-status">${allWon ? p.won(pairMoves) : ""}</span>
        <button type="button" class="nf-mini-btn" id="pp-pairs-reset">${p.reset}</button>
      </div>
      <div class="pp-pairs-wrap">
        <div class="pp-pairs-grid" id="pp-pairs-grid"></div>
      </div>
    `;
    root.appendChild(wrap);

    const grid = wrap.querySelector("#pp-pairs-grid")!;
    pairDeck.forEach((card, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pp-pair-tile ${card.flipped || card.matched ? "is-open" : ""} ${card.matched ? "is-matched" : ""}`;
      btn.textContent = card.flipped || card.matched ? card.sym : "?";
      btn.onclick = () => {
        if (pairLock || card.flipped || card.matched) return;
        card.flipped = true;
        pairSelected.push(idx);
        render();
        if (pairSelected.length === 2) {
          pairMoves++;
          const [a, b] = pairSelected;
          if (pairDeck[a].sym === pairDeck[b].sym) {
            pairDeck[a].matched = true;
            pairDeck[b].matched = true;
            pairSelected = [];
            render();
          } else {
            pairLock = true;
            window.setTimeout(() => {
              pairDeck[a].flipped = false;
              pairDeck[b].flipped = false;
              pairSelected = [];
              pairLock = false;
              render();
            }, 620);
          }
        }
      };
      grid.appendChild(btn);
    });

    wrap.querySelector("#pp-pairs-reset")?.addEventListener("click", () => {
      resetPairs();
      render();
    });
  }

  function renderShop(s: (typeof LABELS)["tr"]["shop"] | (typeof LABELS)["en"]["shop"]) {
    const wrap = document.createElement("div");
    wrap.className = "pp-wrap";
    const statusText =
      shopStatus === "won"
        ? s.won(shopHistory.length)
        : shopStatus === "lost"
          ? s.lost
          : "";

    const secretReveal =
      shopStatus === "playing"
        ? [0, 1, 2, 3].map(() => `<span class="pp-shop-secret">?</span>`).join("")
        : shopSecret
            .map((v, i) => `<span class="pp-shop-secret is-shown">${s.opts[i][v]}</span>`)
            .join("");

    wrap.innerHTML = `
      <div class="nf-game-head">
        <div>
          <h2 class="nf-game-title">PURBLE_PLACE // ${LABELS[lang].modes.shop.toUpperCase()}</h2>
          <p class="nf-game-sub">${s.sub}</p>
        </div>
        <div class="nf-scores">
          <div class="nf-score-pill"><span>${s.tries}</span><strong>${shopHistory.length}/${MAX_TRIES}</strong></div>
        </div>
      </div>

      <div class="pp-shop-top">
        <div class="pp-shop-secret-row">${secretReveal}</div>
        <button type="button" class="nf-mini-btn" id="pp-shop-reset">${s.reset}</button>
      </div>

      <div class="pp-shop-picker" id="pp-shop-picker"></div>

      <div class="pp-footer-row">
        <button type="button" class="nf-play-btn" id="pp-shop-submit" ${shopStatus !== "playing" ? "disabled" : ""}>${s.guess}</button>
        <span class="ms-status">${statusText}</span>
      </div>

      <div class="pp-shop-history" id="pp-shop-history"></div>
    `;
    root.appendChild(wrap);

    const picker = wrap.querySelector("#pp-shop-picker")!;
    for (let slot = 0; slot < 4; slot++) {
      const col = document.createElement("div");
      col.className = "pp-shop-slot";
      const lbl = document.createElement("span");
      lbl.className = "pp-ctrl-lbl";
      lbl.textContent = s.slots[slot];
      col.appendChild(lbl);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pp-shop-cycle";
      btn.textContent = s.opts[slot][shopCurrent[slot]];
      btn.onclick = () => {
        if (shopStatus !== "playing") return;
        shopCurrent[slot] = (shopCurrent[slot] + 1) % 4;
        render();
      };
      col.appendChild(btn);
      picker.appendChild(col);
    }

    const hist = wrap.querySelector("#pp-shop-history")!;
    shopHistory.forEach((row, idx) => {
      const r = document.createElement("div");
      r.className = "pp-hist-row";
      const symbols = row.guess.map((v, i) => s.opts[i][v]).join("  ");
      const pegs = "●".repeat(row.exact) + "○".repeat(row.partial) + "·".repeat(4 - row.exact - row.partial);
      r.innerHTML = `<span class="pp-hist-idx">#${idx + 1}</span><span class="pp-hist-syms">${symbols}</span><span class="pp-hist-pegs">${pegs}</span>`;
      hist.appendChild(r);
    });

    wrap.querySelector("#pp-shop-submit")?.addEventListener("click", submitShopGuess);
    wrap.querySelector("#pp-shop-reset")?.addEventListener("click", () => {
      resetShop();
      render();
    });
  }

  resetPairs();
  resetShop();
  render();

  return {
    setLang(nextLang: PurbleLang) {
      lang = nextLang;
      render();
    },
    setMode(nextMode: SubMode) {
      mode = nextMode;
      render();
    }
  };
}
