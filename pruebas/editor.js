const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const Editor = require("../src/dominio/Editor.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);

function mostrar(paso) {
    console.log("\nPaso:", paso);
    console.log("Historial:", registro.historiales.Lola.aArreglo());
    console.log("Deshacer:", editor.pilaDeshacer.datos);
    console.log("Rehacer:", editor.pilaRehacer.datos);
}

editor.agregar("Lola", "A");
mostrar(1);

editor.agregar("Lola", "B");
mostrar(2);

editor.eliminar("Lola", dato => dato === "A");
mostrar(3);

editor.deshacer();
mostrar(4);

editor.deshacer();
mostrar(5);

editor.rehacer();
mostrar(6);

editor.agregar("Lola", "C");
mostrar(7);

editor.rehacer();
mostrar(8);

const editorVacio = new Editor(registro);

console.log("Deshacer vacio:", editorVacio.deshacer());
console.log("Rehacer vacio:", editorVacio.rehacer());