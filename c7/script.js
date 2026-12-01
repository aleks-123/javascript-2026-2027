//! 1. Selektiranje na HTML ELEMENTI (DOM)
const naslov = document.getElementById("naslov");
// const naslov = document.querySelector('#naslov')
console.log(naslov.textContent);

const voved = document.querySelector(".voved");
console.log(voved.textContent);

//! 2. Pormena na tekst preku JavaScript
const poraka = document.getElementById("poraka");
const kopceTekst = document.getElementById("kopceTekst");

function promeniTekst() {
  poraka.textContent = "Ovoj tekst go zameni JavaScript";
}

kopceTekst.addEventListener("click", promeniTekst);

//! Zemete go novoto kopce so getElementById
//! Kreirajte funkcija sto kje go promenuva na Ovaj test napishan vo HTML.
//! na samoto kopce dodadete addEvenListener na click da se promeni povtorno tekstot
