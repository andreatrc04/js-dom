// Traccia 09 · Il carrello della frutta
// La consegna è nel README, alla voce "09 · Il carrello della frutta".

// # I dati: sono già pronti, non cambiarli.
const listinoFrutta = [
  { nome: 'Mele', prezzoAlChilo: 2.2 },
  { nome: 'Arance', prezzoAlChilo: 1.8 },
  { nome: 'Cachi', prezzoAlChilo: 3 },
  { nome: 'Melograni', prezzoAlChilo: 4.5 },
];
const campoFrutto = document.getElementById("campo-frutto");
const formAggiungiAlCarrello = document.getElementById("modulo-carrello");
const messaggioErrore = document.getElementById("messaggio-errore");
const campochili = document.getElementById("campo-chili");
const totaleCarrello = document.getElementById("totale-carrello");
const listaCarrello = document.getElementById("lista-carrello");
let opzioneProdotti = "";
listinoFrutta.forEach((frutto) => {
  opzioneProdotti += `<option value="${frutto.nome}">${frutto.nome} (${frutto.prezzoAlChilo.toFixed(2)} €/kg)</option>`
})
campoFrutto.innerHTML = opzioneProdotti;
formAggiungiAlCarrello.addEventListener("submit", (aggiungiAlCarrello) => {
  aggiungiAlCarrello.preventDefault();
  if (parseInt(campochili.value) < 1 || isNaN(parseInt(campochili.value)) || parseInt(campochili.value) === "") {
    messaggioErrore.innerHTML = "Scrivi quanti chili, da 1 in su";
  } else {
    const fruttoSelezionato = listinoFrutta.find((frutto) => frutto.nome === campoFrutto.value);
    listaCarrello.innerHTML += `<li>${fruttoSelezionato.nome}, ${campochili.value} kg: ${(fruttoSelezionato.prezzoAlChilo * parseFloat(campochili.value)).toFixed(2)} €</li>`;
    messaggioErrore.innerHTML = "";
    totaleCarrello.innerHTML =  (parseFloat(totaleCarrello.innerHTML) + fruttoSelezionato.prezzoAlChilo * parseFloat(campochili.value)).toFixed(2) + " €";
  }
})
 
