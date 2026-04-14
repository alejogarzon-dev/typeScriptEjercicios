import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const prompt = (question: string): Promise<string> =>
  new Promise((resolve) => rl.question(question, resolve));

let turnos: number[] = [];

let numero: number = 1;

let opcion: number = 0;

async function main() {

  while (opcion != 3) {

  opcion = Number(await prompt("Digiturno Banco Alejandro\n1 Sacar turno\n2 Atender turno\n3 Salir"));

  if (opcion == 1) {

    turnos.push(numero);
    console.log("Turno: " + numero);
    numero++;

  }

  else if (opcion == 2) {

    let atendido: number | undefined = turnos.shift();

    if (atendido != undefined) {
      console.log("Atendiendo turno " + atendido);
    } else {
      console.log("No hay turnos");
    }

  }

  }

  rl.close();
}

main();
