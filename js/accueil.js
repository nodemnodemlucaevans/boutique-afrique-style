const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toLocaleString("fr-FR") + " FCFA";

const ARTICLES = [
  { nom: "Robe wax fleurie", prix: 25000, ancien: 32000, emoji: "👗", c: "#f9c6d0" },
  { nom: "Chemise bogolan", prix: 18000, ancien: 22000, emoji: "👔", c: "#c6d8f9" },
  { nom: "Sac en raphia", prix: 12000, ancien: 15000, emoji: "👜", c: "#d4e8d0" },
  { nom: "Collier perlé", prix: 6500, ancien: 9000, emoji: "📿", c: "#f7e3a1" },
  { nom: "Sandales cuir", prix: 15000, ancien: 19000, emoji: "👟", c: "#d9d2c5" },
  { nom: "Boubou brodé", prix: 35000, ancien: 45000, emoji: "🥻", c: "#e8d5f0" },
  { nom: "Chapeau tressé", prix: 8000, ancien: 0, emoji: "👒", c: "#fde8a8" },
  { nom: "Ensemble pagne", prix: 30000, ancien: 38000, emoji: "🧥", c: "#f9d9c6" },
  { nom: "Bracelet doré", prix: 3500, ancien: 5000, emoji: "💍", c: "#f7e3a1" },
  { nom: "Robe fillette", prix: 9000, ancien: 0, emoji: "🧸", c: "#fde8a8" },
  { nom: "Foulard en soie", prix: 7500, ancien: 10000, emoji: "🧣", c: "#c6f0e8" },
  { nom: "Polo coton", prix: 11000, ancien: 0, emoji: "👕", c: "#c6d8f9" }
];

function carte(a) {
  const r = a.ancien ? Math.round((1 - a.prix / a.ancien) * 100) : 0;
  return `<a class="prod" href="catalogue.html">
    <div class="prod-img" style="--c:${a.c}">${a.emoji}${r ? `<span class="prod-promo">-${r}%</span>` : ""}</div>
    <div class="prod-infos"><h3>${a.nom}</h3>
      <span class="prix">${fmt(a.prix)}</span>${a.ancien ? `<span class="ancien">${fmt(a.ancien)}</span>` : ""}</div></a>`;
}
$("flash").innerHTML = ARTICLES.filter((a) => a.ancien).slice(0, 8).map(carte).join("");
$("tendances").innerHTML = ARTICLES.slice(0, 8).map(carte).join("");

try {
  const p = JSON.parse(localStorage.getItem("panier")) || {};
  $("badge").textContent = Object.values(p).reduce((a, b) => a + b, 0);
} catch (e) {}

const piste = $("piste"), n = piste.children.length;
let s = 0;
$("points").innerHTML = "<i></i>".repeat(n);
function aller(i) {
  s = (i + n) % n;
  piste.style.transform = `translateX(-${s * 100}%)`;
  $("points").querySelectorAll("i").forEach((d, k) => d.classList.toggle("on", k === s));
}
setInterval(() => aller(s + 1), 4500);
aller(0);

function chrono() {
  const fin = new Date(); fin.setHours(23, 59, 59, 0);
  const d = Math.max(0, fin - new Date()), p = (x) => String(x).padStart(2, "0");
  $("h").textContent = p(Math.floor(d / 3600000));
  $("m").textContent = p(Math.floor(d / 60000) % 60);
  $("s").textContent = p(Math.floor(d / 1000) % 60);
}
setInterval(chrono, 1000);
chrono();

const obs = new IntersectionObserver((entrees) => {
  entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

$("news").addEventListener("submit", (e) => {
  e.preventDefault(); e.target.reset();
  $("toast").textContent = "Merci, vous êtes inscrit(e) ✓";
  $("toast").classList.add("visible");
  setTimeout(() => $("toast").classList.remove("visible"), 2000);
});