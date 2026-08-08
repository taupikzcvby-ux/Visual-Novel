const SAVE_KEY = "afterLastBellSave_v1";

const chapters = [
  {
    id: 1,
    title: "The Last Bell",
    location: "Classroom",
    scene: "classroom",
    start: 0
  },
  {
    id: 2,
    title: "The Locked Hallway",
    location: "East Hall",
    scene: "hall",
    start: 0
  },
  {
    id: 3,
    title: "A Note in the Library",
    location: "Library",
    scene: "library",
    start: 0
  },
  {
    id: 4,
    title: "After School",
    location: "Rooftop",
    scene: "rooftop",
    start: 0
  },
  {
    id: 5,
    title: "The Truth",
    location: "School at Night",
    scene: "night",
    start: 0
  }
];

/*
  STORY DATA
  Kamu bisa menambah chapter dengan menambahkan object baru ke story[chapter].
  Setiap object dapat memakai:
  type: "dialogue" -> dialog biasa
  type: "choice"   -> pilihan pemain
  type: "end"      -> ending
*/
const story = {
  1: [
    {type:"dialogue", speaker:"Narrator", text:"Bel pulang sudah berbunyi. Hampir semua siswa meninggalkan kelas, tetapi kamu masih merapikan buku.", bg:"classroom"},
    {type:"dialogue", speaker:"Hamz", text:"Akhirnya selesai juga. Tinggal pulang.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Mika", text:"Hamz, tunggu sebentar.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Kenapa? Kamu belum pulang?", char:"H", position:"center"},
    {type:"dialogue", speaker:"Mika", text:"Aku menemukan sesuatu di meja guru. Sepertinya bukan milik siapa-siapa.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Narrator", text:"Mika menunjukkan sebuah kartu kecil berwarna hitam. Di bagian belakangnya tertulis angka: 17.", bg:"classroom"},
    {type:"choice", question:"Apa yang akan kamu lakukan?", options:[
      {text:"Periksa kartu itu lebih dekat.", next:7, effect:{curious:1}},
      {text:"Serahkan ke ruang guru.", next:9, effect:{careful:1}}
    ]},
    {type:"dialogue", speaker:"Hamz", text:"Tunggu... ada simbol kecil di sini.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Mika", text:"Aku juga melihatnya. Simbol itu ada di pintu lorong timur.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Narrator", text:"Kamu menatap jam. Sekolah sudah hampir kosong.", bg:"hall"},
    {type:"choice", question:"Mau lanjut mencari tahu?", options:[
      {text:"Ya. Kita cek lorong timur.", next:11, effect:{curious:1}},
      {text:"Tidak. Besok saja.", next:12, effect:{careful:1}}
    ]},
    {type:"dialogue", speaker:"Hamz", text:"Kalau begitu, kita cek sekarang. Sebentar saja.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Kalian berjalan menuju lorong timur. Dari sinilah semuanya dimulai.", bg:"hall"},
    {type:"end", unlock:2, message:"Chapter 1 selesai."},
    {type:"dialogue", speaker:"Hamz", text:"Besok kita cari tahu.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Kamu memutuskan pulang. Tapi malam itu, sebuah pesan anonim masuk ke ponselmu: \"Jangan buka pintu nomor 17.\"", bg:"night"},
    {type:"end", unlock:2, message:"Chapter 1 selesai — jalur aman."}
  ],

  2: [
    {type:"dialogue", speaker:"Narrator", text:"Keesokan harinya, rasa penasaran membuatmu datang lebih awal.", bg:"hall"},
    {type:"dialogue", speaker:"Mika", text:"Kamu benar-benar datang.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Aku ingin tahu apa maksud angka 17 itu.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Di ujung lorong terdapat sebuah pintu tua dengan angka 17. Pintu itu terkunci.", bg:"hall"},
    {type:"choice", question:"Bagaimana cara kalian mencari petunjuk?", options:[
      {text:"Cari di sekitar pintu.", next:5, effect:{curious:1}},
      {text:"Tanya penjaga sekolah.", next:7, effect:{careful:1}}
    ]},
    {type:"dialogue", speaker:"Mika", text:"Ada bekas kertas di bawah pintu.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Tulisannya sama seperti kartu kemarin.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Kertas itu hanya berisi satu kalimat: \"Jawab pertanyaan di perpustakaan.\"", bg:"library"},
    {type:"end", unlock:3, message:"Chapter 2 selesai."},
    {type:"dialogue", speaker:"Hamz", text:"Pak, apakah pintu nomor 17 pernah dipakai?", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Penjaga sekolah hanya tersenyum dan menyuruh kalian bertanya kepada petugas perpustakaan.", bg:"library"},
    {type:"end", unlock:3, message:"Chapter 2 selesai."}
  ],

  3: [
    {type:"dialogue", speaker:"Narrator", text:"Perpustakaan masih sepi ketika kalian tiba.", bg:"library"},
    {type:"dialogue", speaker:"Mika", text:"Pertanyaannya di mana?", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Mungkin kita harus mencari buku nomor 17.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Di rak paling belakang, kamu menemukan sebuah buku tanpa judul.", bg:"library"},
    {type:"choice", question:"Buka buku itu?", options:[
      {text:"Buka.", next:5, effect:{curious:1}},
      {text:"Cari petunjuk lain dulu.", next:7, effect:{careful:1}}
    ]},
    {type:"dialogue", speaker:"Narrator", text:"Di dalam buku terdapat foto lama sekolah. Di belakang foto tertulis nama seorang siswa yang pernah menghilang dari daftar kelas.", bg:"library"},
    {type:"dialogue", speaker:"Mika", text:"Kenapa ada foto ini di sini?", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Aku rasa kita harus membicarakannya dengan wali kelas.", char:"H", position:"center"},
    {type:"end", unlock:4, message:"Chapter 3 selesai."},
    {type:"dialogue", speaker:"Narrator", text:"Kamu memilih tidak menyentuh buku itu. Di halaman meja, kamu menemukan catatan lain yang menunjuk ke rooftop.", bg:"rooftop"},
    {type:"end", unlock:4, message:"Chapter 3 selesai."}
  ],

  4: [
    {type:"dialogue", speaker:"Narrator", text:"Sore hari, kalian bertemu di rooftop sekolah.", bg:"rooftop"},
    {type:"dialogue", speaker:"Mika", text:"Lihat langitnya. Sebentar lagi matahari terbenam.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Dan kita masih belum tahu siapa yang mengirim semua petunjuk ini.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Narrator", text:"Tiba-tiba sebuah suara terdengar dari balik pintu.", bg:"rooftop"},
    {type:"choice", question:"Apa yang kamu lakukan?", options:[
      {text:"Panggil orang itu.", next:6, effect:{curious:1}},
      {text:"Sembunyi dan dengarkan.", next:8, effect:{careful:1}}
    ]},
    {type:"dialogue", speaker:"Raka", text:"Kalian akhirnya sampai juga.", char:"R", position:"right"},
    {type:"dialogue", speaker:"Hamz", text:"Jadi kamu yang mengirim semua petunjuk?", char:"H", position:"center"},
    {type:"dialogue", speaker:"Raka", text:"Bukan untuk menakut-nakuti kalian. Aku cuma ingin seseorang menemukan kebenaran.", char:"R", position:"right"},
    {type:"end", unlock:5, message:"Chapter 4 selesai."},
    {type:"dialogue", speaker:"Raka", text:"Kalian seharusnya tidak ikut campur.", char:"R", position:"right"},
    {type:"dialogue", speaker:"Narrator", text:"Kamu dan Mika memilih pergi. Namun sebuah catatan terakhir tertinggal di lantai.", bg:"night"},
    {type:"end", unlock:5, message:"Chapter 4 selesai."}
  ],

  5: [
    {type:"dialogue", speaker:"Narrator", text:"Malam itu, kamu kembali ke sekolah bersama Mika untuk menyelesaikan misteri.", bg:"night"},
    {type:"dialogue", speaker:"Mika", text:"Apa pun yang ada di balik pintu 17, kita selesaikan malam ini.", char:"M", position:"left"},
    {type:"dialogue", speaker:"Hamz", text:"Setuju. Tapi setelah ini kita laporkan semuanya ke guru.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Raka", text:"Aku tahu kalian akan datang.", char:"R", position:"right"},
    {type:"dialogue", speaker:"Hamz", text:"Sekarang jelaskan semuanya.", char:"H", position:"center"},
    {type:"dialogue", speaker:"Raka", text:"Pintu nomor 17 dulunya adalah ruang arsip. Bertahun-tahun lalu, beberapa dokumen sekolah hilang. Aku menemukan sebagian catatan itu dan ingin mengembalikannya.", char:"R", position:"right"},
    {type:"dialogue", speaker:"Narrator", text:"Misteri yang terlihat besar ternyata berawal dari sebuah rahasia lama di sekolah.", bg:"night"},
    {type:"choice", question:"Apa yang kamu pilih?", options:[
      {text:"Laporkan semuanya kepada guru.", next:9, effect:{careful:2}},
      {text:"Cari tahu isi arsip lebih dulu.", next:11, effect:{curious:2}}
    ]},
    {type:"dialogue", speaker:"Narrator", text:"Keesokan paginya, pihak sekolah membuka arsip tersebut secara resmi. Semua catatan akhirnya diperiksa dengan benar.", bg:"classroom"},
    {type:"end", ending:"TRUE ENDING", message:"Kamu memilih jalan yang paling aman dan jujur."},
    {type:"dialogue", speaker:"Narrator", text:"Kalian menemukan jawaban yang dicari, lalu menyerahkan semua dokumen kepada pihak sekolah.", bg:"classroom"},
    {type:"end", ending:"TRUE ENDING", message:"Rasa penasaran membawamu pada kebenaran."}
  ]
};

const state = {
  chapter: 1,
  index: 0,
  unlocked: 1,
  curious: 0,
  careful: 0,
  backlog: [],
  typing: false,
  fullText: "",
  selectedBranch: null
};

const $ = (id) => document.getElementById(id);

const screens = {
  title: $("title-screen"),
  game: $("game-screen"),
  chapter: $("chapter-screen"),
  backlog: $("backlog-screen")
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function saveGame() {
  const data = {
    chapter: state.chapter,
    index: state.index,
    unlocked: state.unlocked,
    curious: state.curious,
    careful: state.careful,
    backlog: state.backlog.slice(-80)
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  showToast("Progress tersimpan.");
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return false;
  try {
    const data = JSON.parse(raw);
    Object.assign(state, data);
    state.typing = false;
    state.selectedBranch = null;
    startChapter(state.chapter, state.index);
    return true;
  } catch {
    localStorage.removeItem(SAVE_KEY);
    return false;
  }
}

function resetGame() {
  state.chapter = 1;
  state.index = 0;
  state.unlocked = 1;
  state.curious = 0;
  state.careful = 0;
  state.backlog = [];
  state.typing = false;
  state.selectedBranch = null;
  startChapter(1, 0);
}

function startChapter(chapterId, startIndex = 0) {
  state.chapter = chapterId;
  state.index = startIndex;
  state.selectedBranch = null;

  const chapter = chapters.find(c => c.id === chapterId);
  $("chapter-label").textContent = `CHAPTER ${chapterId} — ${chapter.title.toUpperCase()}`;
  $("progress-text").textContent = chapter.location;

  setScene(chapter.scene);
  showScreen("game");
  renderLine();
}

function setScene(sceneName) {
  $("scene").className = `scene ${sceneName}`;
}

function setCharacter(position, char, name) {
  const box = $(`char-${position}`);
  const sprite = $(`sprite-${position}`);
  const label = $(`name-${position}`);

  if (!char) {
    box.classList.add("hidden");
    return;
  }

  box.classList.remove("hidden");
  sprite.textContent = char;
  label.textContent = name || char;
}

function clearCharacters() {
  ["left", "center", "right"].forEach(p => setCharacter(p, null));
}

function updateCharacters(line) {
  if (line.type === "dialogue" && line.char) {
    const position = line.position || "center";
    const names = { H:"Hamz", M:"Mika", R:"Raka" };
    setCharacter(position, line.char, names[line.char] || line.speaker);

    // Dim other visible characters to keep focus on the speaker.
    ["left", "center", "right"].forEach(p => {
      const el = $(`char-${p}`);
      if (!el.classList.contains("hidden")) {
        el.style.opacity = p === position ? "1" : ".48";
      }
    });
  } else if (line.type === "dialogue" && !line.char) {
    ["left", "center", "right"].forEach(p => {
      $(`char-${p}`).style.opacity = ".35";
    });
  }
}

function typeText(text) {
  state.typing = true;
  state.fullText = text;
  $("dialogue").textContent = "";
  let i = 0;

  const tick = () => {
    if (!state.typing) return;
    $("dialogue").textContent = text.slice(0, i);
    i++;
    if (i <= text.length) {
      setTimeout(tick, 18);
    } else {
      state.typing = false;
    }
  };
  tick();
}

function renderLine() {
  const lines = story[state.chapter];
  const line = lines[state.index];

  $("choice-box").classList.add("hidden");
  $("choice-box").innerHTML = "";

  if (!line) {
    finishChapter();
    return;
  }

  if (line.bg) setScene(line.bg);
  updateCharacters(line);

  if (line.type === "dialogue") {
    $("speaker").textContent = line.speaker || "Narrator";
    typeText(line.text);

    state.backlog.push({
      speaker: line.speaker || "Narrator",
      text: line.text
    });
    state.backlog = state.backlog.slice(-80);
  }

  if (line.type === "choice") {
    state.typing = false;
    $("speaker").textContent = "Choice";
    $("dialogue").textContent = line.question;
    renderChoices(line.options);
  }

  if (line.type === "end") {
    state.typing = false;
    $("speaker").textContent = line.ending || "Chapter Complete";
    $("dialogue").textContent = line.message || "Cerita selesai.";
    $("next-btn").style.display = "none";
    clearCharacters();

    if (line.unlock) {
      state.unlocked = Math.max(state.unlocked, line.unlock);
      saveQuietly();
    }
    if (line.ending) {
      localStorage.setItem("afterLastBellFinished", "1");
    }
  } else {
    $("next-btn").style.display = "block";
  }
}

function renderChoices(options) {
  const box = $("choice-box");
  box.innerHTML = "";
  box.classList.remove("hidden");

  options.forEach(option => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = option.text;
    button.addEventListener("click", () => {
      if (option.effect) {
        state.curious += option.effect.curious || 0;
        state.careful += option.effect.careful || 0;
      }
      state.index = option.next;
      box.classList.add("hidden");
      renderLine();
      saveQuietly();
    });
    box.appendChild(button);
  });
}

function nextLine() {
  if (state.typing) {
    state.typing = false;
    $("dialogue").textContent = state.fullText;
    return;
  }

  const line = story[state.chapter][state.index];

  if (!line) {
    finishChapter();
    return;
  }

  if (line.type === "choice") return;
  if (line.type === "end") {
    if (line.unlock) {
      state.unlocked = Math.max(state.unlocked, line.unlock);
      saveGame();
    }
    return;
  }

  state.index++;
  saveQuietly();
  renderLine();
}

function finishChapter() {
  const nextChapter = state.chapter + 1;
  if (nextChapter <= chapters.length) {
    state.unlocked = Math.max(state.unlocked, nextChapter);
    saveQuietly();
    showToast(`Chapter ${state.chapter} selesai! Chapter ${nextChapter} terbuka.`);
    setTimeout(() => openChapterSelect(), 900);
  } else {
    $("speaker").textContent = "THE END";
    $("dialogue").textContent = "Terima kasih sudah memainkan After the Last Bell.";
  }
}

function saveQuietly() {
  const data = {
    chapter: state.chapter,
    index: state.index,
    unlocked: state.unlocked,
    curious: state.curious,
    careful: state.careful,
    backlog: state.backlog.slice(-80)
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

function openChapterSelect() {
  renderChapterList();
  showScreen("chapter");
}

function renderChapterList() {
  const list = $("chapter-list");
  list.innerHTML = "";

  chapters.forEach(chapter => {
    const unlocked = chapter.id <= state.unlocked;
    const button = document.createElement("button");
    button.className = `chapter-card ${unlocked ? "" : "locked"}`;
    button.disabled = !unlocked;
    button.innerHTML = `
      <div>
        <strong>Chapter ${chapter.id} — ${chapter.title}</strong>
        <span>${chapter.location}</span>
      </div>
      <span>${unlocked ? "PLAY ▶" : "LOCKED 🔒"}</span>
    `;
    if (unlocked) {
      button.addEventListener("click", () => startChapter(chapter.id, 0));
    }
    list.appendChild(button);
  });
}

function openBacklog() {
  const list = $("backlog-list");
  list.innerHTML = "";

  if (!state.backlog.length) {
    list.innerHTML = `<p class="muted">Belum ada dialog.</p>`;
  } else {
    state.backlog.forEach(entry => {
      const div = document.createElement("div");
      div.className = "log-entry";
      div.innerHTML = `<b>${escapeHtml(entry.speaker)}</b><br>${escapeHtml(entry.text)}`;
      list.appendChild(div);
    });
  }
  showScreen("backlog");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[char]));
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
}

$("new-game-btn").addEventListener("click", () => {
  resetGame();
});

$("continue-btn").addEventListener("click", () => {
  if (!loadGame()) {
    showToast("Belum ada save.");
  }
});

$("chapter-btn").addEventListener("click", openChapterSelect);

$("next-btn").addEventListener("click", nextLine);

$("save-btn").addEventListener("click", saveGame);

$("menu-btn").addEventListener("click", () => {
  saveQuietly();
  showScreen("title");
});

$("backlog-btn").addEventListener("click", openBacklog);

$("chapter-back").addEventListener("click", () => showScreen("title"));
$("backlog-back").addEventListener("click", () => showScreen("game"));

document.addEventListener("keydown", event => {
  if (!screens.game.classList.contains("active")) return;

  if (event.code === "Space" || event.code === "Enter") {
    event.preventDefault();
    nextLine();
  }
  if (event.code === "Escape") {
    showScreen("title");
  }
});

// Disable Continue visually if there is no save.
if (!localStorage.getItem(SAVE_KEY)) {
  $("continue-btn").style.opacity = ".5";
}
