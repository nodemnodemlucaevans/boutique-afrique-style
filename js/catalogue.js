const fmt = (n) => n.toLocaleString("fr-FR") + " FCFA";
const $ = (id) => document.getElementById(id);
const lire = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const PAGE = 20, SEUIL = 50000;
let panier = lire("panier"), favoris = lire("favoris");
let etat = { cat: "Tous", q: "", onglet: "tous", tri: "", max: PAGE }, rendu = 0;

function liste() {
  let l = PRODUITS.filter((p) => (etat.cat === "Tous" || p.categorie === etat.cat) && p.nom.toLowerCase().includes(etat.q));
  if (etat.onglet === "nouveau") l = l.filter((p) => p.nouveau);
  if (etat.onglet === "promo") l = l.filter((p) => p.ancien);
  if (etat.tri === "asc") l.sort((a, b) => a.prix - b.prix);
  if (etat.tri === "desc") l.sort((a, b) => b.prix - a.prix);
  if (etat.tri === "note") l.sort((a, b) => b.note - a.note);
  if (etat.tri === "vendus") l.sort((a, b) => b.vendus - a.vendus);
  return l;
}

function carte(p, i) {
  const r = p.ancien ? Math.round((1 - p.prix / p.ancien) * 100) : 0;
  const v = p.vendus >= 1000 ? (p.vendus / 1000).toFixed(1) + "k+" : p.vendus + "+";
  return `<article class="carte" style="--i:${i}">
    <div class="visuel" style="--c:${p.couleur}"><span class="ph">${ic("bag")}</span>
      <img src="${p.image}" alt="${p.nom}" loading="lazy" onload="this.classList.add('ok')" onerror="this.remove()">
      ${r ? `<span class="promo">-${r}%</span>` : ""}${p.nouveau ? `<span class="nouveau">NEW</span>` : ""}
      <button class="coeur ${favoris[p.id] ? "on" : ""}" data-coeur="${p.id}" aria-label="Favori">${ic("heart")}</button>
      <button class="plus" data-ajout="${p.id}" aria-label="Ajouter au panier">${ic("plus")}</button>
    </div>
    <div class="infos"><h3>${p.nom}</h3>
      ${p.vendus > 6000 ? '<div class="best">#1 BEST-SELLER</div>' : ""}
      <div class="vendus">${v} vendus</div>
      <div><span class="prix">${fmt(p.prix)}</span>${p.ancien ? `<span class="ancien">${fmt(p.ancien)}</span>` : ""}</div>
      <div class="note">${ic("star")} ${p.note}</div></div></article>`;
}

function afficher(reset) {
  const l = liste();
  if (reset) { $("grille").innerHTML = ""; rendu = 0; etat.max = PAGE; }
  $("grille").insertAdjacentHTML("beforeend", l.slice(rendu, etat.max).map((p, i) => carte(p, i)).join(""));
  rendu = Math.min(etat.max, l.length);
  $("nb").textContent = l.length + " article(s)";
  if (!l.length) $("grille").innerHTML = '<p class="vide">Aucun article trouvé.</p>';
}

function marquer(conteneur, bouton) {
  conteneur.querySelectorAll("button").forEach((b) => b.classList.toggle("actif", b === bouton));
}

function toast(msg) {
  $("toast").textContent = msg; $("toast").classList.add("visible");
  setTimeout(() => $("toast").classList.remove("visible"), 1600);
}

function majPanier() {
  let total = 0, nb = 0;
  const html = Object.keys(panier).map((id) => {
    const p = PRODUITS.find((x) => x.id == id), q = panier[id];
    total += p.prix * q; nb += q;
    return `<div class="ligne"><img class="mini" src="${p.image}" alt="" style="background:${p.couleur}" onerror="this.style.visibility='hidden'">
      <div>${p.nom}<br><b class="prix">${fmt(p.prix)}</b></div>
      <span><button data-id="${id}" data-d="-1">−</button> ${q} <button data-id="${id}" data-d="1">+</button></span></div>`;
  }).join("");
  $("p-liste").innerHTML = html || "<p>Votre panier est vide.</p>";
  $("p-total").textContent = fmt(total);
  $("badge").textContent = nb;
  const reste = SEUIL - total;
  $("livraison").innerHTML = (reste > 0 ? `Plus que <b>${fmt(reste)}</b> pour la livraison gratuite` : ic("check") + " Livraison gratuite !")
    + `<div class="barre-l"><i style="width:${Math.min(100, total / SEUIL * 100)}%"></i></div>`;
}

function changer(id, d) {
  panier[id] = (panier[id] || 0) + d;
  if (panier[id] <= 0) delete panier[id];
  ecrire("panier", panier); majPanier();
}

function basculer(ouvert) {
  $("panier").classList.toggle("ouvert", ouvert);
  $("voile").classList.toggle("ouvert", ouvert);
}

$("cats").innerHTML = ["Tous", ...Object.keys(CATEGORIES)].map((c) => `<button class="${c === "Tous" ? "actif" : ""}">${c}</button>`).join("");
$("cats").addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  etat.cat = e.target.textContent; marquer($("cats"), e.target); afficher(true);
});
$("onglets").addEventListener("click", (e) => {
  if (!e.target.dataset.onglet) return;
  etat.onglet = e.target.dataset.onglet; marquer($("onglets"), e.target); afficher(true);
});
$("tri").addEventListener("change", (e) => { etat.tri = e.target.value; afficher(true); });
$("recherche").addEventListener("input", (e) => { etat.q = e.target.value.toLowerCase().trim(); afficher(true); });

$("grille").addEventListener("click", (e) => {
  const a = e.target.closest("[data-ajout]"), c = e.target.closest("[data-coeur]");
  if (a) { const id = a.dataset.ajout; panier[id] = (panier[id] || 0) + 1; ecrire("panier", panier); majPanier(); toast("Ajouté au panier ✓"); }
  if (c) { const id = c.dataset.coeur; if (favoris[id]) delete favoris[id]; else favoris[id] = true; ecrire("favoris", favoris); c.classList.toggle("on"); }
});
$("p-liste").addEventListener("click", (e) => { if (e.target.dataset.id) changer(e.target.dataset.id, +e.target.dataset.d); });
$("ouvrir-panier").addEventListener("click", () => basculer(true));
$("bas-panier").addEventListener("click", () => basculer(true));
$("fermer-panier").addEventListener("click", () => basculer(false));
$("voile").addEventListener("click", () => basculer(false));
$("commander").addEventListener("click", () => {
  if (!Object.keys(panier).length) return toast("Votre panier est vide");
  panier = {}; ecrire("panier", panier); majPanier(); basculer(false); toast("Commande enregistrée, merci !");
});

new IntersectionObserver((e) => {
  if (e[0].isIntersecting && rendu < liste().length) { etat.max += PAGE; afficher(false); }
}, { rootMargin: "400px" }).observe($("sentinelle"));

const piste = $("piste"), n = piste.children.length;
let s = 0;
$("points").innerHTML = "<i></i>".repeat(n);
function aller(i) {
  s = (i + n) % n; piste.style.transform = `translateX(-${s * 100}%)`;
  $("points").querySelectorAll("i").forEach((d, k) => d.classList.toggle("on", k === s));
}
setInterval(() => aller(s + 1), 4000);

function chrono() {
  const fin = new Date(); fin.setHours(23, 59, 59, 0);
  const d = Math.max(0, fin - new Date()), p = (x) => String(x).padStart(2, "0");
  $("chrono").textContent = `${p(Math.floor(d / 3600000))}:${p(Math.floor(d / 60000) % 60)}:${p(Math.floor(d / 1000) % 60)}`;
}
setInterval(chrono, 1000);

window.addEventListener("scroll", () => $("haut").classList.toggle("on", window.scrollY > 600));
$("haut").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

aller(0); chrono(); majPanier(); afficher(true);
