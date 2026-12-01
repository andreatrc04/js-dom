// Bonus 1 · I caratteri rimanenti
// La consegna è nel README, alla voce "Bonus 1 · I caratteri rimanenti".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
function contaCaratteri(){
    const caratteriDigitati = campoCommento.value;
    const totaleCaratteriDigitati = caratteriDigitati.length;
    caratteriRimasti = massimoCaratteri - totaleCaratteriDigitati;
    if(caratteriRimasti>=0){
        caratteriRimanenti.classList.remove("esaurito");
        caratteriRimanenti.innerText = caratteriRimasti;
    }else{
        caratteriRimanenti.classList.add("esaurito");
        caratteriRimanenti.innerText = caratteriRimasti;
    }
}
const massimoCaratteri = 140;
let caratteriRimasti = 140; 
const caratteriRimanenti = document.getElementById("caratteri-rimanenti");
const campoCommento = document.getElementById("campo-commento");

campoCommento.addEventListener("input", contaCaratteri);