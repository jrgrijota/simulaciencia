# Guía docente: visor «Orbitales atómicos»

## Ficha rápida

«Orbitales atómicos» es un visor de laboratorio para ver la forma, el tamaño y la estructura interna de los orbitales. En la vista **Orbital** dibuja la solución exacta de la ecuación de Schrödinger para un electrón y un núcleo de carga Z (H, He⁺, Li²⁺…), de 1s a 6f, sin mallas ni dibujos hechos de antemano: la función se calcula en cada píxel. Se puede ver como **isosuperficie** con el signo de ψ en color, como **densidad** o como **puntos** que aparecen uno a uno en posiciones sorteadas con la probabilidad real. Un **corte** abre el orbital para ver sus nodos, y las gráficas de probabilidad radial se leen sobre el propio visor. En la vista **Átomo** se elige un elemento de H a Kr y se ven sus orbitales ocupados con la carga nuclear efectiva, para entender por qué el 4s marca el tamaño del potasio. Tiene dos niveles: **Bachillerato** y **Universidad**, que añade las fórmulas de R(r) y Y(θ, φ), la función radial y el radio medio. Su uso principal es 2.º Bachillerato Química.

| Dato | Detalle |
| --- | --- |
| Enlace | [jrgrijota.github.io/simulacion-orbitales](https://jrgrijota.github.io/simulacion-orbitales/) |
| Cursos | 2.º Bachillerato Química (aplicación en 1.º Bachillerato Física y Química y en los primeros cursos de universidad) |
| Materia | Química; Física y Química |
| Duración orientativa | 15–20 minutos de explicación con el visor proyectado; la ficha de actividades da para una sesión |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada. «Modo proyección» deja el visor a todo el ancho y guarda los mandos en un cajón «Controles» |
| Conocimientos previos | Modelo de Bohr y espectros, números cuánticos y configuración electrónica |
| Accesibilidad | El orbital se gira arrastrando o con las flechas del teclado y se acerca con la rueda o con + y −; todos los mandos se usan con teclado. Letra grande pensada para leerse desde el fondo del aula. El botón «Enlace» copia una dirección que abre el visor tal como está, para ponerla en la ficha o en el aula virtual |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Arriba se elige la vista (**Orbital** o **Átomo**) y el nivel (**Bachillerato** o **Universidad**). A la izquierda van los mandos, en el centro el visor y a la derecha la explicación, las gráficas y los datos.

**Vista Orbital.** Cuatro mandos fijan el orbital: *n* (nivel, de 1 a 6), *l* (forma: s, p, d, f), *m* (orientación) y Z (carga nuclear, de 1 a 10). En Universidad los rótulos pasan a «principal», «secundario» y «real». Se usan los orbitales reales que salen en los libros (pₓ, d_xy, d_z²…). En la orientación, el valor **«todos»** muestra a la vez las 2l+1 orientaciones del subnivel, como si estuviera lleno.

| Representación | Qué muestra |
| --- | --- |
| Isosuperficie | La superficie que encierra un porcentaje de la probabilidad de encontrar al electrón (90 % por defecto; se cambia de 10 a 99 %). Con «Fase», el color es el signo de ψ: naranja positivo y azul negativo. No es la carga |
| Densidad | ψ² como una nube: más intensa donde es más probable encontrar al electrón |
| Puntos | Cada punto es una posición sorteada con probabilidad ψ², como una medida de dónde está el electrón. Los puntos aparecen y se apagan; con «Acumular posiciones» se quedan y un contador dice cuántos van. No son una trayectoria |

**Corte.** «Mitad» quita la mitad del orbital que mira a la cámara por el plano xy, xz o yz, y «Cuña» quita un cuarto. Sobre el plano se dibuja ψ con curvas de nivel: las líneas oscuras son nodos. «Nodos radiales» dibuja las esferas en las que ψ se anula.

**Panel derecho.** La gráfica de **probabilidad radial** (r²R² en Universidad) dice a qué distancia del núcleo es más probable encontrar al electrón. Al pasar el dedo o el ratón por la gráfica, el radio se marca en el visor. Debajo van la energía Eₙ, los nodos radiales y angulares (con su posición) y el radio más probable en a₀ y en pm. En Universidad se añaden las fórmulas de R(r) y de Y(θ, φ), la gráfica de R(r), el radio medio ⟨r⟩ y la degeneración. ⤢ amplía cada gráfica.

**Vista Átomo.** Se elige un elemento de H a Kr. El panel izquierdo da su configuración y la lista de orbitales ocupados con su carga nuclear efectiva Z_ef, calculada con las reglas de Slater o con los valores de Clementi-Raimondi. Al elegir un subnivel se ve su orbital en el visor. La «Escala» lo compara con el tamaño del átomo (círculo del radio atómico) o con el mismo orbital en el hidrógeno. A la derecha, la **distribución radial del átomo** muestra un máximo por capa (K, L, M, N) y el subnivel elegido en color.

**Para clase.** «Fondo» blanco para proyectar en aulas con mucha luz. «Exportar» guarda la vista en PNG o las curvas radiales en CSV (con punto o con coma decimal para Excel) y copia una cita de la herramienta. **«Enlace»** copia una dirección que abre el visor como está. También se escribe a mano: `?n=2&l=1`, `?n=3&l=2&k=-1` (los cinco d a la vez), `?rep=puntos&acum=1`, `?corte=mitad&plano=xz`, `?vista=atomo&el=K&sub=4s`, `?nivel=uni` o `?fondo=blanco`.

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 2.º Bachillerato Química: el modelo mecanocuántico del átomo

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque A, «Enlace químico y estructura de la materia», apartado «Principios cuánticos de la estructura atómica»: «Principio de incertidumbre de Heisenberg y doble naturaleza onda-corpúsculo del electrón. Modelo mecano-cuántico del átomo. Naturaleza probabilística del concepto de orbital», «Del modelo de Bohr a los modelos mecano-cuánticos: necesidad de una estructura electrónica en diferentes niveles» y «Números cuánticos. Estructura electrónica del átomo. Principio de exclusión de Pauli».

**Objetivos.** Explicar qué es un orbital como región de probabilidad y no como trayectoria. Relacionar n con el tamaño y la energía, l con la forma y m con la orientación. Contar los nodos radiales (n − l − 1) y angulares (l) de un orbital. Leer una gráfica de probabilidad radial. Explicar el efecto de la carga nuclear y del apantallamiento en el tamaño de los orbitales.

**Secuencia de explicación (15–20 min).**

1. Empezar con el 1s en **Puntos** y sin decir nada. Los puntos aparecen uno a uno: cada uno es una medida de la posición del electrón. Preguntar dónde caen más. Pulsar «Acumular posiciones» y ver cómo sale la nube. Un orbital es eso: dónde es probable encontrar al electrón.
2. Pasar a **Isosuperficie**: la esfera encierra el 90 % de esos puntos. Mover «Probabilidad encerrada» a 99 %: crece, porque el orbital no tiene borde. Leer la gráfica radial: el máximo está en 1 a₀ = 52,9 pm, el radio de Bohr.
3. Subir *n* a 2 y 3 con *l* = 0. El orbital crece, la energía sube hacia 0 (−13,6; −3,40; −1,51 eV) y aparecen nodos radiales. Con «Corte · Mitad» se ven las capas de dentro del 3s, y con «Nodos radiales», sus esferas.
4. Con *n* = 2, pasar a *l* = 1: el 2p tiene un plano nodal y dos lóbulos de signo contrario. Cambiar *m*: pₓ, p_y, p_z. Insistir en que el color es el signo de ψ, no la carga.
5. Con *n* = 3, *l* = 2, recorrer los cinco d y poner «todos». Después pasar a **Densidad**: la suma de los cinco es esférica. Un subnivel lleno no tiene dirección preferida.
6. Subir Z a 2 (He⁺): el 1s encoge a la mitad y la energía se multiplica por cuatro (−54,4 eV). El núcleo atrae más.
7. Cerrar con la vista **Átomo** en el potasio: el 4s, con Z_ef baja, se extiende mucho más que los orbitales internos y marca el tamaño del átomo. Con «Escala · H» se compara con el 4s del hidrógeno.

### 1.º Bachillerato Física y Química: del modelo de Bohr al orbital

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque A, «Enlace químico y estructura de la materia»: «Estructura electrónica de los átomos tras el análisis de su interacción con la radiación electromagnética: explicación de la posición de un elemento en la tabla periódica y de la similitud en las propiedades de los elementos químicos de cada grupo».

En 1.º basta con la vista Orbital en Bachillerato y las representaciones Puntos e Isosuperficie. Sirve para pasar de la órbita de Bohr al orbital: el radio de Bohr del hidrógeno sale como el radio más probable del 1s, pero el electrón no está en una circunferencia. Y para dar forma a las letras s, p y d de la configuración electrónica: cuántas orientaciones tiene cada subnivel y por eso cuántos electrones caben (2, 6 y 10).

### Universidad: química general y química física

En el nivel Universidad se pueden comprobar las fórmulas de R(r) y Y(θ, φ) con la gráfica, comparar el radio más probable con el radio medio ⟨r⟩ (en el 1s, 1 a₀ y 1,5 a₀), localizar los conos nodales del 3d_z² (54,7° y 125,3°) y exportar las curvas en CSV para trabajarlas en una hoja de cálculo. La vista Átomo permite discutir el modelo de orbitales de Slater y comparar sus Z_ef con las de Clementi-Raimondi.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «El electrón da vueltas por la superficie del orbital» | El orbital dice dónde es probable encontrar al electrón; no hay trayectoria | **Puntos**: cada punto es una posición medida, sin camino entre uno y otro |
| «El orbital tiene un borde: fuera no hay electrón» | La probabilidad baja poco a poco y no llega a cero; la superficie se dibuja en un porcentaje elegido | Mover «Probabilidad encerrada» de 90 a 99 %: la superficie crece |
| «Los dos colores de un orbital p son cargas + y −» | El color es el signo de ψ (la fase); la probabilidad ψ² es positiva en los dos lóbulos | Pasar de Isosuperficie a Densidad: los dos lóbulos son iguales |
| «El electrón de un orbital p salta de un lóbulo a otro pasando por el núcleo» | En el plano nodal la probabilidad es cero, pero el electrón no es una bolita que viaja | **Puntos** en el 2p: no hay puntos en el plano nodal y aparecen en los dos lóbulos |
| «El radio de Bohr es la distancia fija del electrón al núcleo» | Es la distancia más probable en el 1s; el electrón puede estar más cerca o más lejos | Gráfica radial del 1s: máximo en 1 a₀ y curva ancha |
| «El 2s es un 1s más grande» | El 2s tiene un nodo radial y una parte interna de signo contrario | «Corte · Mitad» y «Nodos radiales» en el 2s |
| «Un subnivel d lleno tiene forma de flor» | La suma de las cinco orientaciones es esférica | m «todos» en Densidad |
| «Los orbitales de un átomo pesado son como los del hidrógeno» | El núcleo atrae más y los electrones internos apantallan: cada orbital tiene su tamaño | Vista Átomo, «Escala · H», y la lista de Z_ef |

## Simplificaciones que conviene conocer

1. **Un electrón, sin relatividad.** La vista Orbital es la solución exacta de un electrón y un núcleo fijo de carga Z, sin espín-órbita ni correcciones relativistas. Por eso la energía solo depende de *n*.
2. **Orbitales reales, no complejos.** Se dibujan las combinaciones reales (pₓ, d_xy…) de los armónicos esféricos con +m y −m. Los orbitales con m definido (complejos) no tienen esos lóbulos: se verán en una versión posterior.
3. **La vista Átomo es aproximada.** Cada electrón se describe con un orbital de tipo Slater: la parte angular del hidrógeno y una parte radial con una carga efectiva. Reproduce bien el tamaño y las capas, pero un orbital de Slater no tiene nodos radiales. El panel lo marca como «aproximado».
4. **Dos juegos de Z_ef.** Las reglas de Slater son empíricas y sencillas; los valores de Clementi-Raimondi salen de cálculos más precisos. El radio atómico que se dibuja es el calculado por Clementi, Raimondi y Reinhardt, que no coincide con los radios de enlace de las tablas.
5. **Isosuperficie de un porcentaje.** El 90 % es una convención. Con otro valor el orbital se ve más grande o más pequeño, pero su forma es la misma.
6. **Puntos con vida limitada.** Si no se acumulan, cada punto dura unos segundos para que la nube no se sature. Son posiciones sorteadas de una en una, no una película del electrón.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/orbitales/) sigue el esquema predice, observa y explica. Cada actividad enlaza al visor ya preparado, así que funciona en el aula de informática, con tabletas o como tarea en casa. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º Bachillerato | Actividades 1 a 6 y Aplica lo aprendido | Una sesión de 50–55 minutos |
| 1.º Bachillerato | Actividades 1, 2 y 4, y Aplica lo aprendido (1 y 2) | Media sesión |

La tabla de «Antes de empezar» recoge seis ideas previas. Conviene no corregirla al principio: el alumnado vuelve a ella en «Revisa tus ideas».

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: no hay trayectoria; cada punto es una posición medida (actividad 1). b) Falsa: la superficie encierra un porcentaje y la probabilidad no llega a cero fuera (actividad 1). c) Falsa: el color es el signo de ψ (actividad 3). d) Falsa: es la distancia más probable, no la única (actividad 2). e) Falsa: el 2s tiene un nodo radial y una parte interna (actividad 2). f) Falsa: con más carga nuclear el orbital encoge (actividad 5) |
| Actividad 1 | Los puntos aparecen al azar, más juntos cerca del núcleo, sin camino entre uno y otro. Al acumular sale una nube esférica, densa en el centro. La superficie del 90 % crece al pasar a 99 %: el orbital no tiene borde, la superficie es una elección |
| Actividad 2 | 1s: máximo en 1,00 a₀ (52,9 pm), sin nodos, −13,6 eV. 2s: máximo en 5,24 a₀, un nodo radial en 2,00 a₀, −3,40 eV. 3s: máximo en 13,1 a₀, dos nodos (1,90 y 7,10 a₀), −1,51 eV. Al subir n el orbital crece, la energía se acerca a 0 y hay n − 1 nodos radiales. El máximo del 1s coincide con el radio de Bohr, pero la curva es ancha |
| Actividad 3 | 2p: un plano nodal y dos lóbulos de signo contrario; 0 nodos radiales y 1 angular (total 1). 3p: 1 radial y 1 angular (total 2). 3d: dos planos (o dos conos en el 3d_z²); 0 radiales y 2 angulares (total 2). Nodos radiales n − l − 1 y angulares l; en total n − 1. En Densidad los dos lóbulos del p son iguales: el color era el signo de ψ, no una carga |
| Actividad 4 | Tres orientaciones p, cinco d y siete f (2l + 1). Con «todos» en Densidad la suma es esférica. Por eso caben 6, 10 y 14 electrones: dos por orbital (Pauli) |
| Actividad 5 | H: 1 a₀ y −13,6 eV. He⁺: 0,500 a₀ y −54,4 eV. Li²⁺: 0,333 a₀ y −122 eV. El radio se divide por Z y la energía se multiplica por Z²: el núcleo atrae más al electrón |
| Actividad 6 | En el potasio el 4s tiene Z_ef = 2,20 (Slater) y el 1s, 18,7: los electrones internos apantallan al núcleo. La distribución radial tiene cuatro máximos, uno por capa (K, L, M, N). El 4s llega mucho más lejos que el resto y marca el tamaño del átomo (radio calculado 243 pm). En el hidrógeno el 4s tendría su máximo en 24,6 a₀ (1303 pm): en el potasio está en 6,22 a₀ con Slater y en 4,58 a₀ con Clementi-Raimondi |
| Aplica lo aprendido | 1) 4f: n = 4, l = 3; 0 nodos radiales y 3 angulares; 7 orientaciones. 2) 3p: 1 nodo radial y 1 angular; −1,51 eV en el hidrógeno. 3) El 2s del Li²⁺ (Z = 3): radio más probable 5,24/3 ≈ 1,75 a₀ y energía −3,40 · 9 ≈ −30,6 eV. 4) Porque los electrones internos apantallan: el electrón 3s del sodio siente una carga efectiva de 2,20, no de 11 |
