# Bitácora — Patitas Motor

## Minireto 1 — El repositorio y el nodo

### Diagrama de nodos

Cabeza → [Vacunación | $85.000] → [Control de peso | $40.000] → [Limpieza dental | $150.000] → null

### Costo total de las atenciones

El costo total de las tres atenciones es de $275.000.

### ¿Qué sucede al perder un enlace?

Al asignar `null` a la propiedad `siguiente` del primer nodo, se pierde la conexión con los demás nodos. Al recorrer la lista, solamente se imprime la primera atención y se toma su costo para realizar la sumatoria.

### Aprendizaje

Comprendí cómo se conectan los nodos y la importancia de mantener sus enlaces para recorrer correctamente una lista.

---

## Minireto 2 — Lista enlazada

### Diagramas de inserción

**Lista vacía:**

Cabeza → null

Cola → null

**Inserción del primer nodo:**

Cabeza → [A] ← Cola

**Inserción al final:**

Cabeza → [A] → [B] ← Cola

**Inserción al inicio:**

Cabeza → [C] → [A] → [B] ← Cola

### Casos de prueba

| Caso | Lista esperada | Cabeza | Cola | Tamaño |
|---|---|---|---|---|
| 1 | Vacía | null | null | 0 |
| 2 | A | A | A | 1 |
| 3 | A, B | A | B | 2 |
| 4 | C, A, B | C | B | 3 |
| 5 | A | A | A | 1 |
| 6 | B, A | B | A | 2 |

**Resultado:** Los seis casos de prueba fueron ejecutados correctamente. Se verificó el contenido de la lista, la cabeza, la cola y el tamaño después de cada inserción.

### Complejidad de los métodos

| Método | Tiempo | Justificación |
|---|---|---|
| agregarAlFinal | O(1) | Accede directamente a la cola. |
| agregarAlInicio | O(1) | Accede directamente a la cabeza. |
| recorrer | O(n) | Recorre todos los nodos. |
| aArreglo | O(n) | Recorre los nodos y guarda sus datos en un arreglo. |
| estaVacia | O(1) | Comprueba si la cabeza es null. |
| obtenerTamanio | O(1) | Devuelve el tamaño almacenado. |

### Aprendizaje

Comprendí que las inserciones al inicio y al final no necesitan recorrer toda la lista porque tenemos referencias directas a la cabeza y la cola. También aprendí a actualizar el tamaño de la lista después de cada inserción.

---

## Minireto 3 — Corregir el historial sin romper la cadena

### Diagramas de eliminación

**Eliminar la cabeza:**

Antes: Cabeza → [A] → [B] → [C] ← Cola

Después: Cabeza → [B] → [C] ← Cola

**Eliminar un nodo intermedio:**

Antes: Cabeza → [A] → [B] → [C] ← Cola

Después: Cabeza → [A] → [C] ← Cola

**Eliminar la cola:**

Antes: Cabeza → [A] → [B] → [C] ← Cola

Después: Cabeza → [A] → [B] ← Cola

### Casos de prueba

| Caso | Operación | Lista resultante | Tamaño | Resultado |
|---|---|---|---|---|
| 1 | Eliminar en lista vacía | Vacía | 0 | Correcto |
| 2 | Eliminar el único nodo | Vacía | 0 | Correcto |
| 3 | Eliminar la cabeza | B, C | 2 | Correcto |
| 4 | Eliminar la cola | B | 1 | Correcto |
| 5 | Eliminar un dato inexistente | B | 1 | Correcto |
| 6 | Insertar después de la cola | B, D | 2 | Correcto |

Se verificaron correctamente los seis casos, las referencias de cabeza y cola, el tamaño y las pruebas de búsqueda.

### Complejidad de los métodos

| Método | Tiempo | Espacio auxiliar | Justificación |
|---|---|---|---|
| buscar | O(n) | O(1) | Puede recorrer toda la lista para encontrar un dato. |
| insertarDespues | O(n) | O(1) | Primero busca el nodo y después modifica los enlaces. |
| eliminar | O(n) | O(1) | Recorre la lista utilizando el nodo actual y el anterior. |

### ¿Por qué eliminar la cola requiere recorrer la lista?

Porque una lista simplemente enlazada no tiene referencias hacia atrás. Es necesario encontrar el nodo anterior a la cola para actualizar su enlace y convertirlo en la nueva cola.

### Aprendizaje

Comprendí cómo buscar, insertar y eliminar nodos sin perder las conexiones de la lista y cómo manejar los casos borde.

---

## Minireto 4 — Patitas v0.1: historiales completos

### Registro clínico

Se implementó la clase RegistroClinico utilizando un objeto para almacenar una lista enlazada por cada mascota.

### Resultados del reporte

| Mascota | Atenciones | Costo total | Última vacunación esperada |
|---|---|---|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mila | 2 | $280.000 | Sin registro |

### Comparación entre lista enlazada y arreglo

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera atención | O(1) | O(n) |

### Justificación

La lista enlazada permite agregar atenciones al inicio y al final sin desplazar los demás elementos. Por otro lado, un arreglo permite acceder directamente a una posición mediante su índice.

### Aprendizaje

Comprendí cómo utilizar varias listas enlazadas dentro de un registro clínico y generar reportes con la información de cada mascota.

---

## Minireto 5 — La sala de espera: una cola de turnos

### Diagrama de la cola

**Después de encolar a Lola, Toby y Mila:**

Frente → [Lola] → [Toby] → [Mila] ← Final

**Después de desencolar una vez:**

Frente → [Toby] → [Mila] ← Final

Lola sale primero porque fue la primera en llegar. Esto corresponde al principio FIFO.

### Resultados de las pruebas

- Se registraron cinco turnos correctamente.
- El primer turno fue Lola.
- El orden de atención fue Lola, Toby, Mila, Max y Luna.
- Al desencolar una cola vacía se obtuvo null.
- Las referencias frente y final quedaron en null.
- El tamaño final fue 0.

### Comparación de rendimiento

Se realizó una prueba encolando y desencolando 100.000 turnos con ambas estructuras.

| Estructura | Cantidad de turnos | Tiempo medido |
|---|---:|---:|
| Cola enlazada | 100.000 | 13.393 ms |
| Arreglo | 100.000 | 761.389 ms |

La cola enlazada fue aproximadamente 56,85 veces más rápida en esta prueba.

### Complejidad de las operaciones

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado |
| Desencolar | O(1) | O(n) |
| Consultar el frente | O(1) | O(1) |
| Comprobar si está vacía | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |

### Explicación

La cola enlazada es más eficiente al desencolar porque solamente cambia la referencia del frente. En cambio, el arreglo utiliza shift(), que puede desplazar los elementos restantes.

### Aprendizaje

Comprendí el principio FIFO y comprobé mediante una medición real la diferencia de rendimiento entre una cola enlazada y un arreglo.

---

## Minireto 6 — Urgencias primero

### Simulación manual

Cada atención dura 20 minutos. Las urgencias tienen prioridad sobre las consultas generales, respetando el orden de llegada dentro de cada cola.

| Mascota | Tipo | Llegada | Atención | Espera |
|---|---|---|---|---|
| Toby | General | 8:00 | 8:00 | 0 min |
| Luna | Urgencia | 8:10 | 8:20 | 10 min |
| Kira | Urgencia | 8:25 | 8:40 | 15 min |
| Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| Max | General | 8:05 | 9:20 | 75 min |
| Simón | General | 8:20 | 9:40 | 80 min |
| Nala | General | 8:40 | 10:00 | 80 min |

### Promedios esperados

- Urgencias: 8,33 minutos.
- Generales: 58,75 minutos.

### Resultados de la simulación

| Tipo de atención | Promedio manual | Promedio del programa |
|---|---|---|
| Urgencias | 8,33 min | 8,33 min |
| Generales | 58,75 min | 58,75 min |

Los promedios obtenidos mediante el programa coincidieron con el cálculo manual.

### Complejidad

| Método | Tiempo |
|---|---|
| registrarLlegada | O(1) |
| llamarSiguiente | O(1) |
| Simulación completa | O(n) |

### Aprendizaje

Comprendí cómo utilizar dos colas para gestionar diferentes prioridades, respetando el orden de llegada dentro de cada una y calculando los tiempos de espera.

---

## Minireto 7 — Deshacer y rehacer: la pila

### Implementación

Se implementó una pila utilizando un arreglo y el principio LIFO. Se utilizaron dos pilas para almacenar las acciones de deshacer y rehacer.

### Traza de las operaciones

| Paso | Operación | Historial | Deshacer | Rehacer |
|---|---|---|---|---|
| 1 | Agregar A | A | +A | Vacía |
| 2 | Agregar B | A, B | +A, +B | Vacía |
| 3 | Eliminar A | B | +A, +B, -A | Vacía |
| 4 | Deshacer | A, B | +A, +B | -A |
| 5 | Deshacer | A | +A | -A, +B |
| 6 | Rehacer | A, B | +A, +B | -A |
| 7 | Agregar C | A, B, C | +A, +B, +C | Vacía |
| 8 | Rehacer | A, B, C | +A, +B, +C | Vacía |

El símbolo + representa una inserción y el símbolo - representa una eliminación.

### Complejidad de la pila

| Método | Tiempo | Justificación |
|---|---|---|
| apilar | O(1) amortizado | Agrega al final del arreglo. |
| desapilar | O(1) | Retira el último elemento. |
| verTope | O(1) | Consulta el último elemento. |
| estaVacia | O(1) | Comprueba la longitud. |
| tamanio | O(1) | Devuelve la longitud del arreglo. |

### Resultados

Después de agregar C, la pila de rehacer quedó vacía. El último intento de rehacer no modificó el historial. Las operaciones de deshacer y rehacer sobre pilas vacías devolvieron null.

### Aprendizaje

Comprendí cómo utilizar dos pilas para revertir y recuperar acciones, manteniendo el orden de las atenciones del historial clínico.

---

## Minireto 8 — Patitas v0.2: la recepción completa

### Integración de estructuras

Se integraron las listas enlazadas, las colas y las pilas para gestionar la recepción y los historiales clínicos de las mascotas.

### Corrección de errores

Se simuló un error al registrar la atención de Luna en el historial de Toby. Se utilizó el método deshacer para retirar la atención equivocada y registrarla en el historial correcto.

### Tabla de estructuras de datos

| Estructura | Principio | Uso en Patitas | Complejidad |
|---|---|---|---|
| Lista enlazada | Secuencial | Historiales clínicos | Insertar al inicio y al final O(1), buscar y eliminar O(n) |
| Cola | FIFO | Turnos de atención | Encolar y desencolar O(1) |
| Pila | LIFO | Deshacer y rehacer acciones | Apilar O(1) amortizado y desapilar O(1) |

### Validación de seguridad

Se comprobó que al intentar llamar al siguiente turno con las colas vacías, el sistema muestra un mensaje indicando que no hay mascotas pendientes y termina sin errores.

### Resultados

- Los siete historiales clínicos contienen las atenciones correspondientes.
- Toby no contiene la atención equivocada de Luna.
- Luna tiene registrada su atención por intoxicación.
- La validación de la cola vacía funciona correctamente.

### Aprendizaje

Comprendí cómo integrar diferentes estructuras de datos dentro de un mismo sistema y cómo utilizarlas para resolver necesidades de un caso real.

## Día 3 - Minireto 9: El catálogo de servicios anidado

### Diseño previo de las funciones recursivas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | Categoría sin subcategorías | Contar los servicios de cada subcategoría | Sumar los servicios propios y los de las subcategorías |
| listarCatalogo | Categoría sin subcategorías | Recorrer cada subcategoría aumentando el nivel | Mostrar categorías y servicios con su respectiva sangría |
| profundidad | Categoría sin subcategorías, retorna 1 | Calcular la profundidad de cada subcategoría | Tomar la profundidad mayor y sumarle 1 |

### Traza de la pila de llamadas

contarServicios(Cirugías)
    Servicios propios: 0
    contarServicios(Esterilización)
        Servicios propios: 2
        Retorna 2
    contarServicios(Limpieza dental)
        Servicios propios: 1
        Retorna 1
    Retorna 0 + 2 + 1 = 3

### Resultados de las pruebas

| Prueba | Resultado esperado | Resultado obtenido |
|---|---|---|
| Cantidad original de servicios | 9 | 9 |
| Profundidad original | 3 | 3 |
| Servicios con Oftalmología | 10 | 10 |
| Nueva profundidad | 4 | 4 |

### Error encontrado y solución

Al agregar Oftalmología se presentó un TypeError.
Se corrigió la estructura de la categoría Especializada
y se ejecutó nuevamente el catálogo.

### Conclusión

Las funciones recursivas permiten recorrer el catálogo
sin importar su profundidad. Al agregar Oftalmología,
las tres funciones se adaptaron sin modificar su lógica.

## Día 3 - Minireto 10: Buscar en profundidad

### Funciones implementadas

- buscarServicio: búsqueda recursiva con retorno temprano.
- rutaDeServicio: construcción de rutas mediante arreglos.
- sumarPrecios: suma recursiva de precios.
- precioPaquete: aplicación del descuento una sola vez.
- serviciosEnRango: búsqueda de servicios por precio.

### Resultados de las pruebas

| Prueba | Resultado obtenido |
|---|---|
| Buscar Consulta general | Servicio encontrado |
| Buscar Consulta ocular | Servicio encontrado |
| Buscar Peluquería | null |
| Ruta de Gata | Patitas > Cirugías > Esterilización > Gata |
| Ruta de Peluquería | null |
| Paquete Cirugías | $702.000 |
| Paquete Consultas | $441.000 |
| Paquete Oftalmología | $90.000 |
| Rango original | 5 servicios |
| Rango con Oftalmología | 6 servicios |
| Búsqueda en categoría vacía | null |
| Ruta en categoría vacía | null |
| Paquete vacío | 0 |
| Rango sin coincidencias | [] |
| Retorno temprano | Correcto |

### Error del descuento repetido

El paquete de Cirugías contiene:

- Esterilización: $630.000.
- Limpieza dental: $150.000.
- Total: $780.000.

Cálculo incorrecto aplicando el descuento en cada llamada:

- Esterilización: 630000 * 0.90 = 567000.
- Limpieza dental: 150000 * 0.90 = 135000.
- Cirugías: (567000 + 135000) * 0.90 = 631800.

Cálculo correcto:

780000 * 0.90 = 702000.

La diferencia es de $70.200.

El error ocurre porque se aplica el descuento varias veces.
Para evitarlo, se separó la suma recursiva del descuento.

### Error encontrado durante el desarrollo

Se presentó un ReferenceError relacionado con la variable
categoria en sumarPrecios. Se revisó la declaración de
la función y se corrigió el error.

### Conclusión

La recursividad permite buscar servicios, construir rutas,
calcular paquetes y filtrar precios sin depender de una
profundidad fija.

## Día 3 - Minireto 11: El historial de forma recursiva

### Funciones implementadas

- tamanioRecursivo(): cuenta los nodos.
- costoTotalRecursivo(): suma los costos de las atenciones.
- buscarRecursivo(): busca una atención con retorno temprano.
- imprimirAlReves(): imprime el historial en orden inverso.

Todas las funciones utilizan como caso base un nodo null.

### Resultados de las pruebas

| Prueba | Lola | Toby | Mía |
|---|---|---|---|
| Tamaño igual | true | true | true |
| Costo igual | true | true | true |
| Búsqueda igual | true | true | true |
| Costo total | $105.000 | $410.000 | $170.000 |

### Impresión inversa

La función imprimirAlReves() realiza primero la llamada
recursiva y después imprime el dato del nodo.

La pila de llamadas conserva los nodos pendientes y
permite imprimirlos en orden inverso sin utilizar
arreglos ni pilas explícitas.

### Traza de la pila de llamadas

Para el historial de Lola, que contiene dos atenciones:

**Función tamanioRecursivo:**

```text
contar(Consulta)
    contar(Vacuna)
        contar(null) → 0
    retorna 1 + 0 = 1
retorna 1 + 1 = 2
```

**Función costoTotalRecursivo:**

```text
sumar(Consulta: 60000)
    sumar(Vacuna: 45000)
        sumar(null) → 0
    retorna 45000 + 0 = 45000
retorna 60000 + 45000 = 105000
```

**Función imprimirAlReves:**

```text
imprimir(Consulta)
    imprimir(Vacuna)
        imprimir(null) → termina
    imprime Vacuna
imprime Consulta
```

El caso base ocurre cuando el nodo es null.
Las llamadas pendientes se resuelven en orden inverso
a medida que se libera la pila de llamadas.

### Prueba con 100.000 nodos

- Tamaño obtenido mediante el contador: 100000.
- Resultado recursivo: RangeError: Maximum call stack size exceeded.

El error ocurre porque cada llamada recursiva ocupa
espacio en la pila de llamadas. Su memoria auxiliar
es O(n), por lo que puede superar el límite de la pila.

### Comparación de complejidad

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
|---|---|---|---|---|
| Obtener tamaño | O(1) | O(1) | O(n) | O(n) |
| Sumar costos | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) | O(n) | O(n) |

La impresión inversa iterativa de referencia utilizaría
una estructura auxiliar. No fue implementada.

### Decisiones finales

| Operación | Versión elegida | Justificación |
|---|---|---|
| Obtener tamaño | Contador original | Es más rápido y utiliza memoria constante |
| Sumar costos | Iterativa | Evita el desbordamiento de pila |
| Buscar | Iterativa | Utiliza menos memoria auxiliar |
| Imprimir al revés | Recursiva | Es sencilla y no requiere estructuras auxiliares explícitas |

La impresión recursiva se conserva para historiales
pequeños debido al límite de la pila de llamadas.

### Conclusión

La recursividad permite resolver operaciones sobre
listas enlazadas de forma sencilla, pero las versiones
iterativas son más seguras para grandes cantidades
de datos.

## Día 3 - Minireto 12: Patitas Motor v1.0

### Objetivo

Integrar todas las funcionalidades desarrolladas durante
los miniretos y organizar el proyecto para su entrega final.

### Actividades realizadas

- Organización de las carpetas estructuras y dominio.
- Actualización de las rutas de importación.
- Creación de demo.js con las cinco secciones requeridas.
- Integración de las pruebas generales en pruebas/todo.js.
- Verificación de la simulación y el reporte clínico.

### Errores encontrados y soluciones

| Error | Solución |
|---|---|
| MODULE_NOT_FOUND | Corrección de las rutas de importación |
| simularManana is not a function | Corrección de la declaración y exportación de la función |
| Duplicación de historiales | Uso de require.main === module |

### Resumen de los 12 miniretos

| Minireto | Desarrollo | Decisión técnica |
|---|---|---|
| 1 | Nodos | Almacenar datos y referencias |
| 2 | Historial clínico | Utilizar listas enlazadas |
| 3 | Corrección de historiales | Buscar, insertar y eliminar nodos |
| 4 | Patitas v0.1 | Organizar historiales por mascota |
| 5 | Sala de espera | Utilizar colas FIFO |
| 6 | Urgencias | Separar turnos mediante dos colas |
| 7 | Deshacer y rehacer | Utilizar pilas LIFO |
| 8 | Patitas v0.2 | Integrar recepción e historiales |
| 9 | Catálogo anidado | Utilizar recursividad |
| 10 | Rutas y paquetes | Aplicar búsqueda y suma recursiva |
| 11 | Historial recursivo | Comparar iteración y recursividad |
| 12 | Patitas v1.0 | Modularizar e integrar el proyecto |

### Verificaciones realizadas

| Verificación | Resultado |
|---|---|
| Importación de simularManana | Correcta |
| Ejecución de simulacion.js | Correcta |
| Ejecución de demo.js | Correcta |
| Ejecución de reporte.js | Correcta |
| Pruebas generales | 41 correctas y 0 fallidas |
| Pruebas individuales del editor | Correctas |
| Prueba con 100.000 nodos | RangeError controlado |
| Ejecución desde un clon limpio | Correcta |

### Reflexión final

Durante este proyecto aprendí a elegir diferentes
estructuras de datos dependiendo del problema que
necesitaba resolver.

Comprendí el funcionamiento de las listas enlazadas,
las colas, las pilas y la recursividad. También entendí
la importancia de analizar la complejidad de los
algoritmos y realizar pruebas antes de entregar
un proyecto.

### Conclusión

Patitas Motor v1.0 integra los conocimientos adquiridos
durante los 12 miniretos en un sistema de gestión
veterinaria modular.