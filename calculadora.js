// calculadora.js

// Funciones básicas de la calculadora
function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Error: no se puede dividir entre 0";
  }
  return a / b;
}

// Exportar las funciones (para usarlas desde otros archivos o tests)
module.exports = { sumar, restar, multiplicar, dividir };

// Si se ejecuta directamente con Node:
if (require.main === module) {
  console.log("Calculadora básica en JavaScript:");
  console.log("5 + 3 =", sumar(5, 3));
  console.log("10 - 4 =", restar(10, 4));
  console.log("6 × 7 =", multiplicar(6, 7));
  console.log("20 ÷ 4 =", dividir(20, 4));
}
