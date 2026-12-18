const RegistroClinico = require("./dominio/RegistroClinico.js");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunacion anual",
    veterinario: "Dra. Rios",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gomez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Rios",
    costo: 150000
});

registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gomez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografia de pata",
    veterinario: "Dr. Gomez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunacion anual",
    veterinario: "Dra. Rios",
    costo: 85000
});

registro.registrarAtencion("Mila", {
    fecha: "18/02",
    motivo: "Esterilizacion",
    veterinario: "Dra. Rios",
    costo: 280000
});

registro.registrarAtencion("Mila", {
    fecha: "25/02",
    motivo: "Control posquirurgico",
    veterinario: "Dra. Rios",
    costo: 0
});

for (const mascota in registro.historiales) {
    const historial = registro.historiales[mascota];
    let total = 0;

    console.log("\nMascota:", mascota);

    historial.recorrer(atencion => {
        console.log(atencion);
        total += atencion.costo;
    });

    console.log("Numero de atenciones:", historial.obtenerTamanio());
    console.log("Costo total:", total);

    let ultimaVacunacion = historial.buscar(atencion =>
        atencion.motivo === "Vacunacion anual"
    );

historial.recorrer(atencion => {
    if (atencion.motivo === "Vacunacion anual") {
        ultimaVacunacion = atencion;
    }
});

if (ultimaVacunacion !== null) {
    console.log("Ultima vacunacion:", ultimaVacunacion.fecha);
} else {
    console.log("Ultima vacunacion: Sin registro");
}
}