const WEBHOOK_URL = "https://discord.com/api/webhooks/1576201506632245342/7luMs6TGuCRJ7Z1FllyQN2nvAomaasayeg76-nb8cXZ7Jeu8m7Olvqo6nhjFf-498EFe";
/* =====================================================
   FORZA KAPAZ — redaktə olunan məlumatlar
   ===================================================== */

/* ---------- 1) DISCORD WEBHOOK (ərizələr bura gəlir) ----------
   Discord → kanal → Kanal ayarları → İnteqrasiyalar → Webhooks →
   "Yeni Webhook" → "Webhook URL-ni kopyala" və aşağıya, dırnaqların içinə yapışdırın.
   DİQQƏT: sayt açıq olduğu üçün bu link hamıya görünür. Ona görə YALNIZ
   bu forma üçün ayrıca kanal və webhook yaradın. Spam olarsa webhook-u silib yenisini yaradın. */
const WEBHOOK_URL = "";   // ← buraya: "https://discord.com/api/webhooks/...."

/* ---------- 2) OYUNLAR ----------
   Yeni oyun: blokları kopyalayıb siyahıya əlavə edin.
   date: "İL-AY-GÜNTSAAT:DƏQİQƏ:00+04:00"  (+04:00 = Bakı vaxtı)
   home: true → Kəpəz evdə, false → səfərdə
   Tarix hələ bəlli deyilsə: date əvəzinə  tbc: "yazı"  qoyun,
   məs.  tbc: "2027 · tarix elan olunacaq"   */
const MATCHES = [
  { date: "2026-12-06T14:30:00+04:00", league: "Premyer Liqa · XIV tur", opponent: "Şamaxı",
    home: false, stadium: "Şamaxı şəhər stadionu" },
  { tbc: "11–12 dekabr · dəqiqləşdirilir", time: "16:30", league: "Premyer Liqa · XV tur", opponent: "Qəbələ",
    home: false, stadium: "Qəbələ şəhər stadionu" },
  { date: "2026-12-22T19:00:00+04:00", league: "Premyer Liqa · XVI tur", opponent: "Sumqayıt",
    home: false, stadium: "Sumqayıt şəhər stadionu" },
  { tbc: "22–24 yanvar 2027 · dəqiqləşdirilir", league: "Premyer Liqa · XVII tur", opponent: "Araz-Naxçıvan",
    home: true, stadium: "Gəncə Şəhər Stadionu" },
  { tbc: "Tarix elan olunacaq", league: "Premyer Liqa · Qərb derbisi", opponent: "Turan Tovuz",
    home: true, stadium: "Gəncə Şəhər Stadionu" },
  { tbc: "Tarix elan olunacaq", league: "Premyer Liqa", opponent: "Neftçi",
    home: true, stadium: "Gəncə Şəhər Stadionu" },
  { tbc: "Tarix elan olunacaq", league: "Premyer Liqa", opponent: "Qarabağ",
    home: false, stadium: "Stadion elan olunacaq" }
];

/* ---------- 3) XƏBƏRLƏR ----------
   Yeni xəbər üçün bu şablonu siyahının ƏN YUXARISINA yapışdırın:
   {
     title: "Xəbərin başlığı",
     date: "28 Noyabr 2026",
     image: "img/xeber1.jpg",
     text: "Xəbərin qısa mətni."
   },
*/
const NEWS = [
  { title: "Forza Kapaz saytı açıldı!", date: "28 Noyabr 2026", image: "img/logo.png",
    text: "Azarkeş klubumuzun səhifəsi fəaliyyətə başladı. Oyunlar, xəbərlər və qəbul — hamısı burada." },
  { title: "Üzvlərin qəbulu başladı", date: "28 Noyabr 2026", image: "img/logo.png",
    text: "Kəpəzi ürəkdən sevənləri sıralarımıza gözləyirik. “Qəbul” bölməsində ərizəni doldurun." }
];

/* =====================================================
   Aşağıdakı hissəyə toxunmaq lazım deyil
   ===================================================== */
const AZ_MONTHS = ["Yanvar","Fevral","Mart","Aprel","May","İyun","İyul","Avqust","Sentyabr","Oktyabr","Noyabr","Dekabr"];
const AZ_DAYS = ["Bazar","Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2, "0");

/* Oyunlar: əvvəl tarixi bəlli olanlar, sonra tarixi gözlənilənlər */
const dated = MATCHES.filter(m => m.date && new Date(m.date) > new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));
const pending = MATCHES.filter(m => !m.date && m.tbc);
const matchesEl = document.getElementById("matches");

function matchCard(m) {
  let when, time;
  if (m.date) {               // tarix və saat birbaşa sətirdən oxunur (Bakı vaxtı)
    const [y, mo, d] = m.date.slice(0, 10).split("-").map(Number);
    when = `${d} ${AZ_MONTHS[mo - 1]}, ${AZ_DAYS[new Date(y, mo - 1, d).getDay()]}`;
    time = m.date.slice(11, 16);
  } else { when = m.tbc; time = m.time || "Vaxt elan olunacaq"; }
  const kapaz = `<div class="team"><div class="crest">K</div><b>Kəpəz</b></div>`;
  const opp = `<div class="team"><div class="crest opp">${esc(m.opponent.trim().charAt(0).toUpperCase())}</div><b>${esc(m.opponent)}</b></div>`;
  return `<article class="match${m.date ? "" : " tbc"}">
    <div class="match-top"><span>${esc(m.league)}</span><em>${m.home ? "EVDƏ" : "SƏFƏRDƏ"}</em></div>
    <div class="match-body">${m.home ? kapaz : opp}<span class="vs">VS</span>${m.home ? opp : kapaz}</div>
    <div class="match-foot"><span>📅 ${esc(when)}</span><span>⏰ ${esc(time)}</span></div>
    <div class="match-foot" style="border:0;padding-top:0"><span>📍 ${esc(m.stadium)}</span>${m.ticket ? `<a href="${esc(m.ticket)}" target="_blank" rel="noopener"><b>Bilet</b></a>` : ""}</div>
  </article>`;
}
const all = [...dated, ...pending];
matchesEl.innerHTML = all.length ? all.map(matchCard).join("") : `<p class="sub">Yaxın oyunlar tezliklə əlavə olunacaq. Bizi izləyin!</p>`;

/* Xəbərlər */
document.getElementById("news").innerHTML = NEWS.map(n => `
  <article class="post">
    <div class="post-img"><img src="${esc(n.image)}" alt="${esc(n.title)}" loading="lazy"></div>
    <div class="post-body"><time>${esc(n.date)}</time><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></div>
  </article>`).join("");

/* Geri sayım — ən yaxın tarixi bəlli olan oyuna */
const next = dated[0];
if (next) {
  document.getElementById("cd-match").textContent = (next.home ? "Kəpəz — " + next.opponent : next.opponent + " — Kəpəz");
  const target = new Date(next.date).getTime();
  const set = (id, v) => document.getElementById(id).textContent = v;
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    set("cd-d", Math.floor(diff / 864e5)); set("cd-h", pad(Math.floor(diff % 864e5 / 36e5)));
    set("cd-m", pad(Math.floor(diff % 36e5 / 6e4))); set("cd-s", pad(Math.floor(diff % 6e4 / 1e3)));
    if (diff === 0) location.reload();   // oyun başlayanda növbəti oyuna keçir
  };
  tick(); setInterval(tick, 1000);
} else document.querySelector(".countdown-wrap").hidden = true;

/* Menyu */
const burger = document.getElementById("burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => { const open = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", open); });
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
addEventListener("scroll", () => document.getElementById("nav").classList.toggle("scrolled", scrollY > 20));
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Qəbul formu → Discord ---------- */
const form = document.getElementById("form"), note = document.getElementById("form-note"), btn = form.querySelector("button[type=submit]");
const toast = document.getElementById("toast");
const say = (txt, cls) => { note.className = "note full " + cls; note.textContent = txt; };
const clip = (s, n) => (String(s || "").trim().slice(0, n)) || "—";
let toastTimer;
function showToast() {
  toast.classList.add("show"); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 6000);
}
toast.addEventListener("click", () => toast.classList.remove("show"));

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (form.website.value) return;                                  // bot tələsi (gizli xana)
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => { const bad = !f.value.trim(); f.classList.toggle("invalid", bad); if (bad) ok = false; });
  if (!ok) return say("Zəhmət olmasa, bütün xanaları doldurun.", "err");
  if (!WEBHOOK_URL) return say("Forma hələ qurulmayıb: script.js faylında WEBHOOK_URL yazın.", "err");

  let last = 0; try { last = +localStorage.getItem("fk_last") || 0; } catch {}
  if (Date.now() - last < 60000) return say("Ərizə artıq göndərilib. Bir az gözləyin.", "err");

  const f = Object.fromEntries(new FormData(form));
  const payload = {
    username: "Forza Kapaz Qəbul",
    allowed_mentions: { parse: [] },                               // @everyone və s. işləməsin
    embeds: [{
      title: "🧣 Yeni ərizə — Forza Kapaz",
      color: 0xFFD500,
      fields: [
        { name: "👤 Ad və soyad", value: clip(f.ad, 80), inline: true },
        { name: "🎂 Yaş", value: clip(f.yas, 3), inline: true },
        { name: "🏟 Oyunlara gəlmə", value: clip(f.tezlik, 40), inline: true },
        { name: "📲 Əlaqə", value: clip(f.elaqe, 80) },
        { name: "💬 Niyə qoşulmaq istəyir?", value: clip(f.niye, 800) }
      ],
      footer: { text: "Forza Kapaz · Kəpəz PFK azarkeşləri" },
      timestamp: new Date().toISOString()
    }]
  };

  btn.disabled = true; btn.textContent = "Göndərilir…";
  try {
    const r = await fetch(WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!r.ok) {
      console.error("Discord xətası:", r.status, await r.text().catch(() => ""));
      throw new Error(r.status === 404 || r.status === 401 ? "Webhook linki səhvdir və ya silinib." :
                      r.status === 429 ? "Çox sorğu göndərilib, bir az gözləyin." : "Kod: " + r.status);
    }
    try { localStorage.setItem("fk_last", Date.now()); } catch {}
    form.reset(); say("", "");
    showToast();
  } catch (err) {
    say(err instanceof TypeError ? "Göndərmək alınmadı. İnterneti yoxla və yenidən cəhd et." : "Göndərmək alınmadı. " + err.message, "err");
  } finally { btn.disabled = false; btn.textContent = "Ərizə göndər"; }
});
