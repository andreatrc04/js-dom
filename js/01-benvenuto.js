// Traccia 01 · Il benvenuto della libreria
// La consegna è nel README, alla voce "01 · Il benvenuto della libreria".

// # I dati: sono già pronti, non cambiarli.
const nomeNegozio = 'Libreria Pagine Sparse';
const orarioApertura = '9:30';
const nome = document.getElementById("nome-negozio");
nome.innerText = nomeNegozio;
const messaggio = document.getElementById("messaggio-benvenuto");
messaggio.innerHTML = `oggi apriamo alle <strong> ${orarioApertura}</strong>`;