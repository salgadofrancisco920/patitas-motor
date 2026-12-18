const Nodo = require('../src/estructuras/Nodo.js');

const atencion = new Nodo({
    fecha:"02/02",
    motivo:"Vacunacion",
    veterinario:"Dra.Rios",
    costo:"85.000"
});

const atencion1 = new Nodo({
    fecha:"15/03",
    motivo:"Control de peso",
    veterinario:"Dr.Gomez",
    costo:"40.000"
});

const atencion2 = new Nodo({
    fecha:"20/05",
    motivo:"Limpieza dental",
    veterinario:"Dra.Rios",
    costo:"150.000"
});

atencion.siguiente = atencion1;
atencion1.siguiente = atencion2;
atencion2.siguiente = null;

const cabeza = atencion;
let actual = cabeza;

while (actual !== null) {
    console.log("Nodo:", actual.dato);
    actual = actual.siguiente;
}

let acomulador = 0;
actual = cabeza;

while (actual !== null) {
    acomulador += parseInt(actual.dato.costo.replace(/\./g, ''));
    actual = actual.siguiente;
}

console.log("Costo total:", acomulador);