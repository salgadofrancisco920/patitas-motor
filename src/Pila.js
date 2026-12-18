class Pila {
    constructor() {
        this.datos = [];
    }

    apilar(dato) {
        this.datos.push(dato);
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        return this.datos.pop();
    }

    verTope() {
        if (this.estaVacia()) {
            return null;
        }

        return this.datos[this.datos.length - 1];
    }

    estaVacia() {
        return this.datos.length === 0;
    }

    tamanio() {
        return this.datos.length;
    }
}

module.exports = Pila;