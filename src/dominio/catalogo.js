const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftalmologia",
                            servicios: [
                                { nombre: "Consulta ocular", precio: 100000 }
                            ],
                            subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = "  ".repeat(nivel);

    console.log(sangria + categoria.nombre);

    for (const servicio of categoria.servicios) {
        console.log(sangria + "  - " + servicio.nombre + ": $" + servicio.precio);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let mayor = 0;

    for (const subcategoria of categoria.subcategorias) {
        const nivel = profundidad(subcategoria);

        if (nivel > mayor) {
            mayor = nivel;
        }
    }

    return mayor + 1;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}

function sumarPrecios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 0.90;
}

function serviciosEnRango(categoria, min, max) {
    let resultados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrados = serviciosEnRango(subcategoria, min, max);

        resultados = resultados.concat(encontrados);
    }

    return resultados;
}

if (require.main === module) {
console.log("Total de servicios:", contarServicios(catalogo));

listarCatalogo(catalogo);

console.log("Profundidad:", profundidad(catalogo));
console.log("\n--- MINIRETO 10 ---");

console.log(buscarServicio(catalogo, "Consulta general"));
console.log(buscarServicio(catalogo, "Consulta ocular"));
console.log(buscarServicio(catalogo, "Peluquería"));

console.log(rutaDeServicio(catalogo, "Consulta general"));
console.log(rutaDeServicio(catalogo, "Consulta ocular"));
console.log(rutaDeServicio(catalogo, "Gata"));
console.log(rutaDeServicio(catalogo, "Peluquería"));

console.log("Paquete Cirugías:", precioPaquete(catalogo.subcategorias[1]));

console.log("Servicios en rango:", serviciosEnRango(catalogo, 80000, 150000));

const categoriaVacia = {
    nombre: "Vacía",
    servicios: [],
    subcategorias: []
};

console.log(buscarServicio(categoriaVacia, "Gata"));
console.log(rutaDeServicio(categoriaVacia, "Gata"));
console.log(precioPaquete(categoriaVacia));
console.log(serviciosEnRango(categoriaVacia, 80000, 150000));

console.log(serviciosEnRango(catalogo, 1, 100));

console.log("Paquete Consultas:", precioPaquete(catalogo.subcategorias[0]));

console.log("Paquete Oftalmología:", precioPaquete(
    catalogo.subcategorias[0].subcategorias[0].subcategorias[0]
));

console.log("Cantidad en rango:", serviciosEnRango(catalogo, 80000, 150000).length);

const especializada = catalogo.subcategorias[0].subcategorias[0];

const oftalmologia = especializada.subcategorias.pop();

console.log("Rango original:", serviciosEnRango(catalogo, 80000, 150000).length);

especializada.subcategorias.push(oftalmologia);
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};