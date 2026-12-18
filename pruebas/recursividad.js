const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { motivo: "Consulta", costo: 60000 });
registro.registrarAtencion("Lola", { motivo: "Vacuna", costo: 45000 });

registro.registrarAtencion("Toby", { motivo: "Consulta", costo: 60000 });
registro.registrarAtencion("Toby", { motivo: "Cirugía", costo: 350000 });

registro.registrarAtencion("Mía", { motivo: "Consulta", costo: 60000 });
registro.registrarAtencion("Mía", { motivo: "Dermatología", costo: 110000 });

for (const mascota in registro.historiales) {
    const historial = registro.historiales[mascota];

    let costoIterativo = 0;

    historial.recorrer(atencion => {
        costoIterativo += atencion.costo;
    });

    console.log("\nMascota:", mascota);

    console.log("Tamaño igual:",
        historial.obtenerTamanio() === historial.tamanioRecursivo());

    console.log("Costo igual:",
        costoIterativo === historial.costoTotalRecursivo());

    console.log("Busqueda igual:",
        historial.buscar(a => a.motivo === "Consulta") ===
        historial.buscarRecursivo(a => a.motivo === "Consulta"));

    console.log("Costo total:", historial.costoTotalRecursivo());

    console.log("Historial al revés:");
    historial.imprimirAlReves();
}

console.log("\n--- PRUEBA DE 100000 NODOS ---");

const listaGrande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
    listaGrande.agregarAlInicio({
        motivo: "Consulta",
        costo: 60000
    });
}

console.log("Tamaño iterativo:", listaGrande.obtenerTamanio());

try {
    console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (error) {
    console.log(error.name + ": " + error.message);
}