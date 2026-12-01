// Traccia 03 · Il tema scuro
// La consegna è nel README, alla voce "03 · Il tema scuro".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
function impostaTemaScuro() {
  corpoPagina.classList.toggle("tema-scuro")
  if (corpoPagina.classList.contains("tema-scuro")) {
    pulsanteTemaScuro.innerText = "Tema chiaro";
  } else {
    pulsanteTemaScuro.innerText = "Tema scuro";
  }

}

const corpoPagina = document.querySelector("body");
const pulsanteTemaScuro = document.getElementById("pulsante-tema");
pulsanteTemaScuro.addEventListener("click", impostaTemaScuro);



