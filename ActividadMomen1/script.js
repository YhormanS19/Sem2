const SALARIO_BASE = 1500000;

// Se utiliza una función flecha para validar si un valor es un número válido.
const esNumeroValido = (valor) => {
  return !isNaN(valor) && typeof valor === 'number' && valor !== null;
};

// Función declarativa para obtener una entrada numérica válida del usuario.
function obtenerEntradaValida(mensaje) {
  let valor;
  do {
    const entrada = prompt(mensaje);
    valor = parseFloat(entrada);
    if (!esNumeroValido(valor) || valor <= 0) {
      alert("Por favor, ingrese un valor numérico positivo válido.");
    }
  } while (!esNumeroValido(valor) || valor <= 0);
  return valor;
}

// Función declarativa para calcular el total vendido.
function calcularTotalVendido(ventas) {
  let total = 0;
  for (const valorVenta of ventas) {
    total += valorVenta;
  }
  return total;
}

// Función de expresión para calcular la comisión.
const calcularComision = function(totalVendido) {
  let comision;
    if (totalVendido < 1000000) {
    comision = totalVendido * 0.02;
  } else if (totalVendido >= 1000000 && totalVendido <= 5000000) {
    comision = totalVendido * 0.05;
  } else {
    comision = totalVendido * 0.08;
  }
  return comision;
};

// Función flecha para calcular el salario total.
const calcularSalarioTotal = (comision) => SALARIO_BASE + comision;

function imprimirColilla(nombre, documento, totalVendido, comision, salarioTotal) {
  console.log("\n--- Colilla de pago del vendedor ---");
  console.log("-------------------------------------");
  console.log(`Nombre: ${nombre}`);
  console.log(`Documento: ${documento}`);
  console.log(`Total vendido: $${totalVendido.toLocaleString()}`);
  console.log(`Comisión: $${comision.toLocaleString()}`);
  console.log(`Salario base: $${SALARIO_BASE.toLocaleString()}`);
  console.log(`Salario total a recibir: $${salarioTotal.toLocaleString()}`);
  console.log("-------------------------------------");
}

// Variables para el seguimiento del mejor vendedor.
let vendedorMasVentas = {
  nombre: "",
  totalVendido: 0
};

// El programa se ejecuta en un ciclo para procesar la información de varios vendedores.
const NUM_VENDEDORES = 3;

for (let i = 0; i < NUM_VENDEDORES; i++) {

  const nombre = prompt(`Ingrese el nombre del vendedor #${i + 1}:`);
  const documento = prompt(`Ingrese el documento de identidad de ${nombre}:`);
  const numVentas = parseInt(prompt(`Ingrese el número de ventas de ${nombre}:`));
  
  const ventas = [];
  for (let j = 0; j < numVentas; j++) {
    const valorVenta = obtenerEntradaValida(`Ingrese el valor de la venta #${j + 1} de ${nombre}:`);
    ventas.push(valorVenta);
  }

  // Cálculos de las funciones.
  const totalVendido = calcularTotalVendido(ventas);
  const comision = calcularComision(totalVendido);
  const salarioTotal = calcularSalarioTotal(comision);

  // Impresión de la colilla.
  imprimirColilla(nombre, documento, totalVendido, comision, salarioTotal);

  if (totalVendido > vendedorMasVentas.totalVendido) {
    vendedorMasVentas.nombre = nombre;
    vendedorMasVentas.totalVendido = totalVendido;
  }
}

// Impresión final del vendedor con mayores ventas.
console.log("\n///////////////////////////////////////");
console.log(`El vendedor del mes es ${vendedorMasVentas.nombre} con un total de $${vendedorMasVentas.totalVendido.toLocaleString()} en ventas.`);
console.log("///////////////////////////////////////");