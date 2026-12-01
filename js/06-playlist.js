// Traccia 06 · La playlist
// La consegna è nel README, alla voce "06 · La playlist".

// # I dati: sono già pronti, non cambiarli.
const braniPlaylist = ['Azzurro', 'Volare', 'Felicità', 'Sarà perché ti amo', 'Vamos a la playa',];
const listaBrani = document.getElementById("lista-brani");
const quantiBraniSono = document.getElementById("numero-brani")
let lista = ""
braniPlaylist.forEach((brano) => {
  lista += `<li>${brano}</li>`;

});
listaBrani.innerHTML = lista;
quantiBraniSono.innerText = `${braniPlaylist.length} brani`;

