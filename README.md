# Patitas Motor

## Descripción

Motor de gestión de historiales clínicos y recepción para la veterinaria Patitas, desarrollado en JavaScript utilizando estructuras de datos.

## Versión actual

v0.2 - Recepción completa.

## Funcionalidades

- Creación y conexión de nodos.
- Gestión de listas enlazadas.
- Búsqueda, inserción y eliminación de atenciones.
- Registro de historiales clínicos por mascota.
- Reportes de atenciones, costos y vacunaciones.
- Gestión de turnos mediante colas FIFO.
- Prioridad de atención para urgencias.
- Cálculo de tiempos de espera.
- Sistema de deshacer y rehacer mediante pilas LIFO.
- Simulación de la recepción veterinaria.
- Validación de colas vacías.

## Tecnologías

- JavaScript
- Node.js
- Git y GitHub

## Estructuras de datos

| Estructura | Uso |
|---|---|
| Nodo | Almacenar datos y referencias. |
| Lista enlazada | Gestionar historiales clínicos. |
| Cola | Organizar los turnos de atención. |
| Pila | Deshacer y rehacer acciones. |

## Ejecución del proyecto

Reporte de historiales clínicos:

`node src/reporte.js`

Simulación completa de la recepción:

`node src/simulacion.js`

## Ejecución de pruebas

- `node pruebas/nodos.js`
- `node pruebas/lista.js`
- `node pruebas/correcciones.js`
- `node pruebas/cola.js`
- `node pruebas/editor.js`

## Documentación

El archivo bitacora.md contiene los diagramas, casos de prueba, mediciones de rendimiento, simulaciones manuales y análisis de complejidad de cada minireto.

## Versiones

- v0.1: Historiales clínicos completos.
- v0.2: Recepción completa con colas, prioridades y sistema de deshacer y rehacer.