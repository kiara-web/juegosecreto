let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
return;
}

function verificarIntento(){
  let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
  
  if (numeroDeUsuario === numeroSecreto) {
     asignarTextoElemento('p',`acertaste el número ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
     document.getElementById('reiniciar').removeAttribute('disabled');
      

} else {
  if (numeroDeUsuario > numeroSecreto) {
    asignarTextoElemento('p','el número secreto es menor');
} else {
    asignarTextoElemento('p','el número secreto es mayor');
}
intentos++;
limpiarCaja();
}
  return;
}

function limpiarCaja(){
  let valorCaja = document.querySelector('#valorUsuario');
  valorCaja.value = '';
}
function generarNumeroSecreto(){
  let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

  console.log(numeroGenerado);
  console.log(listaNumerosSorteados); 
  if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento('p','Ya se sortearon todos los números posibles');
  } else {
  //si el numero generado esta incluido en la lista
  if (listaNumerosSorteados.includes(numeroGenerado)) {
    return generarNumeroSecreto();
  } else {
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
  }
 }
}

function condicionesIniciales() {
  asignarTextoElemento('h1','Juego del número secreto');
  asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
  numeroSecreto = generarNumeroSecreto();
  intentos = 1;
}

function reiniciarJuego() {
  //limpiar caja
  limpiarCaja();
  //indicar mensje de intervalo de numero
  //generar el numero aleaorio 
  //inicializar el numero de intentos
  condicionesIniciales();
  //deshabilitar el boton
  document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();