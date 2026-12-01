// Bonus 2 · Mostra la password
// La consegna è nel README, alla voce "Bonus 2 · Mostra la password".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
function mostraPassword(){
  if(pulsanteMostra.innerText==="Mostra"){
    pulsanteMostra.innerText = "Nascondi";
    campoPassword.type = "text";
  }else{
    pulsanteMostra.innerText = "Mostra";
    campoPassword.type = "password";
  }
}

const campoPassword = document.getElementById("campo-password");
const pulsanteMostra = document.getElementById("pulsante-mostra");
pulsanteMostra.addEventListener("click", mostraPassword);
