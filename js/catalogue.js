let total = 0;
const compteur = document.getElementById("compteur");

document.querySelectorAll(".ajouter").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    total++;
    compteur.textContent = total;
  });
});
