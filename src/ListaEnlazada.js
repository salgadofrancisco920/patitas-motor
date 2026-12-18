const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
}

agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
        this.cabeza = nuevo;
        this.cola = nuevo;
    } else {
        this.cola.siguiente = nuevo;
        this.cola = nuevo;
    }
    this.tamanio++;
}

agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
        this.cabeza = nuevo;
        this.cola = nuevo;
    } else {
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;
    }
    this.tamanio++;
}

recorrer(callback) {
    let actual = this.cabeza;
    let indice = 0;
    while (actual !== null) {
        callback(actual.dato, indice);
        actual = actual.siguiente;
        indice++;
    }
}

aArreglo() {
    const resultado = [];
    this.recorrer((data) => resultado.push(data));
    return resultado;
}

estaVacia() {
    return this.cabeza === null;
}

obtenerTamanio(){
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;