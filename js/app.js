const dataset = [
  {
    id: "mts-q1",
    kategori: "quran",
    jenjang: "MTs",
    sumber: "Al-Qur'an",
    judul: "QS. Al-Mujadilah: 11 (Derajat Orang Berilmu)",
    arab: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
    arti: "Allah akan mengangkat (derajat) orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu beberapa derajat. Dan Allah Mahateliti apa yang kamu kerjakan."
  },
  {
    id: "mts-q2",
    kategori: "quran",
    jenjang: "MTs",
    sumber: "Al-Qur'an",
    judul: "QS. Al-'Ashr: 1–3 (Menghargai Waktu)",
    arab: "وَالْعَصْرِ ﴿١﴾ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ﴿٢﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ﴿٣﴾",
    arti: "Demi masa. Sungguh, manusia berada dalam kerugian, kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran."
  },
  {
    id: "ma-q1",
    kategori: "quran",
    jenjang: "MA",
    sumber: "Al-Qur'an",
    judul: "QS. Al-Baqarah: 148 (Berlomba dalam Kebaikan)",
    arab: "وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا",
    arti: "Dan setiap umat mempunyai kiblat yang dia menghadap kepadanya. Maka berlomba-lombalah kamu dalam kebaikan. Di mana saja kamu berada, pasti Allah akan mengumpulkan kamu semuanya."
  },
  {
    id: "mts-h1",
    kategori: "hadis",
    jenjang: "MTs",
    sumber: "HR. Bukhari & Muslim",
    judul: "Hadits Tentang Niat Amal",
    arab: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    arti: "Sesungguhnya setiap amal perbuatan tergantung pada niatnya, dan sesungguhnya setiap orang akan mendapatkan balasan sesuai dengan apa yang diniatkannya. (HR. Bukhari dan Muslim)"
  },
  {
    id: "mts-h2",
    kategori: "hadis",
    jenjang: "MTs",
    sumber: "HR. Muslim",
    judul: "Hadits Keutamaan Menuntut Ilmu",
    arab: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    arti: "Barangsiapa menempuh suatu jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga. (HR. Muslim)"
  },
  {
    id: "ma-h1",
    kategori: "hadis",
    jenjang: "MA",
    sumber: "HR. Bukhari & Muslim",
    judul: "Hadits Tanggung Jawab Kepemimpinan",
    arab: "كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ",
    arti: "Setiap kalian adalah pemimpin, dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya. (HR. Bukhari dan Muslim)"
  }
];

// --- Penyimpanan aman: localStorage bisa diblokir (mode privat) atau berisi data korup ---
const STORAGE_KEYS = {
  done: "hafalan_v3_done",
  theme: "hafalan_theme"
};

function storageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (e) {
    return false;
  }
}

function storageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (e) { /* abaikan */ }
}

const validMateriIds = new Set(dataset.map(d => d.id));

// Validasi isi localStorage: wajib array, hanya id yang ada di dataset, tanpa duplikat
function loadHafalIds() {
  const raw = storageGet(STORAGE_KEYS.done);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const clean = parsed.filter(id => typeof id === "string" && validMateriIds.has(id));
    return [...new Set(clean)];
  } catch (e) {
    return [];
  }
}

function saveHafalIds() {
  storageSet(STORAGE_KEYS.done, JSON.stringify(hafalIds));
}

let hafalIds = loadHafalIds();
let kategoriAktif = "semua";
let isSpinning = false;

// Tulis ulang hasil validasi agar sisa data lama/korup tidak tersimpan lagi
saveHafalIds();

// Pengaturan Tema Gelap / Terang
function getSavedTheme() {
  return storageGet(STORAGE_KEYS.theme) === "dark" ? "dark" : "light";
}

function initTheme() {
  const theme = getSavedTheme();
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeBtn(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  storageSet(STORAGE_KEYS.theme, next);
  updateThemeBtn(next);
}

function updateThemeBtn(theme) {
  const btn = document.getElementById("btn-theme");
  btn.innerText = theme === "dark" ? "☀️ Terang" : "🌙 Gelap";
}

// Pengacakan kriptografis + Fisher-Yates tanpa modulo bias (rejection sampling)
function getTrueRandomIndex(max) {
  if (max <= 0) return 0;
  if (window.crypto && typeof window.crypto.getRandomValues === "function") {
    const RANGE = 0x100000000; // 2^32
    const limit = RANGE - (RANGE % max);
    const buf = new Uint32Array(1);
    let value;
    do {
      window.crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % max;
  }
  return Math.floor(Math.random() * max);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = getTrueRandomIndex(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setKategori(kat, el) {
  kategoriAktif = kat;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  el.classList.add("active");
  render();
}

function toggleBlur(id) {
  const el = document.getElementById("arab-" + id);
  if (el) el.classList.toggle("blurred");
}

function toggleHafal(id) {
  if (hafalIds.includes(id)) {
    hafalIds = hafalIds.filter(item => item !== id);
  } else {
    hafalIds.push(id);
  }
  saveHafalIds();
  render();
}

function resetProgres() {
  if (confirm("Atur ulang semua status hafalan menjadi belum hafal?")) {
    hafalIds = [];
    storageRemove(STORAGE_KEYS.done);
    const box = document.getElementById("nominasi-box");
    box.classList.remove("active-pick");
    box.innerText = "Pilih tombol acak untuk menentukan target setoran berikutnya";
    render();
  }
}

function updateVisualizer() {
  const total = dataset.length;
  const doneTotal = dataset.filter(d => hafalIds.includes(d.id)).length;
  const pctTotal = Math.round((doneTotal / total) * 100);

  const quranItems = dataset.filter(d => d.kategori === "quran");
  const doneQuran = quranItems.filter(d => hafalIds.includes(d.id)).length;

  const hadisItems = dataset.filter(d => d.kategori === "hadis");
  const doneHadis = hadisItems.filter(d => hafalIds.includes(d.id)).length;

  document.getElementById("stat-total").innerText = `${pctTotal}% (${doneTotal}/${total})`;
  document.getElementById("bar-total").style.width = `${pctTotal}%`;

  document.getElementById("stat-quran").innerText = `${doneQuran}/${quranItems.length}`;
  document.getElementById("bar-quran").style.width = `${(doneQuran / quranItems.length) * 100}%`;

  document.getElementById("stat-hadis").innerText = `${doneHadis}/${hadisItems.length}`;
  document.getElementById("bar-hadis").style.width = `${(doneHadis / hadisItems.length) * 100}%`;
}

function render() {
  const jenjang = document.getElementById("filter-jenjang").value;
  const status = document.getElementById("filter-status").value;
  const container = document.getElementById("materi-list");

  const filtered = dataset.filter(item => {
    const matchKat = kategoriAktif === "semua" || item.kategori === kategoriAktif;
    const matchJen = jenjang === "semua" || item.jenjang === jenjang;
    const isDone = hafalIds.includes(item.id);
    const matchStat = status === "semua" || (status === "sudah" && isDone) || (status === "belum" && !isDone);
    return matchKat && matchJen && matchStat;
  });

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">Tidak ada materi yang sesuai dengan kombinasi pilah saat ini.</div>`;
  } else {
    filtered.forEach(item => {
      const isDone = hafalIds.includes(item.id);
      const card = document.createElement("article");
      card.className = `materi-card ${isDone ? "done" : ""}`;
      card.id = `card-${item.id}`;

      card.innerHTML = `
        <div class="materi-header">
          <div class="materi-title">${item.judul}</div>
          <div class="badges">
            <span class="badge">${item.jenjang}</span>
            <span class="badge ${item.kategori}">${item.sumber}</span>
          </div>
        </div>
        <div class="arab" id="arab-${item.id}">${item.arab}</div>
        <div class="arti">${item.arti}</div>
        <div class="materi-footer">
          <button class="btn" onclick="toggleBlur('${item.id}')">Sembunyikan Teks</button>
          <button class="btn btn-done ${isDone ? "is-done" : ""}" onclick="toggleHafal('${item.id}')">
            ${isDone ? "✓ Sudah Hafal" : "Tandai Hafal"}
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  updateVisualizer();
}

function tekenNominasi(kat) {
  if (isSpinning) return;

  const jenjang = document.getElementById("filter-jenjang").value;
  const box = document.getElementById("nominasi-box");

  // Saring hanya materi yang BELUM HAFAL sesuai kategori dan jenjang
  const kandidatBelumHafal = dataset.filter(d => {
    const belumHafal = !hafalIds.includes(d.id);
    const cocokKategori = d.kategori === kat;
    const cocokJenjang = jenjang === "semua" || d.jenjang === jenjang;
    return belumHafal && cocokKategori && cocokJenjang;
  });

  if (kandidatBelumHafal.length === 0) {
    box.classList.remove("active-pick");
    const labelKat = kat === "quran" ? "Surat Al-Qur'an" : "Hadits";
    const labelJen = jenjang === "semua" ? "" : ` jenjang ${jenjang}`;
    box.innerText = `Alhamdulillah! Semua ${labelKat}${labelJen} sudah ditandai hafal.`;
    return;
  }

  isSpinning = true;
  const btnSurat = document.getElementById("btn-acak-surat");
  const btnHadis = document.getElementById("btn-acak-hadis");
  btnSurat.disabled = true;
  btnHadis.disabled = true;

  document.querySelectorAll(".materi-card").forEach(c => c.classList.remove("highlighted"));
  box.classList.remove("active-pick");

  // Acak urutan kandidat terlebih dahulu dengan Fisher-Yates
  const poolAcak = shuffleArray(kandidatBelumHafal);

  // Jika sisa hanya 1 materi yang belum hafal, langsung pilih tanpa putaran panjang
  if (poolAcak.length === 1) {
    selesaiAcak(poolAcak[0]);
    return;
  }

  let step = 0;
  const maxSteps = 14;
  const timer = setInterval(() => {
    const idx = getTrueRandomIndex(poolAcak.length);
    box.innerText = `Mengacak (${poolAcak.length} tersisa): ${poolAcak[idx].judul}`;
    step++;

    if (step >= maxSteps) {
      clearInterval(timer);
      // Ambil pemenang final menggunakan pengacakan kriptografis
      const pemenang = poolAcak[getTrueRandomIndex(poolAcak.length)];
      selesaiAcak(pemenang);
    }
  }, 75);

  function selesaiAcak(terpilih) {
    box.classList.add("active-pick");
    box.innerText = `Terpilih (${terpilih.jenjang}): ${terpilih.judul}`;

    // Pastikan kartu terpilih terlihat di layar
    kategoriAktif = "semua";
    document.querySelectorAll(".pill").forEach((p, idx) => p.classList.toggle("active", idx === 0));
    document.getElementById("filter-status").value = "semua";
    render();

    const el = document.getElementById(`card-${terpilih.id}`);
    if (el) {
      el.classList.add("highlighted");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    isSpinning = false;
    btnSurat.disabled = false;
    btnHadis.disabled = false;
  }
}

initTheme();
render();
