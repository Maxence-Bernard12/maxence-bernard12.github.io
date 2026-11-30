const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", function () {
  burger.classList.toggle("ouvert");
  nav.classList.toggle("ouvert");
});

const liensNav = document.querySelectorAll(".nav a");

liensNav.forEach(function (lien) {
  lien.addEventListener("click", function () {
    burger.classList.remove("ouvert");
    nav.classList.remove("ouvert");
  });
});

const boutonsVoir = document.querySelectorAll(".voir");

boutonsVoir.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    const fenetre = document.getElementById(bouton.dataset.fenetre);
    fenetre.showModal();
    document.body.style.overflow = "hidden";
  });
});

const fenetres = document.querySelectorAll("dialog");

fenetres.forEach(function (fenetre) {
  fenetre.querySelector(".fermer").addEventListener("click", function () {
    fenetre.close();
  });

  fenetre.addEventListener("click", function (e) {
    if (e.target === fenetre) {
      fenetre.close();
    }
  });

  fenetre.addEventListener("close", function () {
    document.body.style.overflow = "";
  });
});

const elements = document.querySelectorAll(".apparait");

const observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

elements.forEach(function (element) {
  observateur.observe(element);
});

document.getElementById("annee").textContent = new Date().getFullYear();
