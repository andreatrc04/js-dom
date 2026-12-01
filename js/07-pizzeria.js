// Traccia 07 · Il menu della pizzeria
// La consegna è nel README, alla voce "07 · Il menu della pizzeria".

// # I dati: sono già pronti, non cambiarli.

function mostraPizzeEconomiche() {
  const listaPizzeEconomiche = menuPizzeria.filter((pizza) => pizza.prezzo < 7)
  let lista = ""
  listaPizzeEconomiche.forEach((pizza) => {
    lista += `<li>${pizza.nome} <span class="prezzo">${pizza.prezzo.toFixed(2)} €</span></li>`;
  })
  listaPizze.innerHTML = lista;

}
const menuPizzeria = [
  { nome: 'Margherita', prezzo: 6 },
  { nome: 'Marinara', prezzo: 5 },
  { nome: 'Diavola', prezzo: 7.5 },
  { nome: 'Quattro formaggi', prezzo: 8.5 },
  { nome: 'Napoli', prezzo: 6.5 },
];

const listaPizze = document.getElementById("lista-pizze");
const pulsantePizzeEconomiche = document.getElementById("pulsante-economiche");
let lista = ""
menuPizzeria.forEach((pizza) => {
  lista += `<li>${pizza.nome} <span class="prezzo">${pizza.prezzo.toFixed(2)} €</span></li>`;
})
listaPizze.innerHTML = lista;
pulsantePizzeEconomiche.addEventListener("click", mostraPizzeEconomiche);

