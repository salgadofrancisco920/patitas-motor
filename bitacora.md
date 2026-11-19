Patitas-motor

Minireto 1

Diagramas de nodos
Cabeza -> Vacunacion | 85.000 -> Control de peso | 40.000 -> Limpieza dental | 150.000 -> null

--Perder un enlace
Al asignar null al primer nodo y recorrer la lista solo se imprime en consola al primer nodo, asi mismo solo se toma el valor del costo del primer nodo al hacer la sumatoria.

Minireto 2

Agregar al final:

Lista vacia:| Cabeza, Cola --> Nuevo |

* Como antes no habia nada, el nuevo nodo pasa a ser tanto el primero como el ultimo.

Lista con un nodo:| Actual --> Nuevo <-- cola |

* El nodo que ya estaba ahora enlaza hacia (Nuevo). la (Cola) se mueve a (NUevo) porque ahora el es el ultimo, y (cabeza) no se toca porque sigue siendo el primero.

Lista con varios nodos:| Actual --> Nodo --> Ultimo --> Nuevo <-- cola |

* (Cabeza no cambia) El que antes era el utlimo ahora apunta a (Nuevo) y (Cola) pasa a señalar a (Nuevo).

Agregar al inicio:

Lista vacia:| Cabeza, Cola --> Nuevo |

* Igual que en "Agregar al final" si la lista estaba vacia, el unico nodo es CAbeza y Cola al mismo tiempo.

Lista con un nodo:| Cabeza --> Nuevo --> Actual |

* (Nuevo)se pone delante de (Actual) apuntando hacia el y (Cabeza) se mueve para señalar a (Nuevo).La (Cola) se queda en (Actual) porque sigue siendo el ultimo.

Lista con varios nodos:|  Cabeza --> NUevo --> Primero --> ... |

* (Nuevo) apunta hacia quien antes era el primero (Primero) y (Cabeza) se ctualiza a (Nuevo). La (Cola) no cambia porque el final de la lista sigue intacto.