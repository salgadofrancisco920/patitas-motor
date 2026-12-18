const Pila = require("../estructuras/Pila.js");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({
        tipo: "agregar",
        mascota: mascota,
        atencion: atencion
    });

    this.pilaRehacer = new Pila();
}

eliminar(mascota, condicion) {
    const historial = this.registro.historiales[mascota];

    if (!historial) {
        return null;
    }

    let anterior = null;
    let actual = historial.cabeza;

    while (actual !== null) {
        if (condicion(actual.dato)) {
            break;
        }

        anterior = actual;
        actual = actual.siguiente;
    }

    if (actual === null) {
        return null;
    }

    const atencion = historial.eliminar(dato => dato === actual.dato);

    this.pilaDeshacer.apilar({
        tipo: "eliminar",
        mascota: mascota,
        atencion: atencion,
        anterior: anterior === null ? null : anterior.dato
    });

    this.pilaRehacer = new Pila();

    return atencion;
}

deshacer() {
    const accion = this.pilaDeshacer.desapilar();

    if (accion === null) {
        return null;
    }

    const historial = this.registro.historiales[accion.mascota];

    if (accion.tipo === "agregar") {
        historial.eliminar(dato => dato === accion.atencion);
    } else {
        if (accion.anterior === null) {
            historial.agregarAlInicio(accion.atencion);
        } else {
            historial.insertarDespues(
                dato => dato === accion.anterior,
                accion.atencion
            );
        }
    }

    this.pilaRehacer.apilar(accion);

    return accion;
}

rehacer() {
    const accion = this.pilaRehacer.desapilar();

    if (accion === null) {
        return null;
    }

    const historial = this.registro.historiales[accion.mascota];

    if (accion.tipo === "agregar") {
        this.registro.registrarAtencion(
            accion.mascota,
            accion.atencion
        );
    } else {
        historial.eliminar(dato => dato === accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);

    return accion;
}
}

module.exports = Editor;