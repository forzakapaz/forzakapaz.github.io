/* =====================================================
   FORZA KAPAZ — redaktə olunan məlumatlar
   ===================================================== */

/* ---------- 1) OYUNLAR ----------
   Yeni oyun əlavə etmək üçün aşağıdakı bloku kopyalayıb
   siyahının sonuna (vergüllə) yapışdırın.
   date formatı: "İL-AY-GÜN SAAT:DƏQİQƏ"  (məs. 2026-12-06T17:00)
   home: true  → Kapaz evdə oynayır, false → səfərdə  */
const MATCHES = [
  {
    date: "2026-12-06T17:00",
    league: "Premyer Liqa",
    opponent: "Rəqib komanda 1",     // ← rəqibin adını yazın
    home: true,
    stadium: "Gəncə şəhər stadionu",
    ticket: ""                        // bilet linki (boş qala bilər)
  },
  {
    date: "2026-12-13T15:00",
    league: "Premyer Liqa",
    opponent: "Rəqib komanda 2",
    home: false,
    stadium: "Səfər oyunu",
    ticket: ""
  },
  {
    date: "2026-12-20T16:30",
    league: "Azərbaycan Kuboku",
    opponent: "Rəqib komanda 3",
    home: true,
    stadium: "Gəncə şəhər stadionu",
    ticket: ""
  }
];

/* ---------- 2) XƏBƏRLƏR ----------
   Yeni xəbər üçün bu şablonu kopyalayıb siyahının
   ƏN YUXARISINA yapışdırın (yeni xəbər birinci görünsün):

   {
     title: "Xəbərin başlığı",
     date: "28 Noyabr 2026",
     image: "img/xeber1.jpg",      // şəkli img qovluğuna atın
     text: "Xəbərin qısa mətni burada yazılır."
   },
*/
const NEWS = [
  {
    title: "Forza Kapaz saytı açıldı!",
    date: "28 Noyabr 2026",
    image: "img/logo.png",
    text: "Azarkeş klubumuzun rəsmi səhifəsi fəaliyyətə başladı. Oyunlar, xəbərlər və qəbul — hamısı burada."
  },
  {
    title: "Üzvlərin qəbulu başladı",
    date: "28 Noyabr 2026",
    image: "img/logo.png",
    text: "Kapazı ürəkdən sevənləri sıralarımıza gözləyirik. “Qəbul” bölməsində ərizəni doldurun."
  }
];

/* ---------- 3) ƏRİZƏ FORMASI ----------
   Pulsuz qəbul üçün formspree.io-da qeydiyyatdan keçin,
   verilən linki bura yazın. Boş qalsa, ərizə e-poçt proqramında açılır. */
const FORM_URL = "";                       // məs.: "https://formspree.io/f/xxxxxxx"
const FORM_EMAIL = "forzakapaz@gmail.com"; // ← öz e-poçtunuzu yazın

/* =====================================================
   Aşağıdakı hissəyə toxunmaq lazım deyil
   ===================================================== */
const AZ_MONTHS = ["Yanvar","Fevral","Mart","Aprel","May","İyun","İyul","Avqust","Sentyabr","Oktyabr","Noyabr","Dekabr"];
const AZ_DAYS = ["Bazar","B.e.","Ç.a.","Çərşənbə","C.a.","Cümə","Şənbə"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2, "0");

/* Oyunlar */
const upcoming = MATCHES.filter(m => new Date(m.date) > new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));
const matchesEl = document.getElementById("matches");
matchesEl.innerHTML = upcoming.length ? upcoming.map(m => {
  const d = new Date(m.date);
  const kapaz = `<div class="team"><div class="crest">K</div><b>Kapaz</b></div>`;
  const opp = `<div class="team"><div class="crest opp">${esc(m.opponent.trim().charAt(0).toUpperCase())}</div><b>${esc(m.opponent)}</b></div>`;
  return `<article class="match">
    <div class="match-top"><span>${esc(m.league)}</span><em>${m.home ? "EVDƏ" : "SƏFƏRDƏ"}</em></div>
    <div class="match-body">${m.home ? kapaz : opp}<span class="vs">VS</span>${m.home ? opp : kapaz}</div>
    <div class="match-foot"><span>📅 ${d.getDate()} ${AZ_MONTHS[d.getMonth()]}, ${AZ_DAYS[d.getDay()]}</span><span>⏰ ${pad(d.getHours())}:${pad(d.getMinutes())}</span></div>
    <div class="match-foot" style="border:0;padding-top:0"><span>📍 ${esc(m.stadium)}</span>${m.ticket ? `<a href="${esc(m.ticket)}" target="_blank" rel="noopener"><b>Bilet →</b></a>` : ""}</div>
  </article>`;
}).join("") : `<p class="sub">Yaxın oyunlar tezliklə əlavə olunacaq. Bizi izləyin!</p>`;

/* Xəbərlər */
document.getElementById("news").innerHTML = NEWS.map(n => `
  <article class="post">
    <div class="post-img"><img src="${esc(n.image)}" alt="${esc(n.title)}" loading="lazy"></div>
    <div class="post-body"><time>${esc(n.date)}</time><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></div>
  </article>`).join("");

/* Geri sayım */
const next = upcoming[0];
if (next) {
  document.getElementById("cd-match").textContent = "Kapaz — " + next.opponent;
  const tick = () => {
    let diff = Math.max(0, new Date(next.date) - new Date());
    const set = (id, v) => document.getElementById(id).textContent = v;
    set("cd-d", Math.floor(diff / 864e5)); set("cd-h", pad(Math.floor(diff % 864e5 / 36e5)));
    set("cd-m", pad(Math.floor(diff % 36e5 / 6e4))); set("cd-s", pad(Math.floor(diff % 6e4 / 1e3)));
  };
  tick(); setInterval(tick, 1000);
} else document.querySelector(".countdown-wrap").hidden = true;

/* Menyu */
const burger = document.getElementById("burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
addEventListener("scroll", () => document.getElementById("nav").classList.toggle("scrolled", scrollY > 20));
document.getElementById("year").textContent = new Date().getFullYear();

/* Forma */
const form = document.getElementById("form"), note = document.getElementById("form-note");
form.addEventListener("submit", async e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => { const bad = !f.value.trim(); f.classList.toggle("invalid", bad); if (bad) ok = false; });
  if (!ok) { note.className = "note full err"; note.textContent = "Zəhmət olmasa, bütün vacib xanaları doldurun."; return; }
  const data = Object.fromEntries(new FormData(form));
  if (FORM_URL) {
    try {
      const r = await fetch(FORM_URL, { method: "POST", headers: { "Accept": "application/json" }, body: new FormData(form) });
      if (!r.ok) throw 0;
      form.reset(); note.className = "note full ok"; note.textContent = "Ərizən göndərildi! Tezliklə səninlə əlaqə saxlayacağıq. Forza Kapaz! 💛💙";
    } catch { note.className = "note full err"; note.textContent = "Xəta baş verdi. Bir az sonra yenidən cəhd edin."; }
  } else {
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${FORM_EMAIL}?subject=${encodeURIComponent("Forza Kapaz — yeni ərizə")}&body=${encodeURIComponent(body)}`;
    note.className = "note full ok"; note.textContent = "E-poçt proqramı açılır — ərizəni göndərməyi unutma!";
  }
});
