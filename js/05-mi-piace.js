// Traccia 05 · Il contatore dei "Mi piace"
// La consegna è nel README, alla voce "05 · Il contatore dei "Mi piace"".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoLike = 10;

function mettiLike() {
  likeAttuali += 1;
  numeroDiLike.innerHTML = likeAttuali;
  if (likeAttuali === massimoLike) {
    pulsanteLike.disabled = true;
    messaggioErrore.innerHTML = "Hai raggiunto il massimo";


  }
}
function azzeraLike() {
  likeAttuali = 0;
  numeroDiLike.innerText = 0;
  pulsanteLike.disabled = false;
  messaggioErrore.innerHTML = ""
}


let likeAttuali = 0;
const numeroDiLike = document.getElementById("numero-like");
const pulsanteLike = document.getElementById("pulsante-like");
const pulsanteAzzera = document.getElementById("pulsante-azzera")
const messaggioErrore = document.querySelector("#messaggio-like");
pulsanteLike.addEventListener("click", mettiLike);
pulsanteAzzera.addEventListener("click", azzeraLike);
