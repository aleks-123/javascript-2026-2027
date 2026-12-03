// 1.
console.log("pocetok");

setTimeout(() => {
  console.log("set timeout");
}, 1000);

console.log("kraj");

// 2.
console.log("primer 2.1");

setTimeout(() => {
  console.log("set timeout 20000ms");
}, 5000);

console.log("primer 2.2");

setTimeout(() => {
  console.log("set timeout 500ms");
}, 500);

console.log("primer 2.3");

//! Promise vo JavaScript e objekt shto go pretstavuva idniot rezultat na operacijata
//? fullfiled -> promisot(operacijata) uspesno zavrsila
//? rejected -> operacijata zavrshila so greska
//? pending -> operacijata e vo tek

//! syncrono -> kodot se izvrsuva odozgora pa nadolu
//! asyncrono -> kodot se izvrsuva koga e gotov, i ne im preci na ostanatite funkcii da se izvrshat pred nego

// API e parce na software sto vrsi interakcija so drugo parce na software

// https://jsonplaceholder.typicode.com/posts

////
const kopce = document.querySelector("#kopce");
const rezultat = document.querySelector("#rezultat");

const vcitajKorisnik = async () => {
  rezultat.textContent = "Se vcituva";
  kopce.disabled = true;

  try {
    const odgovor = await fetch("https://jsonplaceholder.typicode.com/users/1");
    console.log(odgovor);

    if (!odgovor.ok) {
      throw new Error(`HTTP ${odgovor.status}`);
    }

    const korisnik = await odgovor.json();
    console.log(korisnik);
    rezultat.textContent = `${korisnik.name} - ${korisnik.address.city}`;
  } catch (error) {
    console.log(error);
    rezultat.textContent = "Korisinkot nemozeshe da se vcita";
  } finally {
    kopce.disabled = false;
  }
};

console.log(kopce);

kopce.addEventListener("click", vcitajKorisnik);

/////////////

const kopceLista = document.querySelector("#kopceLista");
const statusSoKopce = document.querySelector("#statusSoKopce");
const listaSoKopce = document.querySelector("#listaSoKopce");

const vcitajKorisnici = async () => {
  statusSoKopce.textContent = "Se vcituva listata";
  listaSoKopce.textContent = "";
  kopceLista.disabled = true;

  try {
    const odgovor = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!odgovor.ok) {
      throw new Error(`HTTP ${odgovor.status}`);
    }

    const korisnici = await odgovor.json();

    korisnici.forEach((korisnik) => {
      const stavka = document.createElement("li");
      stavka.textContent = `${korisnik.name} - ${korisnik.address.city}`;
      listaSoKopce.append(stavka);
    });
    statusSoKopce.textContent = `Vcitani se ${korisnici.length} korisnici`;
  } catch (error) {
    statusSoKopce.textContent = "Listata ne mozeshe da se vcita";
    console.log(error.message);
  } finally {
    kopceLista.disabled = false;
  }
};

kopceLista.addEventListener("click", vcitajKorisnici);

//! Vezba na chas

//https://dog.ceo/api/breeds/image/random

//? Dodaj kopce prikazi kuce i eden <img> so alt="fotografija od kuce"
//? na klik napravi fetch so async/await i ispecati go objektot vo konzola
//? Vo poleto message kje ja najdesh adresata na fotografijata, postavija vo src vo <img>
//? ocekuvano po sekoj klik da se vcituva edna slucajno izbrana slika
//? primer payload
//! {"message":"https://images.dog.ceo/breeds/havanese/00100trportrait_00100_burst20191112123933390_cover.jpg","status":"success"}
// slikaOdgovor = await odgovor.json()
// const slika = document.createElement('img')
// slika.src = linkot od slikata
// slika.alt = fotografija od kuce
// slika.classList.add('slika-kuce')
// fotografijaKuce.append(slika)

//! za domasna da se iskoristi ova api
//? https://swapi.dev/ - Star Wars API
