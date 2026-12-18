const Nodo = require("../src/estructuras/Nodo.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const Cola = require("../src/estructuras/Cola.js");
const Pila = require("../src/estructuras/Pila.js");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const Recepcion = require("../src/dominio/Recepcion.js");
const Editor = require("../src/dominio/Editor.js");

const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo.js");

let correctas = 0;
let fallidas = 0;

function verificar(nombre, condicion) {
    if (condicion) {
        console.log("OK - " + nombre);
        correctas++;
    } else {
        console.log("FALLA - " + nombre);
        fallidas++;
    }
}

console.log("\n--- NODO ---");

const nodo = new Nodo("Lola");
const otroNodo = new Nodo("Toby");

verificar("Nodo sin siguiente", nodo.siguiente === null);

nodo.siguiente = otroNodo;

verificar("Enlace entre nodos", nodo.siguiente === otroNodo);
verificar("Dato del nodo", nodo.dato === "Lola");

console.log("\n--- LISTA ENLAZADA ---");

const lista = new ListaEnlazada();

verificar("Lista vacia", lista.obtenerTamanio() === 0);

lista.agregarAlInicio("Lola");
lista.agregarAlInicio("Toby");

verificar("Tamanio de la lista", lista.obtenerTamanio() === 2);

verificar("Buscar existente",
    lista.buscar(dato => dato === "Lola") === "Lola");

verificar("Buscar inexistente",
    lista.buscar(dato => dato === "Max") === null);

verificar("Tamanio recursivo",
    lista.tamanioRecursivo() === lista.obtenerTamanio());

    console.log("\n--- COLA ---");

const cola = new Cola();

verificar("Cola vacia", cola.estaVacia());
verificar("Desencolar vacia", cola.desencolar() === null);

cola.encolar("Lola");
cola.encolar("Toby");

verificar("Tamanio de cola", cola.obtenerTamanio() === 2);
verificar("Frente de cola", cola.verFrente() === "Lola");
verificar("Orden FIFO", cola.desencolar() === "Lola");
verificar("Segundo en salir", cola.desencolar() === "Toby");
verificar("Cola nuevamente vacia", cola.estaVacia());

console.log("\n--- PILA ---");

const pila = new Pila();

verificar("Pila vacia", pila.estaVacia());
verificar("Desapilar vacia", pila.desapilar() === null);

pila.apilar("Lola");
pila.apilar("Toby");

verificar("Tamanio de pila", pila.tamanio() === 2);
verificar("Tope de pila", pila.verTope() === "Toby");
verificar("Orden LIFO", pila.desapilar() === "Toby");
verificar("Segundo en salir", pila.desapilar() === "Lola");
verificar("Pila nuevamente vacia", pila.estaVacia());

console.log("\n--- CATALOGO ---");

verificar("Total de servicios", contarServicios(catalogo) === 10);

verificar("Profundidad del catalogo", profundidad(catalogo) === 4);

verificar("Servicio existente",
    buscarServicio(catalogo, "Gata").precio === 280000);

verificar("Servicio inexistente",
    buscarServicio(catalogo, "Max") === null);

verificar("Ruta correcta",
    rutaDeServicio(catalogo, "Gata").join(" > ") ===
    "Patitas > Cirugías > Esterilización > Gata");

verificar("Ruta inexistente",
    rutaDeServicio(catalogo, "Max") === null);

verificar("Precio paquete",
    precioPaquete(catalogo.subcategorias[1]) === 702000);

verificar("Servicios en rango",
    serviciosEnRango(catalogo, 80000, 150000).length === 6);

verificar("Rango sin resultados",
    serviciosEnRango(catalogo, 1, 100).length === 0);
console.log("\n--- REGISTRO CLINICO ---");

const registro = new RegistroClinico();

verificar("Registro vacio",
    Object.keys(registro.historiales).length === 0);

registro.registrarAtencion("Lola", {
    motivo: "Consulta",
    costo: 60000
});

verificar("Atencion registrada",
    registro.historiales["Lola"].obtenerTamanio() === 1);
console.log("\n--- RECEPCION ---");

const recepcion = new Recepcion();

verificar("Recepcion vacia",
    recepcion.llamarSiguiente() === null);

recepcion.registrarLlegada({
    mascota: "Lola",
    tipo: "General"
});

recepcion.registrarLlegada({
    mascota: "Toby",
    tipo: "Urgencia"
});

verificar("Prioridad de urgencias",
    recepcion.llamarSiguiente().mascota === "Toby");

verificar("Atencion general",
    recepcion.llamarSiguiente().mascota === "Lola");
    
    console.log("\n--- EDITOR ---");

const editor = new Editor(registro);

verificar("Deshacer sin acciones",
    editor.deshacer() === null);

verificar("Rehacer sin acciones",
    editor.rehacer() === null);

editor.agregar("Lola", {
    motivo: "Vacuna",
    costo: 45000
});

verificar("Agregar atencion",
    registro.historiales["Lola"].obtenerTamanio() === 2);

editor.deshacer();

verificar("Deshacer atencion",
    registro.historiales["Lola"].obtenerTamanio() === 1);

editor.rehacer();

verificar("Rehacer atencion",
    registro.historiales["Lola"].obtenerTamanio() === 2);

    console.log("\n===== RESULTADOS FINALES =====");

console.log("Total de pruebas:", correctas + fallidas);
console.log("Correctas:", correctas);
console.log("Fallidas:", fallidas);

if (fallidas === 0) {
    console.log("Todas las pruebas fueron exitosas");
} else {
    process.exitCode = 1;
}