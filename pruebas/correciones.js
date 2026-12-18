const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

const lista = new ListaEnlazada();

function verificar() {
    console.log("Lista:", lista.aArreglo());
    console.log("Cabeza:", lista.cabeza?.dato);
    console.log("Cola:", lista.cola?.dato);
    console.log("Tamaño:", lista.obtenerTamanio());
}

// Caso 1: eliminar en una lista vacia
console.log("Caso 1:", lista.eliminar(dato => dato === "A"));
verificar();

// Caso 2: eliminar el unico nodo
lista.agregarAlFinal("A");
console.log("Caso 2:", lista.eliminar(dato => dato === "A"));
verificar();

// Caso 3: eliminar la cabeza
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");
console.log("Caso 3:", lista.eliminar(dato => dato === "A"));
verificar();

// Caso 4: eliminar la cola
console.log("Caso 4:", lista.eliminar(dato => dato === "C"));
verificar();

// Caso 5: eliminar un dato inexistente
console.log("Caso 5:", lista.eliminar(dato => dato === "Z"));
verificar();

// Caso 6: insertar despues de la cola
console.log("Caso 6:", lista.insertarDespues(dato => dato === "B", "D"));
verificar();

console.log("Siguiente de la cola:", lista.cola.siguiente);

// Pruebas de busqueda
console.log("Buscar D:", lista.buscar(dato => dato === "D"));
console.log("Buscar Z:", lista.buscar(dato => dato === "Z"));