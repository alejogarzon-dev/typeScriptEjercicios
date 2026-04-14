import readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const prompt = (question: string): Promise<string> =>
  new Promise((resolve) => rl.question(question, resolve));

type Producto = {
  nombre: string;
  precio: number;
};

let carrito: Producto[] = [];
let opcion = 0;

async function main() {

  while (opcion !== 5) {
  const entrada = (await prompt(
    "\nTienda Alejandro\n" +
      "1. Agregar producto\n" +
      "2. Eliminar producto\n" +
      "3. Ver carrito\n" +
      "4. Total a pagar\n" +
      "5. Salir\n" +
      "Seleccione una opción: "
  ))?.trim() ?? "";

  opcion = Number(entrada);

  if (Number.isNaN(opcion) || opcion < 1 || opcion > 5) {
    console.log("Opción inválida");
    continue;
  }

  if (opcion === 1) {
    const nombre = (await prompt("Nombre del producto: "))?.trim() ?? "";
    const precioTexto = (await prompt("Precio del producto: "))?.trim() ?? "";
    const precio = Number(precioTexto);

    if (!nombre) {
      console.log("El nombre del producto no puede estar vacío.");
      continue;
    }

    if (Number.isNaN(precio) || precio < 0) {
      console.log("Precio inválido. Ingrese un número válido mayor o igual a 0.");
      continue;
    }

    carrito.push({ nombre, precio });
    console.log("Producto agregado al carrito");
  } else if (opcion === 2) {
    const eliminar = (await prompt("Nombre del producto a eliminar: "))?.trim() ?? "";

    if (!eliminar) {
      console.log("Debe ingresar un nombre de producto válido.");
      continue;
    }

    const nuevoCarrito = carrito.filter(
      (p) => p.nombre.toLowerCase() !== eliminar.toLowerCase()
    );

    if (nuevoCarrito.length === carrito.length) {
      console.log("Producto no encontrado");
    } else {
      carrito = nuevoCarrito;
      console.log("Producto eliminado");
    }
  } else if (opcion === 3) {
    if (carrito.length === 0) {
      console.log("El carrito está vacío");
    } else {
      console.log("\nProductos en el carrito:");
      carrito.forEach((producto, index) => {
        console.log(`${index + 1}. ${producto.nombre} - $${producto.precio}`);
      });
    }
  } else if (opcion === 4) {
    const total = carrito.reduce((acum, p) => acum + p.precio, 0);
    console.log("Total a pagar: $" + total);
  }

  }

  console.log("Gracias por usar la tienda Alejandro");

  rl.close();
}

main();
