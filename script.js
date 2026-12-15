
const start = [
  "rnbqkbnr",
  "pppppppp",
  "........",
  "........",
  "........",
  "........",
  "PPPPPPPP",
  "RNBQKBNR"
];


const PIECES_DIR = "./الصور/رقعة/";
const EXT = ".png";

const symbols = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const classOf = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };

const board = document.getElementById("board");
const info  = document.getElementById("info");
let current = null;                       


function addPiece(sq, ch) {
  const type  = ch.toLowerCase();
  const color = ch === ch.toUpperCase() ? "w" : "b";

  const img = document.createElement("img");
  img.src = `${PIECES_DIR}${color}${type}${EXT}`;       
  img.alt = classOf[type];
  img.draggable = false;
  img.onerror = () => {
    img.remove();
    sq.textContent = symbols[type] + "\uFE0E";          
    sq.classList.add(color === "w" ? "white" : "black");
  };
  sq.appendChild(img);
  sq.dataset.piece = classOf[type];                     
}


for (let r = 0; r < 8; r++) {
  for (let c = 0; c < 8; c++) {
    const sq = document.createElement("div");
    sq.className = "sq " + ((r + c) % 2 === 0 ? "light" : "dark");

    const ch = start[r][c];
    if (ch !== ".") addPiece(sq, ch);

    board.appendChild(sq);
  }
}


function clearAll() {
  document.querySelectorAll("#board .sq.selected").forEach(s => s.classList.remove("selected"));
  document.querySelectorAll("#info .piece.active").forEach(p => p.classList.remove("active"));
  current = null;
}


board.addEventListener("click", (e) => {
  const sq = e.target.closest(".sq");
  if (!sq) return;


  if (sq === current) {
    clearAll();
    return;
  }

  clearAll();
  if (!sq.dataset.piece) return;          

  current = sq;
  sq.classList.add("selected");
  info.scrollTop = 0;                     
  document.querySelector("#info ." + sq.dataset.piece).classList.add("active");
});


