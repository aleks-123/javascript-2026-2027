//!  Selektiranje na HTML ELEMENTI (DOM)
const naslov = document.getElementById("naslov");
// const naslov = document.querySelector('#naslov')
console.log(naslov.textContent);

const voved = document.querySelector(".voved");
console.log(voved.textContent);

//! 1. Pormena na tekst preku JavaScript
const poraka = document.getElementById("poraka");
const kopceTekst = document.getElementById("kopceTekst");

function promeniTekst() {
  poraka.textContent = "Ovoj tekst go zameni JavaScript";
}

kopceTekst.addEventListener("click", promeniTekst);

//! Zemete go novoto kopce so getElementById
//! Kreirajte funkcija sto kje go promenuva na Ovaj test napishan vo HTML.
//! na samoto kopce dodadete addEvenListener na click da se promeni povtorno tekstot

const kopceTest = document.getElementById("kopceTest");
function vratiTekst() {
  poraka.textContent = "Ova e tekst napishan vo HTML.";
}
kopceTest.addEventListener("click", vratiTekst);

//! 2. Menuvanje CSS preku style

const tekstStil = document.getElementById("tekstStil");
const kopceStil = document.getElementById("kopceStil");

kopceStil.addEventListener("click", () => {
  tekstStil.style.color = "#325325";
  tekstStil.style.fontSize = "22px";
});

//! 3. Povrzuvanje so klasa od style.css

const beleska = document.getElementById("beleska");

const kopceIstakni = document.getElementById("kopceIstakni");
console.log(kopceIstakni.textContent);
const kopceTrgni = document.getElementById("kopceTrgni");
console.log(kopceTrgni.textContent);

kopceIstakni.addEventListener("click", () => {
  beleska.classList.add("istaknato");
});

kopceTrgni.addEventListener("click", () => {
  beleska.classList.remove("istaknato");
});

//! 4. Vrednost od input
const ime = document.getElementById("ime");
const pozdrav = document.getElementById("pozdrav");
const kopcePozdrav = document.getElementById("kopcePozdrav");

kopcePozdrav.addEventListener("click", () => {
  const vnesenoIme = ime.value.trim();

  if (vnesenoIme === "") {
    pozdrav.textContent = "Prvo vnesi ime";
  } else {
    pozdrav.textContent = `Zdravo, ${vnesenoIme}`;
  }
});

//! 5. Brojac -> Promenliva i prikaz na stranata
const brojac = document.getElementById("brojac");
const kopceZgolemi = document.getElementById("kopceZgolemi");
const kopceReset = document.getElementById("kopceReset");

let broj = 0;

kopceZgolemi.addEventListener("click", () => {
  broj++;
  brojac.textContent = broj;
});

kopceReset.addEventListener("click", () => {
  broj = 0;
  brojac.textContent = broj;
});

//! Boolean

const detail = document.getElementById("detail");
const kopceDetail = document.getElementById("kopceDetail");

kopceDetail.addEventListener("click", () => {
  detail.hidden = !detail.hidden;

  if (detail.hidden) {
    kopceDetail.textContent = "Prikazi objasnuvanje";
  } else {
    kopceDetail.textContent = "skrij objasnuvanje";
  }

  console.log(detail.hidden);

  kopceDetail.setAttribute("aria-expanded", String(!detail.hidden));
});

//! poslednata vezba da se iskoristi so klasa hide i show
//! Od nekoja domasna po css i html, da implementirate javaSCript
