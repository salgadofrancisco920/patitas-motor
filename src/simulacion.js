const Recepcion = require("./Recepcion.js");

const recepcion = new Recepcion();

const turnos = [
    { mascota: "Toby", llegada: 480, tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", llegada: 485, tipo: "General", motivo: "Revision de piel" },
    { mascota: "Luna", llegada: 490, tipo: "Urgencia", motivo: "Intoxicacion" },
    { mascota: "Simon", llegada: 500, tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", llegada: 505, tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", llegada: 520, tipo: "General", motivo: "Desparasitacion" },
    { mascota: "Rocky", llegada: 540, tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

let hora = 480;
let indice = 0;

let esperaUrgencias = 0;
let esperaGenerales = 0;
let cantidadUrgencias = 0;
let cantidadGenerales = 0;

function mostrarHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;

    return horas + ":" + String(resto).padStart(2, "0");
}

while (
    indice < turnos.length ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia()
) {
    while (indice < turnos.length && turnos[indice].llegada <= hora) {
        recepcion.registrarLlegada(turnos[indice]);
        indice++;
    }

    const turno = recepcion.llamarSiguiente();

    if (turno === null) {
        hora = turnos[indice].llegada;
        continue;
    }

    const espera = hora - turno.llegada;

    console.log("Mascota:", turno.mascota);
    console.log("Llegada:", mostrarHora(turno.llegada));
    console.log("Atencion:", mostrarHora(hora));
    console.log("Espera:", espera, "minutos");
    console.log("--------------------");

    if (turno.tipo === "Urgencia") {
        esperaUrgencias += espera;
        cantidadUrgencias++;
    } else {
        esperaGenerales += espera;
        cantidadGenerales++;
    }

    hora += 20;
}

console.log("Promedio urgencias:",
    (esperaUrgencias / cantidadUrgencias).toFixed(2));

console.log("Promedio generales:",
    (esperaGenerales / cantidadGenerales).toFixed(2));