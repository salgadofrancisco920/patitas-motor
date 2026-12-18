const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

const lista = new ListaEnlazada();

function verificar(lista) {
    console.log("Cabeza:", lista.cabeza?.dato);
    console.log("Cola:", lista.cola?.dato);
    console.log("Tamaño:", lista.obtenerTamanio());
}

console.log("Caso 1:", lista.estaVacia());
verificar(lista);

lista.agregarAlFinal("A");
console.log("Caso 2:", lista.aArreglo());
verificar(lista);

lista.agregarAlFinal("B");
console.log("Caso 3:", lista.aArreglo());
verificar(lista);

lista.agregarAlInicio("C");
console.log("Caso 4:", lista.aArreglo());
verificar(lista);

const lista2 = new ListaEnlazada();
lista2.agregarAlInicio("A");
console.log("Caso 5:", lista2.aArreglo());
verificar(lista2);

lista2.agregarAlInicio("B");
console.log("Caso 6:", lista2.aArreglo());
verificar(lista2);

console.log("Cabeza:", lista.cabeza.dato);
console.log("Cola:", lista.cola.dato);
console.log("Tamaño:", lista.obtenerTamanio());
