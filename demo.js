const simularManana = require("./src/simulacion.js");

const {
    catalogo,
    listarCatalogo,
    contarServicios,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogo.js");

console.log("===== PATITAS MOTOR v1.0 =====");

console.log("\n1. CATALOGO DE SERVICIOS");

listarCatalogo(catalogo);

console.log("Total de servicios:", contarServicios(catalogo));

console.log("\n2. SIMULACION DE LA MAÑANA");

const { registro, editor } = simularManana();

console.log("\n3. DESHACER Y REHACER");

console.log("Deshacer:", editor.deshacer());

console.log("Rehacer:", editor.rehacer());

console.log("\n4. HISTORIALES FINALES");

for (const mascota in registro.historiales) {
    console.log("\nMascota:", mascota);

    registro.historiales[mascota].recorrer(atencion => {
        console.log(atencion);
    });
}

console.log("\n5. BUSQUEDA Y PRECIO DE PAQUETE");

console.log("Servicio:", buscarServicio(catalogo, "Gata"));

console.log("Ruta:", rutaDeServicio(catalogo, "Gata").join(" > "));

console.log("Paquete Cirugias: $" +
    precioPaquete(catalogo.subcategorias[1]));

console.log("\n===== FIN DE LA DEMOSTRACION =====");