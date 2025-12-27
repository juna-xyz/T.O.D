let isResolving = false; // lagi ngerjain truth/dare
let players = [];
let currentPlayer = 0;
let truthCount = 0;
let dareCount = 0;

// ================= DATA =================
const truths = [
  "Siapa crush terakhir kamu?",
  "Pernah bohong ke sahabat sendiri?",
  "Hal paling memalukan yang pernah kamu alami?",
  "Siapa orang terakhir yang kamu stalk?",
  "Pernah suka sama temen sendiri?",
  "Hal paling random yang bikin kamu bahagia?",
  "Kebiasaan aneh yang cuma kamu tau?",
  "Pernah ghosting orang? Kenapa?",
  "Siapa orang yang paling sering muncul di pikiran kamu akhir-akhir ini?",
  "Kalau bisa ulang satu momen, momen apa?",
  "Apa ketakutan terbesar kamu sekarang?",
  "Lebih pilih cinta lama atau cinta baru?",
  "Pernah ngerasa insecure soal diri sendiri? Tentang apa?",
  "Hal kecil apa yang gampang bikin mood kamu rusak?",
  "Siapa orang yang pengen kamu hubungi tapi selalu kamu tahan?",
  "Kalau lagi capek mental, biasanya kamu ngapain?",
  "Apa satu hal tentang diri kamu yang jarang orang tau?",
  "Apa hal kecil yang bikin kamu langsung senyum tanpa sadar?",
  "Pernah ngerasa cemburu tapi pura-pura biasa aja? Ceritain dikit.",
  "Siapa orang yang paling pengen kamu temuin sekarang, tapi belum kesampaian?"
];

const dares = [
  "Push-up 10 kali!",
  "Chat seseorang dan bilang \"aku kangen\"",
  "Upload story random sekarang",
  "Nyanyi lagu favorit kamu",
  "Minum air 1 gelas tanpa berhenti",
  "Ganti wallpaper HP kamu sekarang",
  "Kirim emoji random ke chat terakhir",
  "Berdiri dan stretch selama 30 detik",
  "Bilang 'aku ganteng/cantik' 3 kali",
  "Ceritain satu hal lucu tentang diri kamu",
  "Bikin pose paling aneh selama 5 detik",
  "Ketik nama kamu pakai tangan non-dominan",
  "Tiruin gaya jalan orang paling pede yang kamu tau selama 10 detik",
  "Tahan posisi plank 30 detik",
  "Rekam voice note 5 detik bilang 'hidup gue seru' lalu hapus (yang penting niatnya)",
  "Bikin ekspresi muka sesuai emoji ini 😎😱🤔 (urut)",
  "Jawab pertanyaan Truth berikutnya dengan super jujur tanpa mikir lama",
  "Ucapkan terima kasih ke pemain di sebelah kamu dengan gaya paling tulus.",
  "Bikin suara efek bebas (bebas mau aneh atau keren) selama 5 detik.",
  "Sebutin satu hal positif tentang diri kamu dengan suara lantang."
];

// Shuffle helper (Fisher-Yates)
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// randomize questions so they appear in a different order each game
shuffleArray(truths);
shuffleArray(dares);

const resultBox = document.getElementById("result");
const truthBtn = document.getElementById("truthBtn");
const dareBtn = document.getElementById("dareBtn");
const playerNameEl = document.getElementById("playerName");
const nextBtn = document.getElementById("nextBtn") || document.querySelector(".next");

// ===== HELPER =====
function setActionState(resolving) {
  isResolving = resolving;

  truthBtn.disabled = resolving || players.length < 2 || truths.length === 0;
  dareBtn.disabled  = resolving || players.length < 2 || dares.length === 0;

  document.querySelector(".add").disabled = resolving;
  document.querySelector(".theme-toggle").disabled = resolving;
  document.getElementById("nameInput").disabled = resolving;

  if (nextBtn) nextBtn.disabled = !resolving;
}

function updateButtons() {
  const canPlay = players.length >= 2;

  truthBtn.disabled = !canPlay || isResolving || truths.length === 0;
  dareBtn.disabled  = !canPlay || isResolving || dares.length === 0;

  if (players.length === 0) {
    resultBox.textContent = "Masukkan nama pemain terlebih dahulu";
  } else if (players.length === 1) {
    resultBox.textContent = "Minimal 2 pemain untuk memulai permainan";
  } else if (!isResolving) {
    resultBox.textContent = "Klik Truth / Dare untuk memulai";
  }
}

function updatePlayer() {
  playerNameEl.textContent = players.length
    ? players[currentPlayer]
    : "-";
  updateButtons();
}

function addPlayer() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();

  if (!name) {
    alert("Nama pemain tidak boleh kosong!");
    return;
  }

  // 🔴 CEK DUPLIKAT
  if (players.includes(name)) {
    alert("Nama pemain sudah ada!");
    input.value = "";
    return;
  }
  
  players.push(name);
  input.value = "";
  updatePlayer();
}

function nextPlayer() {
  const input = document.getElementById("nameInput");
  const inputEmpty = input.value.trim() === "";

  // belum ada pemain
  if (!players.length) {
    alert("Masukkan nama pemain terlebih dahulu!");
    return;
  }

  // cuma 1 pemain + input kosong
  if (players.length === 1 && inputEmpty) {
    alert("Nama pemain tidak boleh kosong!");
    return;
  }

  // 🔓 SELESAI RESOLVING
  isResolving = false;
  setActionState(false);  // 🔓 BALIK KE MODE NORMAL

  currentPlayer = (currentPlayer + 1) % players.length;
  updatePlayer();
}


function getTruth() {
  if (!players.length) {
    alert("Isi nama pemain dulu!");
    return;
  }
  if (!truths.length) return;

  const q = truths.shift();
  resultBox.textContent = q;
  truthCount++;
  document.getElementById("truthCount").textContent = truthCount;
  setActionState(true);   // 🔒 KUNCI SEMUA KECUALI NEXT
  checkGameOver();
}

function getDare() {
  if (!players.length) {
    alert("Isi nama pemain dulu!");
    return;
  }
  if (!dares.length) return;

  const q = dares.shift();
  resultBox.textContent = q;
  dareCount++;
  document.getElementById("dareCount").textContent = dareCount;
  setActionState(true);   // 🔒 KUNCI SEMUA KECUALI NEXT
  checkGameOver();
}

function toggleTheme() {
  const body = document.body;
  const btn = document.getElementById("themeBtn");

  body.classList.toggle("dark");
  body.classList.toggle("light");

  btn.innerHTML = body.classList.contains("dark")
    ? "🌙 <span>Dark</span>"
    : "☀️ <span>Light</span>";
}

function checkGameOver() {
  // disable tombol kalau masing-masing habis
  if (truths.length === 0) {
    truthBtn.disabled = true;
  }

  if (dares.length === 0) {
    dareBtn.disabled = true;
  }

  // kalau dua-duanya habis → GAME OVER TOTAL
  if (truths.length === 0 && dares.length === 0) {

    document.querySelector(".card").style.opacity = "0.8";
    resultBox.textContent =
      "Semua Truth & Dare sudah habis!🎉\nRefresh web untuk memulai ulang game.";

    // 🔒 block semua kontrol
    truthBtn.disabled = true;
    dareBtn.disabled = true;

    document.querySelector(".add").disabled = true;
    document.querySelector(".next").disabled = true;
    document.getElementById("nameInput").disabled = true;
  }
}

/* INIT */
updateButtons();
updatePlayer();
setActionState(false);