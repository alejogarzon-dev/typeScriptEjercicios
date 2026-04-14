import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const prompt = (question: string): Promise<string> =>
  new Promise((resolve) => rl.question(question, resolve));

type Habitacion = {
  numero: number;
  precio: number;
  disponible: boolean;
};

let habitaciones: Habitacion[] = [
  { numero: 101, precio: 100, disponible: true },
  { numero: 102, precio: 120, disponible: true },
  { numero: 103, precio: 90, disponible: false },
  { numero: 104, precio: 150, disponible: true }
];

let opcion: number = 0;

async function main() {

  while (opcion != 4) {

  opcion = Number(await prompt("Hotel Alejandro\n1 Ver habitaciones\n2 Reservar\n3 Total dinero hotel\n4 Salir"));

  if (opcion == 1) {

    let disponibles = habitaciones.filter(h => h.disponible == true);
    let lista = disponibles.map(h => "Habitacion " + h.numero + " $" + h.precio);

    console.log(lista);

  }

  else if (opcion == 2) {

    let numero: number = Number(await prompt("Numero de habitacion"));

    for (const habitacion of habitaciones) {

      if (habitacion.numero == numero && habitacion.disponible) {

        habitacion.disponible = false;
        console.log("Reserva hecha para Alejandro");

      }

    }

  }

  else if (opcion == 3) {

    let total = habitaciones.reduce((acum, h) => acum + h.precio, 0);
    console.log("Valor total del hotel: " + total);

  }

  }

  rl.close();
}

main();
