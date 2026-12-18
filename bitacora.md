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