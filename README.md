<div align="center">

# 🐾 PATITAS MOTOR

### Cada mascota, una historia que merece ser cuidada.

**Motor de gestión clínica y recepción veterinaria**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

![Version](https://img.shields.io/badge/Version-1.0-blue?style=flat-square)
![Miniretos](https://img.shields.io/badge/Miniretos-12%2F12-success?style=flat-square)
![Tests](https://img.shields.io/badge/Casos_de_prueba-41-orange?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencias-0-brightgreen?style=flat-square)

**12 miniretos · 3 días · 1 proyecto**

</div>

---

## 📑 Tabla de contenido

- [Descripción](#-descripción)
- [Objetivo](#-objetivo)
- [Funcionalidades](#-funcionalidades)
- [Tecnologías](#-tecnologías)
- [Estructuras de datos](#-estructuras-de-datos)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Instalación y ejecución](#-instalación-y-ejecución)
- [Complejidad algorítmica](#-complejidad-algorítmica)
- [Pruebas](#-pruebas)
- [Resultados](#-resultados)
- [Decisiones técnicas](#-decisiones-técnicas)
- [Limitaciones](#-limitaciones)
- [Bitácora de desarrollo](#-bitácora-de-desarrollo)
- [Historial de versiones](#-historial-de-versiones)
- [Desarrollador](#-desarrollador)

---

## 📖 Descripción

Patitas Motor es un proyecto académico desarrollado en JavaScript
que simula el funcionamiento interno de una clínica veterinaria
mediante estructuras de datos, algoritmos iterativos y funciones
recursivas.

El sistema permite gestionar historiales clínicos, organizar
turnos de atención, priorizar urgencias, corregir registros
y consultar un catálogo de servicios veterinarios.

El proyecto fue desarrollado progresivamente durante tres días,
distribuidos en 12 miniretos, aplicando los conocimientos
adquiridos durante el entrenamiento en RIWI.

---

## 🎯 Objetivo

Aplicar los conocimientos sobre estructuras de datos,
recursividad y complejidad algorítmica mediante el desarrollo
de un motor de gestión veterinaria.

### Objetivos específicos

- Comprender el funcionamiento de los nodos.
- Implementar listas enlazadas.
- Gestionar turnos mediante colas FIFO.
- Implementar acciones de deshacer y rehacer mediante pilas LIFO.
- Resolver problemas utilizando recursividad.
- Analizar la complejidad temporal y espacial de los algoritmos.
- Realizar pruebas con casos normales y casos borde.
- Organizar un proyecto mediante módulos.
- Utilizar Git y GitHub para el control de versiones.

---

## ⚡ Funcionalidades

### 🩺 Gestión de historiales clínicos

- Registro de atenciones por mascota.
- Inserción, búsqueda y eliminación de registros.
- Generación de reportes clínicos.
- Recorrido iterativo y recursivo de historiales.
- Cálculo de costos de las atenciones.
- Impresión de historiales en orden inverso.

### 🚑 Recepción veterinaria

- Organización de turnos mediante colas FIFO.
- Prioridad de atención para urgencias.
- Separación de turnos generales y urgentes.
- Cálculo de tiempos promedio de espera.
- Simulación de una jornada de atención.

### 🔄 Sistema de correcciones

- Registro de nuevas atenciones.
- Corrección de errores en los historiales.
- Deshacer acciones mediante pilas.
- Rehacer acciones previamente deshechas.

### 📋 Catálogo de servicios

- Categorías y subcategorías anidadas.
- Conteo recursivo de servicios.
- Búsqueda de servicios.
- Construcción de rutas.
- Cálculo de profundidad.
- Filtrado por rango de precios.
- Cálculo de paquetes con descuento del 10 %.

### 🧪 Validación del sistema

- Pruebas individuales por estructura.
- Pruebas generales de integración.
- Validación de casos normales y casos borde.
- Comparación entre iteración y recursividad.
- Prueba controlada de desbordamiento de pila.

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| JavaScript | Lenguaje principal del proyecto |
| Node.js | Entorno de ejecución |
| Git | Control de versiones |
| GitHub | Almacenamiento del repositorio |
| Visual Studio Code | Editor de código |
| Markdown | Documentación técnica |
| CommonJS | Importación y exportación de módulos |

El proyecto no requiere librerías ni dependencias externas.

---

## 🧠 Estructuras de datos

| Estructura | Aplicación | Justificación |
|---|---|---|
| Nodo | Almacenar datos y referencias | Permite conectar elementos |
| Lista enlazada | Historiales clínicos | Facilita la gestión dinámica de registros |
| Cola FIFO | Turnos de atención | Respeta el orden de llegada |
| Pila LIFO | Deshacer y rehacer | Permite recuperar las últimas acciones |
| Árbol de categorías | Catálogo de servicios | Representa categorías y subcategorías |

La recursividad se utiliza como técnica para recorrer
historiales y estructuras anidadas.

### Nodo y lista enlazada

Cada nodo almacena un dato y una referencia al siguiente nodo.

```text
Cabeza
   ↓
[ Atención 1 ] → [ Atención 2 ] → [ Atención 3 ] → null
```

Las listas enlazadas permiten almacenar las atenciones
de cada mascota sin depender de una cantidad fija de registros.

### Cola FIFO — First In, First Out

El primer elemento en entrar es el primero en salir.

```text
Entrada                           Salida
   ↓                                ↓
[ Rocky ] → [ Kira ] → [ Luna ] → Atención
```

El sistema utiliza dos colas independientes para separar
los turnos generales de las urgencias.

Las urgencias tienen prioridad, pero dentro de cada cola
se conserva el orden de llegada.

### Pila LIFO — Last In, First Out

El último elemento en entrar es el primero en salir.

```text
        Entrada / Salida
               ↕
        ┌─────────────┐
        │  Acción 3   │
        ├─────────────┤
        │  Acción 2   │
        ├─────────────┤
        │  Acción 1   │
        └─────────────┘
```

Las pilas permiten deshacer y rehacer acciones realizadas
sobre los historiales clínicos.

### Catálogo anidado

El catálogo utiliza una estructura jerárquica que puede
recorrerse mediante funciones recursivas.

```text
Patitas
├── Consultas
│   ├── Consulta general
│   ├── Consulta a domicilio
│   └── Especializada
│       ├── Dermatología
│       ├── Cardiología
│       └── Oftalmología
│           └── Consulta ocular
├── Cirugías
│   ├── Esterilización
│   │   ├── Gata
│   │   └── Perra
│   └── Limpieza dental
│       └── Con anestesia
└── Vacunas
    ├── Rabia
    └── Triple felina
```

---

## 📂 Estructura del proyecto

```text
patitas-motor/
│
├── pruebas/
│   ├── cola.js
│   ├── correciones.js
│   ├── editor.js
│   ├── lista.js
│   ├── nodos.js
│   ├── recursividad.js
│   └── todo.js
│
├── src/
│   ├── dominio/
│   │   ├── catalogo.js
│   │   ├── Editor.js
│   │   ├── Recepcion.js
│   │   └── RegistroClinico.js
│   │
│   ├── estructuras/
│   │   ├── Cola.js
│   │   ├── ListaEnlazada.js
│   │   ├── Nodo.js
│   │   └── Pila.js
│   │
│   ├── reporte.js
│   └── simulacion.js
│
├── bitacora.md
├── demo.js
└── README.md
```

### Responsabilidad de los módulos

| Archivo | Responsabilidad |
|---|---|
| Nodo.js | Representación de un nodo |
| ListaEnlazada.js | Gestión de listas enlazadas |
| Cola.js | Implementación de una cola FIFO |
| Pila.js | Implementación de una pila LIFO |
| RegistroClinico.js | Gestión de historiales por mascota |
| Recepcion.js | Organización y prioridad de turnos |
| Editor.js | Gestión de acciones y correcciones |
| catalogo.js | Operaciones recursivas sobre servicios |
| reporte.js | Generación de reportes clínicos |
| simulacion.js | Simulación de una jornada veterinaria |
| demo.js | Integración y demostración final |
| todo.js | Ejecución de pruebas generales |
| bitacora.md | Registro del proceso de desarrollo |

---

## 🚀 Instalación y ejecución

### Requisitos

- Node.js instalado.
- Git instalado para clonar el repositorio.
- Una terminal.

Para comprobar la instalación de Node.js:

```bash
node --version
```

Para comprobar la instalación de Git:

```bash
git --version
```

### Instalación

Clonar el repositorio utilizando la URL disponible
en el botón Code de GitHub.

Después de clonar el repositorio, ingresar a la carpeta:

```bash
cd patitas-motor
```

No es necesario ejecutar npm install, ya que el proyecto
no utiliza dependencias externas.

### Demostración completa

Desde la raíz del proyecto, ejecutar:

```bash
node demo.js
```

La demostración presenta cinco secciones:

| Sección | Descripción |
|---|---|
| 1 | Catálogo de servicios |
| 2 | Simulación de la mañana |
| 3 | Deshacer y rehacer |
| 4 | Historiales clínicos finales |
| 5 | Búsqueda y precio de paquetes |

### Ejecuciones individuales

Generar el reporte clínico:

```bash
node src/reporte.js
```

Ejecutar la simulación veterinaria:

```bash
node src/simulacion.js
```

Consultar el catálogo de servicios:

```bash
node src/dominio/catalogo.js
```

Ejecutar las pruebas generales:

```bash
node pruebas/todo.js
```

Ejecutar las pruebas de recursividad:

```bash
node pruebas/recursividad.js
```

---

## 📊 Complejidad algorítmica

### Estructuras lineales

| Operación | Tiempo | Espacio auxiliar |
|---|---|---|
| Crear nodo | O(1) | O(1) |
| Insertar al inicio | O(1) | O(1) |
| Insertar al final con referencia al último nodo | O(1) | O(1) |
| Insertar en una posición | O(n) | O(1) |
| Eliminar mediante búsqueda | O(n) | O(1) |
| Obtener tamaño mediante contador | O(1) | O(1) |
| Buscar en lista enlazada | O(n) | O(1) |
| Recorrer lista enlazada | O(n) | O(1) |
| Sumar costos de forma iterativa | O(n) | O(1) |
| Encolar con referencia al último nodo | O(1) | O(1) |
| Desencolar desde el frente | O(1) | O(1) |
| Consultar frente de cola | O(1) | O(1) |
| Consultar tope de pila | O(1) | O(1) |
| Apilar mediante arreglo | O(1) amortizado | O(1) amortizado |
| Desapilar desde el tope | O(1) | O(1) |
| Comprobar estructura vacía | O(1) | O(1) |

### Operaciones recursivas

| Función | Tiempo | Espacio auxiliar |
|---|---|---|
| tamanioRecursivo | O(n) | O(n) |
| costoTotalRecursivo | O(n) | O(n) |
| buscarRecursivo | O(n) | O(n) |
| imprimirAlReves | O(n) | O(n) |
| contarServicios | O(c) | O(h) |
| listarCatalogo | O((c + s) × h) | O(h²) |
| profundidad | O(c) | O(h) |
| buscarServicio | O(c + s) | O(h) |
| rutaDeServicio | O(c + s + h²) | O(h) |
| sumarPrecios | O(c + s) | O(h) |
| precioPaquete | O(c + s) | O(h) |
| serviciosEnRango | O(c + s × h) | O(s + h) |

### Referencias

- **n:** cantidad de nodos.
- **c:** cantidad de categorías.
- **s:** cantidad de servicios.
- **h:** profundidad del catálogo.
- **O(1):** complejidad constante.
- **O(n):** complejidad lineal.
- **O(h):** complejidad dependiente de la profundidad.

Las complejidades son estimaciones teóricas del comportamiento
de los algoritmos. Algunas dependen de la implementación,
las referencias disponibles y la construcción de arreglos
o cadenas durante las llamadas recursivas.

### Comparación entre iteración y recursividad

| Operación | Tiempo iterativo | Espacio iterativo | Tiempo recursivo | Espacio recursivo |
|---|---|---|---|---|
| Obtener tamaño mediante contador | O(1) | O(1) | O(n) | O(n) |
| Sumar costos | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) | O(n) | O(n) |

La impresión inversa iterativa representa una alternativa
teórica que utilizaría una estructura auxiliar.

### Análisis

Las operaciones iterativas son preferibles para historiales
grandes porque utilizan menos memoria auxiliar y evitan
el desbordamiento de la pila de llamadas.

La recursividad es adecuada para recorrer el catálogo,
ya que permite trabajar con categorías y subcategorías
sin depender de una profundidad fija.

---

## 🧪 Pruebas

El proyecto cuenta con archivos de pruebas individuales
y un archivo general que permite comprobar las principales
funcionalidades del motor.

### Distribución de casos de prueba

| Módulo | Casos implementados |
|---|---:|
| Nodo | 3 |
| Lista enlazada | 5 |
| Cola | 7 |
| Pila | 7 |
| Catálogo | 9 |
| Registro clínico | 2 |
| Recepción | 3 |
| Editor | 5 |
| **Total** | **41** |

### Ejecución general

```bash
node pruebas/todo.js
```

Cada prueba muestra:

- OK: cuando se cumple la condición evaluada.
- FALLA: cuando el resultado no es el esperado.

### Pruebas individuales

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/correciones.js
node pruebas/editor.js
node pruebas/recursividad.js
```

### Casos evaluados

- Creación de nodos.
- Inserción y eliminación de elementos.
- Búsqueda de registros existentes e inexistentes.
- Comportamiento FIFO.
- Comportamiento LIFO.
- Estructuras vacías.
- Prioridad de urgencias.
- Deshacer y rehacer acciones.
- Búsqueda recursiva de servicios.
- Cálculo de paquetes.
- Comparación entre resultados iterativos y recursivos.

### Prueba de recursividad

Se utilizaron los historiales de Lola, Toby y Mía para
comparar los resultados de las operaciones iterativas
y recursivas.

| Comparación | Lola | Toby | Mía |
|---|---|---|---|
| Tamaño igual | true | true | true |
| Costo igual | true | true | true |
| Búsqueda igual | true | true | true |

### Prueba de desbordamiento de pila

Se creó una lista enlazada de 100.000 nodos para comprobar
las limitaciones de las llamadas recursivas.

Durante la prueba se obtuvo un error de tipo:

```text
RangeError: Maximum call stack size exceeded
```

El error fue controlado mediante try...catch.

Esta prueba permitió comprender que la recursividad
consume espacio en la pila de llamadas y puede presentar
limitaciones cuando se trabaja con grandes cantidades
de información.

---

## 📈 Resultados

### Catálogo de servicios

| Indicador | Resultado |
|---|---:|
| Servicios originales | 9 |
| Servicios después de agregar Oftalmología | 10 |
| Profundidad original | 3 |
| Profundidad actual | 4 |
| Descuento por paquete | 10 % |
| Paquete de Cirugías | $702.000 COP |
| Paquete de Consultas | $441.000 COP |
| Paquete de Oftalmología | $90.000 COP |
| Servicios en rango original | 5 |
| Servicios en rango actualizado | 6 |

El rango utilizado para la búsqueda de servicios
fue de $80.000 a $150.000 COP.

### Simulación veterinaria

| Indicador | Resultado |
|---|---:|
| Mascotas atendidas | 7 |
| Atenciones generales | 4 |
| Atenciones urgentes | 3 |
| Promedio de espera en urgencias | 8,33 minutos |
| Promedio de espera general | 58,75 minutos |
| Mascotas pendientes al finalizar | 0 |

Los tiempos corresponden a la simulación de los siete
turnos definidos en el código, con una duración de
20 minutos por atención.

### Corrección de una atención

Durante la simulación se registra intencionalmente
una atención de Luna en el historial de Toby.

El sistema permite deshacer la acción incorrecta
y registrar posteriormente la atención en el historial
correspondiente.

### Búsqueda de servicios

Ejemplo de búsqueda del servicio Gata:

```text
Patitas > Cirugías > Esterilización > Gata
```

### Cálculo de paquetes

El descuento del 10 % se aplica una sola vez sobre
la suma total de los servicios.

Ejemplo del paquete de Cirugías:

| Servicio | Precio |
|---|---:|
| Esterilización de gata | $280.000 |
| Esterilización de perra | $350.000 |
| Limpieza dental con anestesia | $150.000 |
| Subtotal | $780.000 |
| Descuento del 10 % | $78.000 |
| **Total** | **$702.000** |

Separar la suma recursiva de precios de la aplicación
del descuento permite evitar que el descuento se aplique
varias veces durante el recorrido del catálogo.

---

## 📌 Decisiones técnicas

| Decisión | Justificación |
|---|---|
| Utilizar listas enlazadas | Gestionar historiales de tamaño variable |
| Utilizar dos colas | Priorizar urgencias conservando el orden FIFO |
| Utilizar pilas | Permitir deshacer y rehacer acciones |
| Aplicar recursividad al catálogo | Recorrer categorías de profundidad variable |
| Utilizar retorno temprano | Detener la búsqueda al encontrar un servicio |
| Separar suma y descuento | Evitar descuentos repetidos |
| Mantener un contador de nodos | Consultar el tamaño en tiempo constante |
| Preferir iteración en historiales grandes | Reducir el consumo de memoria auxiliar |
| Modularizar el proyecto | Facilitar la organización y mantenimiento |
| Utilizar CommonJS | Reutilizar funciones y estructuras entre archivos |
| Evitar dependencias externas | Aplicar directamente los conceptos estudiados |

### Control de ejecución de módulos

Se utilizó la condición:

```javascript
if (require.main === module) {
    simularManana();
}
```

Esta condición permite ejecutar la simulación directamente
desde la terminal sin ejecutarla automáticamente cuando
el archivo es importado desde otro módulo.

La función se exporta mediante:

```javascript
module.exports = simularManana;
```

Esto permite reutilizarla desde demo.js y mantener
la organización del proyecto.

---

## ⚠️ Limitaciones

- Los datos se almacenan temporalmente en memoria.
- No existe una base de datos persistente.
- El proyecto funciona mediante la terminal.
- No cuenta con una interfaz gráfica.
- Las llamadas recursivas tienen un límite de profundidad.
- Los datos utilizados corresponden a una simulación académica.

Estas limitaciones corresponden al alcance actual
del proyecto.

---

## 📝 Bitácora de desarrollo

La documentación del proceso se encuentra en el archivo
[bitacora.md](./bitacora.md).

En este archivo se registran las actividades realizadas,
las decisiones técnicas, los errores encontrados,
las soluciones aplicadas y los aprendizajes obtenidos
durante el desarrollo.

### Resumen de los 12 miniretos

| Día | Minireto | Desarrollo | Estado |
|---|---|---|---|
| 1 | 01 | Nodos | Completado |
| 1 | 02 | Listas enlazadas | Completado |
| 1 | 03 | Búsqueda, inserción y eliminación | Completado |
| 1 | 04 | Patitas Motor v0.1 | Completado |
| 2 | 05 | Cola FIFO | Completado |
| 2 | 06 | Recepción con prioridad de urgencias | Completado |
| 2 | 07 | Pilas, deshacer y rehacer | Completado |
| 2 | 08 | Patitas Motor v0.2 | Completado |
| 3 | 09 | Catálogo de servicios recursivo | Completado |
| 3 | 10 | Búsquedas, rutas y paquetes | Completado |
| 3 | 11 | Operaciones recursivas en listas | Completado |
| 3 | 12 | Integración de Patitas Motor v1.0 | Completado |

### Aprendizajes

Durante el desarrollo del proyecto aprendí a identificar
qué estructura de datos es más adecuada dependiendo
del problema que necesito resolver.

Comprendí las diferencias entre FIFO y LIFO,
el funcionamiento de las listas enlazadas,
la recursividad y la importancia de analizar
la complejidad de los algoritmos.

También aprendí a organizar módulos, corregir errores,
realizar pruebas y utilizar Git para registrar
el progreso del proyecto.

---

## 🗓️ Historial de versiones

### v0.1 — Historiales clínicos

- Implementación de nodos.
- Implementación de listas enlazadas.
- Registro de atenciones.
- Búsqueda, inserción y eliminación de registros.
- Generación de reportes clínicos.

### v0.2 — Recepción y correcciones

- Implementación de colas FIFO.
- Prioridad de urgencias.
- Implementación de pilas LIFO.
- Sistema de deshacer y rehacer.
- Simulación de una jornada veterinaria.

### v1.0 — Integración final

- Catálogo de servicios anidado.
- Funciones recursivas.
- Búsqueda de servicios y rutas.
- Cálculo de paquetes.
- Filtrado por rango de precios.
- Comparación entre iteración y recursividad.
- Organización de módulos.
- Demostración de cinco secciones.
- Pruebas generales.
- Documentación técnica.

---

## 👨‍💻 Desarrollador

<div align="center">

### Francisco Javier Salgado Hernández

**Software Developer in Training**

Coder en formación — RIWI

**Clan Tesla**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)

Proyecto académico de estructuras de datos y algoritmos.

Medellín, Colombia — 2026

</div>

---

<div align="center">

# 🐾 PATITAS MOTOR v1.0

### Pequeñas estructuras, grandes soluciones.

**12 miniretos · 3 días · 1 proyecto**

---

### «Estoy condenado al éxito.»

**Francisco Javier Salgado Hernández**

</div>