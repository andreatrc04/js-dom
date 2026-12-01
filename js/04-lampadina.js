// Traccia 04 · La lampadina
// La consegna è nel README, alla voce "04 · La lampadina".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina. Le due immagini sono nella cartella img.

function accendiLampadina() {
  if (statoLuce === "Spenta") {
    fotoLampadina.src = "img/lampadina-accesa.svg";
    fotoLampadina.alt = "Lampadina accesa";
    pulsanteLampadina.innerText = "Spegni";
    statoLuce = "Accesa"
  } else {
    pulsanteLampadina.innerText = "Accendi";
    fotoLampadina.src = "img/lampadina-spenta.svg";
    fotoLampadina.alt = "Lampadina spenta";
    pulsanteLampadina.innerText = "Accendi";
    statoLuce = "Spenta"
  }
}
let statoLuce = "Spenta";
const fotoLampadina = document.querySelector("img");
const pulsanteLampadina = document.getElementById("pulsante-luce");
pulsanteLampadina.addEventListener("click", accendiLampadina);
