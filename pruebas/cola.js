const Cola = require("../src/estructuras/Cola.js");

const cola = new Cola();

cola.encolar({ mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Vacunacion" });
cola.encolar({ mascota: "Toby", tutor: "Luis", horaLlegada: "8:05", motivo: "Consulta" });
cola.encolar({ mascota: "Mila", tutor: "Maria", horaLlegada: "8:10", motivo: "Control" });
cola.encolar({ mascota: "Max", tutor: "Carlos", horaLlegada: "8:15", motivo: "Revision" });
cola.encolar({ mascota: "Luna", tutor: "Laura", horaLlegada: "8:20", motivo: "Consulta" });

console.log("Turnos pendientes:", cola.obtenerTamanio());
console.log("Primer turno:", cola.verFrente());

while (!cola.estaVacia()) {
    console.log("Atendiendo:", cola.desencolar().mascota);
}

console.log("Cola vacia:", cola.estaVacia());
console.log("Desencolar vacia:", cola.desencolar());
console.log("Frente:", cola.frente);
console.log("Final:", cola.final);
console.log("Tamaño:", cola.obtenerTamanio());

const colaPrueba = new Cola();

console.time("Cola enlazada");

for (let i = 0; i < 100000; i++) {
    colaPrueba.encolar(i);
}

while (!colaPrueba.estaVacia()) {
    colaPrueba.desencolar();
}

console.timeEnd("Cola enlazada");

const arreglo = [];

console.time("Arreglo");

for (let i = 0; i < 100000; i++) {
    arreglo.push(i);
}

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd("Arreglo");