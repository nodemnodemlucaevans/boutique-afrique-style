const $ = (id) => document.getElementById(id);
const form = $("formulaire");
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RE_TEL = /^\+?[\d\s.-]{8,16}$/;

const regles = {
  nom: (v) => (v.length < 2 ? "Veuillez saisir votre nom (2 caractères minimum)." : ""),
  email: (v) => (!v ? "L'adresse email est obligatoire." : !RE_EMAIL.test(v) ? "Cette adresse email n'est pas valide." : ""),
  telephone: (v) => (v && !RE_TEL.test(v) ? "Numéro invalide (ex. +225 07 00 00 00 00)." : ""),
  sujet: (v) => (!v ? "Veuillez choisir un sujet." : ""),
  message: (v) => (v.length < 10 ? "Votre message est trop court (10 caractères minimum)." : v.length > 500 ? "Votre message dépasse 500 caractères." : "")
};

function verifier(champ) {
  const el = form.elements[champ];
  const valeur = el.value.trim();
  const msg = regles[champ](valeur);
  $("erreur-" + champ).textContent = msg;
  el.classList.toggle("invalide", msg !== "");
  el.classList.toggle("valide", msg === "" && valeur !== "");
  el.setAttribute("aria-invalid", msg ? "true" : "false");
  return msg === "";
}

Object.keys(regles).forEach((champ) => {
  const el = form.elements[champ];
  el.addEventListener("blur", () => verifier(champ));
  el.addEventListener("input", () => {
    if (el.classList.contains("invalide")) verifier(champ);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const resultats = Object.keys(regles).map(verifier);
  if (resultats.includes(false)) {
    const premier = form.querySelector(".invalide");
    if (premier) premier.focus();
    return;
  }
  const bouton = $("envoyer");
  bouton.disabled = true;
  bouton.textContent = "Envoi en cours...";
  setTimeout(() => {
    $("prenom-succes").textContent = form.elements.nom.value.trim();
    form.hidden = true;
    $("succes").hidden = false;
    bouton.disabled = false;
    bouton.textContent = "Envoyer le message";
    $("succes").scrollIntoView({ behavior: "smooth", block: "center" });
  }, 900);
});

$("nouveau").addEventListener("click", () => {
  form.reset();
  form.querySelectorAll(".valide, .invalide").forEach((el) => el.classList.remove("valide", "invalide"));
  document.querySelectorAll(".erreur").forEach((e) => (e.textContent = ""));
  $("compteur").textContent = "0";
  form.hidden = false;
  $("succes").hidden = true;
  form.elements.message.addEventListener("input", () => {
  const n = form.elements.message.value.length;
  $("compteur").textContent = n;
  $("compteur").parentElement.classList.toggle("limite", n > 500);
});

try {
  const panier = JSON.parse(localStorage.getItem("panier")) || {};
  $("badge").textContent = Object.values(panier).reduce((a, b) => a + b, 0);
} catch (e) {}


});
const obs = new IntersectionObserver((entrees) => {
  entrees.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));