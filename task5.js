
const prompt = require("prompt-sync")();

const cantidad = Number(prompt("Indica las líneas deseas generar: "));

for (let i = 1; i <= cantidad; i++) {
    let resultado = "";

    if (i % 3 === 0) {
        resultado += "Fizz";
    }

    if (i % 5 === 0) {
        resultado += "Buzz";
    }

    if (i % 7 === 0) {
        resultado += "Woof";
    }

    if (resultado !== "") {
        console.log(resultado);
    } else {
        console.log(i);
    }
}
