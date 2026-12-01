// Traccia 02 · I libri in saldo
// La consegna è nel README, alla voce "02 · I libri in saldo".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina: sono i libri della lista.
const libriInSaldo = document.querySelectorAll(".in-saldo");
libriInSaldo.forEach((libro) => libro.classList.add("evidenziato"));
const quantiLibriInSaldo = document.getElementById("conteggio-saldi");
quantiLibriInSaldo.innerText = `Libri in saldo: ${libriInSaldo.length}`
