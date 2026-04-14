import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const prompt = (question: string): Promise<string> =>
  new Promise((resolve) => rl.question(question, resolve));

type Cuenta = {
  nombre: string;
  saldo: number;
};

let cuentas: [Cuenta, Cuenta] = [
  { nombre: "Alejandro", saldo: 5000 },
  { nombre: "Banco", saldo: 8000 }
];

let opcion: number = 0;

async function main() {

  while (opcion != 5) {

  opcion = Number(await prompt("Cajero Banco Alejandro\n1 Retirar\n2 Consignar\n3 Consultar\n4 Transferir\n5 Salir"));

  if (opcion == 1) {

    let dinero: number = Number(await prompt("Cuanto retirar"));

    if (cuentas[0].saldo >= dinero) {
      cuentas[0].saldo -= dinero;
      console.log("Retiro exitoso");
    } else {
      console.log("Saldo insuficiente");
    }

  }

  else if (opcion == 2) {

    let dinero: number = Number(await prompt("Cuanto consignar"));
    cuentas[0].saldo += dinero;

  }

  else if (opcion == 3) {

    console.log("Saldo: " + cuentas[0].saldo);

  }

  else if (opcion == 4) {

    let dinero: number = Number(await prompt("Valor a transferir"));

    if (cuentas[0].saldo >= dinero) {
      cuentas[0].saldo -= dinero;
      cuentas[1].saldo += dinero;
      console.log("Transferencia realizada");
    }

  }

  }

  rl.close();
}

main();
