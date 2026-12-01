// Traccia 08 · La newsletter
// La consegna è nel README, alla voce "08 · La newsletter".

// # I dati: sono già pronti, non cambiarli.
// I dati arrivano dal form.

const campoNome = document.getElementById("campo-nome");
const campoEmail = document.getElementById("campo-email");
const messaggio = document.getElementById("messaggio-newsletter");
const invioForm = document.getElementById("modulo-newsletter");
invioForm.addEventListener("submit", function (controllaCampi) {
  controllaCampi.preventDefault();
  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  if (!nome || !email) {
    messaggio.innerText = "Scrivi il nome e la email";
    messaggio.className = "errore";
  } else {
    messaggio.innerText = `Grazie ${nome}, ti scriveremo a ${email}`;
    messaggio.className = "successo";
    campoNome.value = "";
    campoEmail.value = "";
  }
})

