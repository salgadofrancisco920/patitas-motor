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