const cartas = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"];

function sacarCarta() {
  let indice = Math.floor(Math.random() * cartas.length);
  return cartas[indice];
}

function valorCarta(carta) {
  if (carta === "J" || carta === "Q" || carta === "K") {
    return 10;
  } else if (carta === "A") {
    return 11;
  } else {
    return carta;
  }
}

let puntajeJugador = 0;
let puntajeMaquina = 0;

let cartaJugador1 = sacarCarta();
let cartaJugador2 = sacarCarta();

puntajeJugador =
  valorCarta(cartaJugador1) + valorCarta(cartaJugador2);

console.log("Cartas del jugador:", cartaJugador1, cartaJugador2);
console.log("Puntaje del jugador:", puntajeJugador);

let cartaMaquina1 = sacarCarta();
let cartaMaquina2 = sacarCarta();

puntajeMaquina =
  valorCarta(cartaMaquina1) + valorCarta(cartaMaquina2);

console.log("Cartas de la máquina:", cartaMaquina1, cartaMaquina2);
console.log("Puntaje de la máquina:", puntajeMaquina);

if (puntajeJugador > 21 && puntajeMaquina > 21) {
  console.log("Ambos se pasaron. Nadie gana.");
} else if (puntajeJugador > 21) {
  console.log("El jugador se pasó. Gana la máquina.");
} else if (puntajeMaquina > 21) {
  console.log("La máquina se pasó. Gana el jugador.");
} else if (puntajeJugador > puntajeMaquina) {
  console.log("Gana el jugador.");
} else if (puntajeMaquina > puntajeJugador) {
  console.log("Gana la máquina.");
} else {
  console.log("Empate.");
}