import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const prompt = (question: string): Promise<string> =>
  new Promise((resolve) => rl.question(question, resolve));

type Boleta = {
  puesto: number;
  vendido: boolean;
};

let boletas: Boleta[] = [
  { puesto: 1, vendido: false },
  { puesto: 2, vendido: false },
  { puesto: 3, vendido: false },
  { puesto: 4, vendido: false }
];

let opcion: number = 0;

async function main() {

  while (opcion != 3) {

  opcion = Number(await prompt("Estadio Alejandro\n1 Ver disponibles\n2 Comprar\n3 Salir"));

  if (opcion == 1) {

    let libres = boletas.filter(b => b.vendido == false);
    console.log(libres);

  }

  else if (opcion == 2) {

    let puesto: number = Number(await prompt("Numero de puesto"));

    for (const boleta of boletas) {

      if (boleta.puesto == puesto && boleta.vendido == false) {

        boleta.vendido = true;
        console.log("Boleta comprada por Alejandro");

      }

    }

  }

  }

  rl.close();
}

main();
