/* ==========================================================================
   Windows 7 Classic Card Suite: Klondike Solitaire · Spider Solitaire · FreeCell
   Click-to-select & click-to-move + double-click auto-to-foundation
   ========================================================================== */

export type CardLang = "tr" | "en";
export type CardVariant = "klondike" | "spider" | "freecell";

type Suit = "♠" | "♥" | "♣" | "♦";

interface Card {
  id: number;
  suit: Suit;
  rank: number; // 1 (A) .. 13 (K)
  faceUp: boolean;
}

const SUITS: Suit[] = ["♠", "♥", "♣", "♦"];
const RANKS = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const isRed = (s: Suit) => s === "♥" || s === "♦";
const cardLabel = (c: Card) => `${RANKS[c.rank]}${c.suit}`;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeStandardDeck(): Card[] {
  const deck: Card[] = [];
  let id = 1;
  for (const suit of SUITS) {
    for (let rank = 1; rank <= 13; rank++) {
      deck.push({ id: id++, suit, rank, faceUp: false });
    }
  }
  return shuffle(deck);
}

const TEXT = {
  tr: {
    modes: { klondike: "Solitaire", spider: "Spider Solitaire", freecell: "FreeCell" },
    klondikeSub: "Kart seçip hedefe tıkla · Çift tıkla yuvaya gönder",
    spiderSub: "Tek tür (♠) · K→A dizilerini tamamla (8 seri = galibiyet)",
    freecellSub: "4 serbest hücre + 4 yuva · Çift tıkla yuvaya gönder",
    moves: "HAMLE",
    done: "TAMAM",
    stock: "DESTE",
    newDeal: "Yeni Dağıtım",
    won: "TEBRİKLER! TÜM KARTLAR TAMAMLANDI.",
    emptyStock: "↺"
  },
  en: {
    modes: { klondike: "Solitaire", spider: "Spider Solitaire", freecell: "FreeCell" },
    klondikeSub: "Click to select & move · Double-click to send to foundation",
    spiderSub: "1-Suit (♠) · Complete K→A runs (8 completed sets to win)",
    freecellSub: "4 free cells + 4 foundations · Double-click to auto-move",
    moves: "MOVES",
    done: "SETS",
    stock: "STOCK",
    newDeal: "New Deal",
    won: "CONGRATULATIONS! BOARD CLEARED.",
    emptyStock: "↺"
  }
} as const;

type SelSource =
  | { zone: "waste" }
  | { zone: "free"; idx: number }
  | { zone: "tab"; col: number; cardIdx: number };

export function mountCardGames(root: HTMLElement, initialLang: CardLang) {
  let lang: CardLang = initialLang;
  let variant: CardVariant = "klondike";
  let moves = 0;
  let selected: SelSource | null = null;
  let won = false;

  // Klondike state
  let kStock: Card[] = [];
  let kWaste: Card[] = [];
  let kFound: Card[][] = [[], [], [], []];
  let kTab: Card[][] = [];

  // Spider (1-suit ♠, 104 cards) state
  let sStock: Card[] = [];
  let sTab: Card[][] = [];
  let sCompleted = 0;

  // FreeCell state
  let fFree: (Card | null)[] = [null, null, null, null];
  let fFound: Card[][] = [[], [], [], []];
  let fTab: Card[][] = [];

  function dealKlondike() {
    const deck = makeStandardDeck();
    kTab = Array.from({ length: 7 }, () => []);
    let ptr = 0;
    for (let col = 0; col < 7; col++) {
      for (let r = 0; r <= col; r++) {
        const card = deck[ptr++];
        card.faceUp = r === col;
        kTab[col].push(card);
      }
    }
    kStock = deck.slice(ptr).map((c) => ({ ...c, faceUp: false }));
    kWaste = [];
    kFound = [[], [], [], []];
    moves = 0;
    selected = null;
    won = false;
  }

  function dealSpider() {
    const deck: Card[] = [];
    let id = 1;
    for (let d = 0; d < 8; d++) {
      for (let rank = 1; rank <= 13; rank++) {
        deck.push({ id: id++, suit: "♠", rank, faceUp: false });
      }
    }
    const shuffled = shuffle(deck);
    sTab = Array.from({ length: 10 }, () => []);
    let ptr = 0;
    for (let col = 0; col < 10; col++) {
      const count = col < 4 ? 6 : 5;
      for (let r = 0; r < count; r++) {
        const card = shuffled[ptr++];
        card.faceUp = r === count - 1;
        sTab[col].push(card);
      }
    }
    sStock = shuffled.slice(ptr);
    sCompleted = 0;
    moves = 0;
    selected = null;
    won = false;
  }

  function dealFreeCell() {
    const deck = makeStandardDeck().map((c) => ({ ...c, faceUp: true }));
    fTab = Array.from({ length: 8 }, () => []);
    deck.forEach((card, i) => {
      fTab[i % 8].push(card);
    });
    fFree = [null, null, null, null];
    fFound = [[], [], [], []];
    moves = 0;
    selected = null;
    won = false;
  }

  function resetCurrent() {
    if (variant === "klondike") dealKlondike();
    else if (variant === "spider") dealSpider();
    else dealFreeCell();
    render();
  }

  // ---- Klondike Moves ----
  function kDrawStock() {
    selected = null;
    if (kStock.length > 0) {
      const card = kStock.pop()!;
      card.faceUp = true;
      kWaste.push(card);
      moves++;
    } else if (kWaste.length > 0) {
      kStock = kWaste.reverse().map((c) => ({ ...c, faceUp: false }));
      kWaste = [];
      moves++;
    }
    render();
  }

  function canStackAlt(moving: Card, targetTop: Card | undefined): boolean {
    if (!targetTop) return moving.rank === 13;
    return targetTop.faceUp && isRed(moving.suit) !== isRed(targetTop.suit) && moving.rank === targetTop.rank - 1;
  }

  function canToFoundation(card: Card, pile: Card[]): boolean {
    if (pile.length === 0) return card.rank === 1;
    const top = pile[pile.length - 1];
    return top.suit === card.suit && card.rank === top.rank + 1;
  }

  function kTryAutoFoundation(src: SelSource): boolean {
    let card: Card | undefined;
    if (src.zone === "waste") card = kWaste[kWaste.length - 1];
    else if (src.zone === "tab" && src.cardIdx === kTab[src.col].length - 1) {
      card = kTab[src.col][src.cardIdx];
    }
    if (!card) return false;
    const fIdx = kFound.findIndex((p) => canToFoundation(card!, p));
    if (fIdx === -1) return false;

    if (src.zone === "waste") kWaste.pop();
    else if (src.zone === "tab") {
      kTab[src.col].pop();
      const top = kTab[src.col][kTab[src.col].length - 1];
      if (top) top.faceUp = true;
    }
    kFound[fIdx].push(card);
    moves++;
    selected = null;
    if (kFound.every((p) => p.length === 13)) won = true;
    render();
    return true;
  }

  function kMoveToFoundation(fIdx: number) {
    if (!selected) return;
    let card: Card | undefined;
    if (selected.zone === "waste") card = kWaste[kWaste.length - 1];
    else if (selected.zone === "tab" && selected.cardIdx === kTab[selected.col].length - 1) {
      card = kTab[selected.col][selected.cardIdx];
    }
    if (!card || !canToFoundation(card, kFound[fIdx])) {
      selected = null;
      render();
      return;
    }
    if (selected.zone === "waste") kWaste.pop();
    else if (selected.zone === "tab") {
      kTab[selected.col].pop();
      const top = kTab[selected.col][kTab[selected.col].length - 1];
      if (top) top.faceUp = true;
    }
    kFound[fIdx].push(card);
    moves++;
    selected = null;
    if (kFound.every((p) => p.length === 13)) won = true;
    render();
  }

  function kMoveToTab(destCol: number) {
    if (!selected) return;
    const dest = kTab[destCol];
    const destTop = dest[dest.length - 1];

    if (selected.zone === "waste") {
      const card = kWaste[kWaste.length - 1];
      if (card && canStackAlt(card, destTop)) {
        kWaste.pop();
        dest.push(card);
        moves++;
      }
    } else if (selected.zone === "tab" && selected.col !== destCol) {
      const srcCol = kTab[selected.col];
      const moving = srcCol.slice(selected.cardIdx);
      if (moving.length > 0 && canStackAlt(moving[0], destTop)) {
        srcCol.splice(selected.cardIdx);
        dest.push(...moving);
        const newTop = srcCol[srcCol.length - 1];
        if (newTop) newTop.faceUp = true;
        moves++;
      }
    }
    selected = null;
    render();
  }

  // ---- Spider Moves ----
  function isSpiderRun(cards: Card[]): boolean {
    for (let i = 0; i < cards.length - 1; i++) {
      if (!cards[i].faceUp || !cards[i + 1].faceUp) return false;
      if (cards[i].rank !== cards[i + 1].rank + 1) return false;
    }
    return cards.length > 0 && cards[0].faceUp;
  }

  function sCheckComplete(colIdx: number) {
    const col = sTab[colIdx];
    if (col.length < 13) return;
    const tail = col.slice(col.length - 13);
    if (tail[0].rank === 13 && isSpiderRun(tail)) {
      col.splice(col.length - 13);
      const top = col[col.length - 1];
      if (top) top.faceUp = true;
      sCompleted++;
      if (sCompleted === 8) won = true;
    }
  }

  function sDealRow() {
    if (sStock.length < 10) return;
    selected = null;
    for (let col = 0; col < 10; col++) {
      const c = sStock.pop()!;
      c.faceUp = true;
      sTab[col].push(c);
      sCheckComplete(col);
    }
    moves++;
    render();
  }

  function sMoveToTab(destCol: number) {
    if (!selected || selected.zone !== "tab" || selected.col === destCol) {
      selected = null;
      render();
      return;
    }
    const srcCol = sTab[selected.col];
    const moving = srcCol.slice(selected.cardIdx);
    const dest = sTab[destCol];
    const destTop = dest[dest.length - 1];
    if (isSpiderRun(moving) && (!destTop || destTop.rank === moving[0].rank + 1)) {
      srcCol.splice(selected.cardIdx);
      dest.push(...moving);
      const top = srcCol[srcCol.length - 1];
      if (top) top.faceUp = true;
      sCheckComplete(destCol);
      moves++;
    }
    selected = null;
    render();
  }

  // ---- FreeCell Moves ----
  function isFreeCellSeq(cards: Card[]): boolean {
    for (let i = 0; i < cards.length - 1; i++) {
      if (isRed(cards[i].suit) === isRed(cards[i + 1].suit)) return false;
      if (cards[i].rank !== cards[i + 1].rank + 1) return false;
    }
    return cards.length > 0;
  }

  function fcMaxMove(destEmpty: boolean): number {
    const emptyFree = fFree.filter((c) => c === null).length;
    const emptyCols = fTab.filter((c) => c.length === 0).length - (destEmpty ? 1 : 0);
    return (emptyFree + 1) * Math.pow(2, Math.max(0, emptyCols));
  }

  function fcTryAutoFoundation(src: SelSource): boolean {
    let card: Card | null = null;
    if (src.zone === "free") card = fFree[src.idx];
    else if (src.zone === "tab" && src.cardIdx === fTab[src.col].length - 1) {
      card = fTab[src.col][src.cardIdx];
    }
    if (!card) return false;
    const fIdx = fFound.findIndex((p) => canToFoundation(card!, p));
    if (fIdx === -1) return false;

    if (src.zone === "free") fFree[src.idx] = null;
    else if (src.zone === "tab") fTab[src.col].pop();
    fFound[fIdx].push(card);
    moves++;
    selected = null;
    if (fFound.every((p) => p.length === 13)) won = true;
    render();
    return true;
  }

  function fcMoveToFree(freeIdx: number) {
    if (!selected || fFree[freeIdx] !== null) {
      selected = null;
      render();
      return;
    }
    if (selected.zone === "free" && selected.idx !== freeIdx) {
      fFree[freeIdx] = fFree[selected.idx];
      fFree[selected.idx] = null;
      moves++;
    } else if (selected.zone === "tab" && selected.cardIdx === fTab[selected.col].length - 1) {
      fFree[freeIdx] = fTab[selected.col].pop()!;
      moves++;
    }
    selected = null;
    render();
  }

  function fcMoveToFound(fIdx: number) {
    if (!selected) return;
    let card: Card | null = null;
    if (selected.zone === "free") card = fFree[selected.idx];
    else if (selected.zone === "tab" && selected.cardIdx === fTab[selected.col].length - 1) {
      card = fTab[selected.col][selected.cardIdx];
    }
    if (card && canToFoundation(card, fFound[fIdx])) {
      if (selected.zone === "free") fFree[selected.idx] = null;
      else if (selected.zone === "tab") fTab[selected.col].pop();
      fFound[fIdx].push(card);
      moves++;
      if (fFound.every((p) => p.length === 13)) won = true;
    }
    selected = null;
    render();
  }

  function fcMoveToTab(destCol: number) {
    if (!selected) return;
    const dest = fTab[destCol];
    const destTop = dest[dest.length - 1];

    if (selected.zone === "free") {
      const card = fFree[selected.idx];
      if (card && (!destTop || (isRed(card.suit) !== isRed(destTop.suit) && card.rank === destTop.rank - 1))) {
        fFree[selected.idx] = null;
        dest.push(card);
        moves++;
      }
    } else if (selected.zone === "tab" && selected.col !== destCol) {
      const srcCol = fTab[selected.col];
      const moving = srcCol.slice(selected.cardIdx);
      const maxAllow = fcMaxMove(dest.length === 0);
      if (
        moving.length <= maxAllow &&
        isFreeCellSeq(moving) &&
        (!destTop || (isRed(moving[0].suit) !== isRed(destTop.suit) && moving[0].rank === destTop.rank - 1))
      ) {
        srcCol.splice(selected.cardIdx);
        dest.push(...moving);
        moves++;
      }
    }
    selected = null;
    render();
  }

  // ---- Shared Card DOM Builder ----
  function makeCardEl(card: Card, isSel: boolean, stacked = false): HTMLButtonElement {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `cg-card ${card.faceUp ? "is-up" : "is-down"} ${isRed(card.suit) && card.faceUp ? "is-red" : ""} ${isSel ? "is-sel" : ""} ${stacked ? "is-stacked" : ""}`;
    el.textContent = card.faceUp ? cardLabel(card) : "░";
    return el;
  }

  function render() {
    const t = TEXT[lang];
    root.innerHTML = "";

    // Sub-mode switcher
    const bar = document.createElement("div");
    bar.className = "arc-subtabs";
    (["klondike", "spider", "freecell"] as CardVariant[]).forEach((v) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `nf-mini-btn ${variant === v ? "is-active" : ""}`;
      b.textContent = t.modes[v];
      b.onclick = () => {
        variant = v;
        resetCurrent();
      };
      bar.appendChild(b);
    });
    root.appendChild(bar);

    const subText =
      variant === "klondike" ? t.klondikeSub : variant === "spider" ? t.spiderSub : t.freecellSub;

    const head = document.createElement("div");
    head.className = "nf-game-head";
    head.innerHTML = `
      <div>
        <h2 class="nf-game-title">CARDS // ${t.modes[variant].toUpperCase()}</h2>
        <p class="nf-game-sub">${subText}</p>
      </div>
      <div class="nf-scores">
        <div class="nf-score-pill"><span>${t.moves}</span><strong>${moves}</strong></div>
        ${variant === "spider" ? `<div class="nf-score-pill"><span>${t.done}</span><strong>${sCompleted}/8</strong></div>` : ""}
        <button type="button" class="nf-mini-btn" id="cg-new-deal">${t.newDeal}</button>
      </div>
    `;
    root.appendChild(head);
    head.querySelector("#cg-new-deal")?.addEventListener("click", resetCurrent);

    if (won) {
      const banner = document.createElement("div");
      banner.className = "cg-win-banner";
      banner.textContent = t.won;
      root.appendChild(banner);
    }

    const board = document.createElement("div");
    board.className = "cg-board";
    root.appendChild(board);

    if (variant === "klondike") renderKlondike(board, t);
    else if (variant === "spider") renderSpider(board, t);
    else renderFreeCell(board);
  }

  function renderKlondike(board: HTMLElement, t: (typeof TEXT)["tr"] | (typeof TEXT)["en"]) {
    const topRow = document.createElement("div");
    topRow.className = "cg-top-row";

    // Stock + Waste
    const left = document.createElement("div");
    left.className = "cg-slot-group";

    const stockBtn = document.createElement("button");
    stockBtn.type = "button";
    stockBtn.className = `cg-slot ${kStock.length > 0 ? "is-stock" : ""}`;
    stockBtn.textContent = kStock.length > 0 ? `${kStock.length}` : t.emptyStock;
    stockBtn.onclick = kDrawStock;
    left.appendChild(stockBtn);

    if (kWaste.length > 0) {
      const topW = kWaste[kWaste.length - 1];
      const wEl = makeCardEl(topW, selected?.zone === "waste");
      wEl.onclick = () => {
        selected = selected?.zone === "waste" ? null : { zone: "waste" };
        render();
      };
      wEl.ondblclick = () => kTryAutoFoundation({ zone: "waste" });
      left.appendChild(wEl);
    } else {
      const emptyW = document.createElement("div");
      emptyW.className = "cg-slot";
      left.appendChild(emptyW);
    }
    topRow.appendChild(left);

    // 4 Foundations
    const right = document.createElement("div");
    right.className = "cg-slot-group";
    kFound.forEach((pile, fIdx) => {
      if (pile.length > 0) {
        const cEl = makeCardEl(pile[pile.length - 1], false);
        cEl.onclick = () => kMoveToFoundation(fIdx);
        right.appendChild(cEl);
      } else {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = "cg-slot";
        slot.textContent = SUITS[fIdx];
        slot.onclick = () => kMoveToFoundation(fIdx);
        right.appendChild(slot);
      }
    });
    topRow.appendChild(right);
    board.appendChild(topRow);

    // 7 Tableau columns
    const tabRow = document.createElement("div");
    tabRow.className = "cg-tableau cg-cols-7";
    kTab.forEach((col, cIdx) => {
      const colEl = document.createElement("div");
      colEl.className = "cg-col";
      if (col.length === 0) {
        const empty = document.createElement("button");
        empty.type = "button";
        empty.className = "cg-slot";
        empty.textContent = "K";
        empty.onclick = () => kMoveToTab(cIdx);
        colEl.appendChild(empty);
      } else {
        col.forEach((card, i) => {
          const isSel = selected?.zone === "tab" && selected.col === cIdx && i >= selected.cardIdx;
          const el = makeCardEl(card, isSel, i > 0);
          el.onclick = () => {
            if (!card.faceUp) return;
            if (selected && (selected.zone !== "tab" || selected.col !== cIdx)) {
              kMoveToTab(cIdx);
            } else if (selected?.zone === "tab" && selected.col === cIdx && selected.cardIdx === i) {
              selected = null;
              render();
            } else {
              selected = { zone: "tab", col: cIdx, cardIdx: i };
              render();
            }
          };
          el.ondblclick = () => {
            if (card.faceUp && i === col.length - 1) {
              kTryAutoFoundation({ zone: "tab", col: cIdx, cardIdx: i });
            }
          };
          colEl.appendChild(el);
        });
      }
      tabRow.appendChild(colEl);
    });
    board.appendChild(tabRow);
  }

  function renderSpider(board: HTMLElement, t: (typeof TEXT)["tr"] | (typeof TEXT)["en"]) {
    const topRow = document.createElement("div");
    topRow.className = "cg-top-row";

    const dealsLeft = Math.floor(sStock.length / 10);
    const dealBtn = document.createElement("button");
    dealBtn.type = "button";
    dealBtn.className = "nf-mini-btn";
    dealBtn.textContent = `${t.stock}: ${dealsLeft} × 10`;
    dealBtn.disabled = dealsLeft === 0;
    dealBtn.onclick = sDealRow;
    topRow.appendChild(dealBtn);
    board.appendChild(topRow);

    const tabRow = document.createElement("div");
    tabRow.className = "cg-tableau cg-cols-10";
    sTab.forEach((col, cIdx) => {
      const colEl = document.createElement("div");
      colEl.className = "cg-col";
      if (col.length === 0) {
        const empty = document.createElement("button");
        empty.type = "button";
        empty.className = "cg-slot";
        empty.textContent = "·";
        empty.onclick = () => sMoveToTab(cIdx);
        colEl.appendChild(empty);
      } else {
        col.forEach((card, i) => {
          const isSel = selected?.zone === "tab" && selected.col === cIdx && i >= selected.cardIdx;
          const el = makeCardEl(card, isSel, i > 0);
          el.onclick = () => {
            if (!card.faceUp) return;
            if (selected && (selected.zone !== "tab" || selected.col !== cIdx)) {
              sMoveToTab(cIdx);
            } else if (selected?.zone === "tab" && selected.col === cIdx && selected.cardIdx === i) {
              selected = null;
              render();
            } else if (isSpiderRun(col.slice(i))) {
              selected = { zone: "tab", col: cIdx, cardIdx: i };
              render();
            }
          };
          colEl.appendChild(el);
        });
      }
      tabRow.appendChild(colEl);
    });
    board.appendChild(tabRow);
  }

  function renderFreeCell(board: HTMLElement) {
    const topRow = document.createElement("div");
    topRow.className = "cg-top-row";

    // 4 Free cells
    const left = document.createElement("div");
    left.className = "cg-slot-group";
    fFree.forEach((card, idx) => {
      if (card) {
        const isSel = selected?.zone === "free" && selected.idx === idx;
        const el = makeCardEl(card, isSel);
        el.onclick = () => {
          if (selected) {
            selected = isSel ? null : { zone: "free", idx };
            render();
          } else {
            selected = { zone: "free", idx };
            render();
          }
        };
        el.ondblclick = () => fcTryAutoFoundation({ zone: "free", idx });
        left.appendChild(el);
      } else {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = "cg-slot";
        slot.textContent = "F";
        slot.onclick = () => fcMoveToFree(idx);
        left.appendChild(slot);
      }
    });
    topRow.appendChild(left);

    // 4 Foundations
    const right = document.createElement("div");
    right.className = "cg-slot-group";
    fFound.forEach((pile, fIdx) => {
      if (pile.length > 0) {
        const el = makeCardEl(pile[pile.length - 1], false);
        el.onclick = () => fcMoveToFound(fIdx);
        right.appendChild(el);
      } else {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = "cg-slot";
        slot.textContent = SUITS[fIdx];
        slot.onclick = () => fcMoveToFound(fIdx);
        right.appendChild(slot);
      }
    });
    topRow.appendChild(right);
    board.appendChild(topRow);

    // 8 Tableau columns
    const tabRow = document.createElement("div");
    tabRow.className = "cg-tableau cg-cols-8";
    fTab.forEach((col, cIdx) => {
      const colEl = document.createElement("div");
      colEl.className = "cg-col";
      if (col.length === 0) {
        const empty = document.createElement("button");
        empty.type = "button";
        empty.className = "cg-slot";
        empty.textContent = "·";
        empty.onclick = () => fcMoveToTab(cIdx);
        colEl.appendChild(empty);
      } else {
        col.forEach((card, i) => {
          const isSel = selected?.zone === "tab" && selected.col === cIdx && i >= selected.cardIdx;
          const el = makeCardEl(card, isSel, i > 0);
          el.onclick = () => {
            if (selected && (selected.zone !== "tab" || selected.col !== cIdx)) {
              fcMoveToTab(cIdx);
            } else if (selected?.zone === "tab" && selected.col === cIdx && selected.cardIdx === i) {
              selected = null;
              render();
            } else if (isFreeCellSeq(col.slice(i))) {
              selected = { zone: "tab", col: cIdx, cardIdx: i };
              render();
            }
          };
          el.ondblclick = () => {
            if (i === col.length - 1) fcTryAutoFoundation({ zone: "tab", col: cIdx, cardIdx: i });
          };
          colEl.appendChild(el);
        });
      }
      tabRow.appendChild(colEl);
    });
    board.appendChild(tabRow);
  }

  dealKlondike();
  render();

  return {
    setLang(nextLang: CardLang) {
      lang = nextLang;
      render();
    },
    setVariant(nextVariant: CardVariant) {
      variant = nextVariant;
      resetCurrent();
    }
  };
}
