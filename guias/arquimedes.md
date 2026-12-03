# Guía docente: simulación del principio de Arquímedes

## Ficha rápida

La simulación del principio de Arquímedes suelta un bloque (o a Arquímedes) en un depósito de vidrio y calcula en cada instante su peso, el empuje y la fuerza neta. Junto al depósito dibuja las fuerzas a escala y el líquido que aparta el bloque. Su uso principal es 4.º ESO, con aplicación en 3.º ESO al estudio de fuerzas y resultantes.

| Dato | Detalle |
| --- | --- |
| Enlace | [jrgrijota.github.io/simulacion-arquimedes](https://jrgrijota.github.io/simulacion-arquimedes/) |
| Cursos | 4.º ESO (uso principal), 3.º ESO; uso puntual en 2.º ESO y 1.º Bachillerato |
| Materia | Física y Química |
| Duración orientativa | 15–20 minutos de explicación con la simulación proyectada |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Densidad (ρ = m / V), peso (P = m · g), fuerza como magnitud con dirección y sentido |
| Accesibilidad | Cuatro temas en «⚙» (SimulaCiencia, Oscuro, Claro y Alto contraste), pantalla completa, teclado (S para soltar otra vez, F para las fuerzas, flechas arriba y abajo para sujetar el bloque) y mensajes que leen los lectores de pantalla |
| Aula virtual | Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/) |

## Cómo funciona la simulación

La pantalla es una escena con tres partes: a la izquierda, el depósito de vidrio con el bloque y, debajo, los mandos; en el centro, el papel con las fuerzas a escala; a la derecha, el panel de estado con las cuentas. Debajo hay una tira con la regla de densidades. En la cabecera, el carril elige entre «Valores libres», el modo inicial, y «Materiales reales». Junto a él están «Soltar otra vez», el interruptor «Fuerzas», el botón «?», «★ Retos» y «⚙».

| Modo | Qué controla el docente | Qué muestra |
| --- | --- | --- |
| Valores libres | «Masa del bloque» (10–200 kg, inicial 50 kg), «Volumen del bloque» (50–150 L, inicial 100 L) y «Densidad del líquido» (0,50–13,60 kg/L, en pasos de 0,01, inicial 1,00 kg/L) | Un cubo macizo que cae al líquido. Su densidad resulta de m / V y va de 0,07 a 4,00 kg/L. Con los valores iniciales el bloque flota |
| Materiales reales | Fila de bloques: «Corcho» (0,24 kg/L), «Madera» (0,60), «Hielo» (0,917), «Plástico» (0,95), «Aluminio» (2,70), «Hierro» (7,87), «Plomo» (11,34), «Oro» (19,30) y «Arquímedes» (0,98). «Líquido del depósito»: «Gasolina» (0,740), «Etanol» (0,789), «Aceite» (0,920), «Agua dulce» (1,000), «Agua de mar» (1,025), «Glicerina» (1,261) y «Mercurio» (13,534 kg/L) | Lo mismo con el aspecto de cada material y de cada líquido. Los bloques miden siempre 100 L y la masa sale de m = ρ · V. Empieza con madera en agua dulce. Al cambiar de material el bloque se suelta de nuevo; al cambiar de líquido, se mueve desde donde está |
| «Arquímedes» (en Materiales reales) | «↑ Sacarlo del agua» o «↓ Meterlo en el agua», y «↺ Llenar al borde» | Una figura de 70 L y 0,98 kg/L (68,6 kg) que salta a un depósito lleno hasta el borde. El agua que rebosa es el volumen de su cuerpo que queda bajo el agua. Aquí «Soltar otra vez» se sustituye por estos botones |
| Interruptor «Fuerzas» (en los dos modos) | Encendido al abrir; también con la tecla F | Encendido: el papel, las flechas y los newtons. Apagado: el depósito crece, desaparecen el papel y los newtons y el panel habla de densidades y de litros apartados. Está pensado para 2.º ESO y para empezar sin cálculos |

Cinco elementos sostienen la explicación:

- **El panel de estado.** Un rótulo dice qué pasa («CAE», «SE SUMERGE», «EMERGE», «FLOTA», «SE HUNDE», «EN EL FONDO», «NI FLOTA NI SE HUNDE», «LO SUJETAS»; con Arquímedes, también «FUERA» y «¡AL AGUA!») junto al porcentaje sumergido y una explicación en lenguaje llano. Debajo, «Peso», «Empuje» (con sus cuentas, por ejemplo E = Vsum · ρlíq · g = 50,0 · 1,000 · 9,8), «Normal (fondo)» o «Mano» cuando existen y «Fuerza neta» con su comentario («P − E = 0 → quieto»). Al quedarse quieto el bloque aparece un sello en el depósito: «¡FLOTA!», «¡SE HUNDE!» o «¡NI FLOTA NI SE HUNDE!».
- **El papel.** Con la pestaña «Fuerzas» se ven, a escala, las flechas de peso (roja), empuje (azul) y normal (violeta) «sobre el bloque» y, al lado, «el líquido apartado»: un bloque de líquido con sus litros y su peso («50 L de líquido pesan 490 N»). Debajo, «Empuje = peso del líquido apartado» y la fuerza neta. Con la pestaña «¿De dónde sale el empuje?» se ven las fuerzas del líquido sobre las caras del bloque: «arriba», «abajo» y «lados: se anulan».
- **La regla de densidades.** Una escala de 0 a 20 kg/L, comprimida a partir de 2 (rótulo «escala comprimida»), con los ocho materiales, la densidad del bloque en una burbuja y la del líquido en una marca. Lo que queda a la izquierda del líquido flota (verde) y lo que queda a la derecha se hunde (naranja).
- **El nivel del líquido.** El depósito mide 12 · 6,5 · 11 dm. Una línea continua «con bloque» y otra discontinua «sin bloque» muestran cuánto sube el nivel al entrar el bloque: es el volumen apartado repartido sobre la base.
- **La mano.** Se puede coger el bloque con el ratón, el dedo o las flechas del teclado (con el foco en el bloque; Espacio lo suelta). Mientras se sujeta, el panel dice «LO SUJETAS» y añade «Mano (hacia arriba)» o «Mano (hacia abajo)» con la fuerza que hace falta. El botón «?» abre «¿Qué dice el principio de Arquímedes?», con las tres fórmulas (empuje, peso y «Flota quieto») y cinco ideas clave.

La caída va a cámara lenta para que se vea. Con «Soltar otra vez» (o la tecla S) el bloque vuelve a caer desde arriba.

### Retos y álbum

El botón «★ Retos» abre cinco retos: hacer que un bloque flote con más de la mitad fuera del líquido; conseguir un bloque que ni flote ni se hunda; hacer flotar un bloque de hierro; encontrar un líquido en el que el hielo se hunda; y sumergir un bloque que se hunde para ver si cambia el empuje con la profundidad. Debajo está el álbum «Álbum: algo que flote en…», con siete sellos, uno por líquido, que se ganan al ver flotar quieto un bloque en ese líquido. Hay además un sello secreto, «¡Eureka!», que el alumnado descubre al probar el bloque «Arquímedes» (si no quieres desvelarlo, no lo menciones). Lo conseguido se guarda solo en ese navegador, sin cookies, y «↺ Borrar lo conseguido» lo vacía.

### Arquímedes y el rebose

Con «Materiales reales» y «Arquímedes», el depósito empieza lleno hasta el borde y la figura salta al agua. Flota con el 98 % del cuerpo sumergido (E = P = 672 N), y rebosan unos 69–70 L de agua dulce, el volumen de su cuerpo bajo el agua (68,6 L). Con «↑ Sacarlo del agua», el panel dice cuántos litros faltan para llenar el depósito; «↺ Llenar al borde» lo rellena. En agua de mar rebosan unos 69 L y se sumerge el 96 %. En gasolina, que es menos densa que él, se hunde y rebosan sus 70 L enteros.

## Uso en cada curso

En 4.º ESO la simulación sirve para presentar el principio de Arquímedes y calcular el empuje; en 3.º ESO, para trabajar el empuje como una fuerza más y la resultante de fuerzas opuestas. En 2.º ESO y 1.º Bachillerato su uso es puntual. No encaja en 2.º Bachillerato. Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid para Física y Química.

### 4.º ESO: principio de Arquímedes y flotación

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** Bloque D: «Fuerzas y presión en los fluidos: efectos de las fuerzas y la presión sobre los líquidos y los gases, estudiando los principios fundamentales que las describen», «Principio de Arquímedes y Principio de Pascal» y «Principales fuerzas del entorno cotidiano: reconocimiento del peso, la normal, el rozamiento, la tensión o el empuje, y su uso en la explicación de fenómenos físicos en distintos escenarios». Bloque A: «el laboratorio o los entornos virtuales».

**Objetivos.** Enunciar el principio de Arquímedes. Calcular el empuje con E = ρlíquido · g · Vsumergido. Predecir si un cuerpo flota comparando su densidad con la del líquido. Explicar qué fracción queda sumergida cuando flota. Entender de dónde sale el empuje.

**Secuencia de explicación (15–20 min).**

1. Valores libres con los valores iniciales: 50 kg, 100 L y 1,00 kg/L. Preguntar por qué el bloque se detiene a media altura. Leer «50 % sumergido» y los 50 L de líquido apartados. Esos 50 L de agua tienen 50 kg y pesan 490 N, igual que el empuje. Enunciar el principio con el botón «?».
2. Mirar el papel: «Peso» y «Empuje» valen 490 N, las flechas son iguales y la fuerza neta es «P − E = 0 → quieto». Flotar es equilibrio de fuerzas, no ausencia de peso.
3. Pedir una predicción y subir «Masa del bloque» a 80 kg. El bloque baja hasta apartar 80 L y E = P = 784 N. En la regla, la burbuja del bloque (0,80) queda bajo el líquido (1,000): Vsum / V = ρbloque / ρlíq = 0,80 / 1,00 = 80 %.
4. Subir la masa a 150 kg (ρ = 1,50 kg/L). El bloque se hunde. Con todo el volumen dentro, el empuje alcanza su máximo: 100 · 1,00 · 9,8 = 980 N, menor que P = 1470 N. Al llegar al fondo aparece «Normal (fondo)»: N = 1470 − 980 = 490 N. El rótulo pasa a «EN EL FONDO» y la fuerza neta es «P − E − N = 0 → quieto en el fondo».
5. Abrir la pestaña «¿De dónde sale el empuje?». Con el bloque en el fondo, el líquido empuja hacia abajo en la cara de arriba con unos 346 N y hacia arriba en la de abajo con unos 1326 N. La diferencia es el empuje: 1326 − 346 = 980 N. Los lados se anulan. Más hondo, las dos fuerzas crecen igual y la diferencia no cambia.
6. Sin tocar la masa, llevar «Densidad del líquido» a 2,00 kg/L. El bloque sube y flota con 75 L apartados: 75 · 2,00 · 9,8 = 1470 N. El empuje depende del líquido, no del bloque.
7. Pasar a «Materiales reales». El hierro se hunde en agua dulce y flota en mercurio con unos 58 L apartados (7,87 / 13,534). Cerrar con el hielo: 92 L sumergidos en agua dulce y 89 L en agua de mar (el panel redondea los litros a unidades desde 10 L). Relacionarlo con los icebergs y la línea de flotación de los barcos.

### 3.º ESO: el empuje como fuerza y la resultante

*14–15 años · 9th grade en EE. UU. · Year 10 en Reino Unido*

**Saberes básicos.** Bloque D: «Tipos de magnitudes escalares y vectoriales», «Fuerza y movimiento», «Cálculo de la resultante de varias fuerzas» y «Aplicación de las leyes de Newton: observación de situaciones cotidianas o de laboratorio que permiten entender cómo se comportan los sistemas materiales ante la acción de las fuerzas». Bloque A: «Magnitudes derivadas. Sistema Internacional de Unidades. Cambio de unidades. Factores de conversión».

**Objetivos.** Reconocer el empuje como una fuerza que ejerce el líquido. Sumar dos fuerzas de igual dirección y sentido contrario. Relacionar resultante nula con reposo y resultante no nula con cambio de velocidad. Expresar la densidad en kg/L y en kg/m³.

**Secuencia de explicación (15–20 min).**

1. Valores libres con los valores iniciales y «Fuerzas» encendido. Presentar las dos fuerzas: peso hacia abajo y empuje hacia arriba. Con el bloque quieto, «Peso» y «Empuje» valen 490 N y la fuerza neta es 0 N.
2. Calcular el peso en la pizarra: P = m · g = 50 · 9,8 = 490 N. Comprobarlo en el panel («P = m · g = 50,0 · 9,8»).
3. Subir la masa a 150 kg. Mientras baja, el panel dice «SE HUNDE» y la fuerza neta es «P − E: hacia abajo → se sumerge más». Con el bloque ya cubierto, Fn = 1470 − 980 = 490 N hacia abajo. Hay resultante y por eso cambia la velocidad.
4. Con el bloque quieto en el fondo, señalar la tercera fuerza: el fondo empuja hacia arriba con «Normal (fondo)» N = 490 N y la resultante vuelve a ser 0 (P − E − N = 0). Coger el bloque con el ratón o el dedo y subirlo un poco sin sacarlo del agua: el panel muestra «Mano (hacia arriba)» 490 N, justo lo que falta, porque E = 980 N y P = 1470 N.
5. Bajar la masa a 30 kg. Al soltar el bloque, el panel indica «E − P: hacia arriba → sube» y una fuerza neta hacia arriba de hasta 980 − 294 = 686 N. Mientras sube, el rótulo dice «EMERGE»: el volumen sumergido disminuye y el empuje baja hasta igualar el peso.
6. El bloque queda flotando con 30 L apartados y E = P = 294 N. Resultante nula de nuevo: primera ley de Newton.
7. Con «Fuerzas» apagado, el panel muestra «Densidad del bloque» (0,30 kg/L). Cambio de unidades: 30 kg / 100 L = 0,30 kg/L = 300 kg/m³. Recordar que 1 kg/L = 1 g/cm³ = 1000 kg/m³.

### 2.º ESO: uso puntual

*13–14 años · 8th grade en EE. UU. · Year 9 en Reino Unido*

No hay un saber específico de flotación. La simulación sirve de apoyo cualitativo para «Composición sencilla de fuerzas» (bloque D) y para la densidad como «Medidas indirectas» (bloque A). Basta el modo «Materiales reales» con «Fuerzas» apagado y agua dulce: el panel compara «Densidad del bloque» y «Densidad del líquido», y los materiales menos densos que 1,000 kg/L flotan y los más densos se hunden. El bloque «Arquímedes» permite medir un volumen de forma indirecta: lo que rebosa es lo que ocupa su cuerpo bajo el agua. Para introducir la densidad es mejor la simulación de densidad.

### 1.º Bachillerato: repaso puntual

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

En el bloque E aparecen «Composición vectorial de un sistema de fuerzas. Fuerza resultante.» y «Leyes de Newton de la dinámica. Condiciones de equilibrio de traslación.». La simulación sirve para repasar el equilibrio de traslación de un cuerpo que flota. También permite trabajar «La fuerza peso y la fuerza normal.». Con 150 kg y 100 L el bloque reposa en el fondo y el panel da «Normal (fondo)»: N = P − E = 1470 − 980 = 490 N. Se puede pedir al alumnado que la calcule con «Fuerzas» apagado y comprobarla después al encenderlo.

## Concepciones alternativas que ayuda a corregir

La simulación ataca sobre todo la idea de que flotar depende del peso o del tamaño del objeto. Cada fila indica la idea previa frecuente y cómo desmontarla con la simulación.

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Lo que pesa mucho se hunde y lo ligero flota» | Flotar depende de la densidad del cuerpo comparada con la del líquido | Valores libres con 140 kg y 150 L: P = 1372 N, ρ = 0,93 kg/L y flota. Luego 60 kg y 50 L: P = 588 N, ρ = 1,20 kg/L y se hunde |
| «Los objetos grandes flotan y los pequeños se hunden» | Con el mismo tamaño unos flotan y otros no | Materiales reales en agua dulce: todos los bloques miden 100 L. La madera flota y el aluminio se hunde |
| «Si un objeto se hunde, el agua no lo empuja» | Todo cuerpo sumergido recibe empuje, flote o no | Materiales reales, hierro en agua dulce: el bloque se hunde con «Empuje» 980 N frente a «Peso» 7713 N |
| «Cuanto más hondo, más empuje» | El empuje depende del volumen sumergido, no de la profundidad | Valores libres con 150 kg y 100 L: mientras el bloque baja totalmente sumergido, «Empuje» se mantiene en 980 N. Con el bloque sujeto a distintas alturas, también |
| «Un cuerpo más pesado recibe más empuje» | Con el mismo volumen sumergido y el mismo líquido, el empuje es el mismo | Materiales reales en agua dulce: aluminio, plomo y oro reciben los tres 980 N |
| «Si flota, el empuje es mayor que el peso» | En un cuerpo que flota en reposo, E = P | Valores iniciales: «Peso» y «Empuje» valen 490 N y la fuerza neta es «P − E = 0 → quieto» |
| «Un objeto flota o se hunde por sí mismo, sea cual sea el líquido» | Depende de la densidad del líquido | Materiales reales: el plástico flota en agua dulce (0,95 < 1,000) y se hunde en aceite (0,95 > 0,920). El hierro flota en mercurio |
| «El hielo siempre flota» | Flota en agua porque es menos denso que ella, no porque sea hielo | Materiales reales: el hielo (0,917) se hunde en gasolina (0,740) y en etanol (0,789) |

## Simplificaciones que conviene conocer

La simulación prioriza la comparación entre peso y empuje y para ello simplifica el movimiento, el depósito y algunas fuerzas. Conviene conocer estas licencias para no reforzar ideas incorrectas sin querer.

1. **La normal solo aparece en el fondo.** El fondo es la única superficie de apoyo (y la mesa, cuando Arquímedes sale del agua): no hay paredes laterales ni tapa que empujen. Con el bloque en el fondo la normal es N = P − E y la fuerza neta, 0.
2. **«NI FLOTA NI SE HUNDE» exige densidades iguales.** Solo aparece si la del bloque y la del líquido coinciden (con una tolerancia de 0,001 kg/L). Es un caso límite: el bloque se queda quieto donde esté. Cualquier diferencia apreciable lo hace subir o bajar.
3. **El nivel sube de verdad en 3D.** El nivel del líquido sube según el volumen apartado repartido sobre la base del depósito (12 · 6,5 dm). Los bloques son cubos macizos y su lado crece con la raíz cúbica del volumen: con 100 L miden unos 4,6 dm.
4. **Las presiones son una explicación, no una medida.** En «¿De dónde sale el empuje?» las fuerzas de arriba y de abajo se calculan con la profundidad de cada cara y el empuje sale de su diferencia. En el panel, el empuje se calcula directamente como E = ρlíquido · g · Vsum. Los dos caminos dan el mismo valor. Los lados se anulan por simetría y no se calculan.
5. **Unidades prácticas, no SI.** Las densidades van en kg/L y los volúmenes en L; así L · kg/L · 9,8 da newtons directamente. Se usa g = 9,8 N/kg. Los litros se redondean a unidades desde 10 L (91,7 L se lee 92 L) y las cifras de cinco dígitos llevan un espacio (11 113 N). Desde 3.º ESO conviene pasar a kg/m³ y m³.
6. **Rangos limitados.** Con los deslizadores la densidad del bloque solo va de 0,07 a 4,00 kg/L y la del líquido va de 0,01 en 0,01: no se puede poner 1,025, sino 1,02 o 1,03. Para densidades mayores hay que usar Materiales reales, donde el volumen es siempre 100 L y la masa llega a 1930 kg con el oro.
7. **Movimiento solo cualitativo.** La caída va a cámara lenta y el líquido frena el bloque con un rozamiento inventado. El bloque oscila un poco y se para de forma orientativa. No sirve para medir tiempos ni aceleraciones. Hasta que se para, los valores de «Empuje» y «Fuerza neta» cambian: conviene esperar al sello.
8. **Bloque ideal.** El bloque es siempre un cubo que no gira ni vuelca. No se trata la estabilidad de los barcos ni la forma del casco. Las ondas y las burbujas que suben cuando el bloque se hunde son solo decorativas.
9. **Arquímedes es un cuerpo de juguete.** Se dibuja como una caja de flotación de 70 L con 0,98 kg/L. Lo que rebosa (unos 69–70 L) es algo mayor que el volumen que acaba bajo el agua (68,6 L) porque el cuerpo oscila al entrar. Con otros líquidos se comporta como cualquier bloque.
10. **Densidades fijas.** Cada material y cada líquido tiene un valor único, sin efecto de la temperatura.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/arquimedes/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada, así que funciona en el aula de informática, con tabletas o como tarea en casa. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º ESO | Antes de empezar, actividades 1 a 6, Aplica lo aprendido, Revisa tus ideas y Autoevaluación | Una sesión de 50–55 minutos, o dos si se hacen en clase los problemas |
| 3.º ESO | Actividades 1, 2 y 3, centradas en el peso, el empuje, la normal, la mano y la resultante | Una sesión |
| 1.º Bachillerato | Actividad 2 y Para ampliar, como repaso del equilibrio de traslación | 20–25 minutos |

La tabla de «Antes de empezar» recoge cinco de las ideas previas de la tabla de concepciones alternativas. Conviene no corregirla al principio: el alumnado vuelve a ella en «Revisa tus ideas». Con el bloque ya quieto, los valores coinciden con los de las soluciones; si todavía se mueve, difieren unos newtons.

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | Todas falsas. a) Depende de la densidad, no del peso (actividades 2 y 5). b) Todo cuerpo sumergido recibe empuje (actividades 3 y 5). c) El empuje depende del volumen sumergido, no de la profundidad (actividad 3). d) Si flota en reposo, E = P (actividad 1). e) Depende del líquido (actividades 4 y 6) |
| Actividad 1 | P = 490 N, E = 490 N, 50 L apartados, «FLOTA». Está quieto porque la fuerza neta es nula. 50 L de agua tienen 50 kg y pesan 490 N, igual que el empuje. Principio de Arquímedes: todo cuerpo sumergido en un fluido recibe un empuje vertical hacia arriba igual al peso del fluido que desaloja |
| Actividad 2 | 50 kg: 0,50 kg/L, 50 L, 490 N, flota. 80 kg: 0,80 kg/L, 80 L, 784 N, flota. 100 kg: 1,00 kg/L, 100 L, 980 N, «NI FLOTA NI SE HUNDE». 150 kg: 1,50 kg/L, 100 L, 980 N, se hunde («EN EL FONDO»). La fracción sumergida es ρbloque / ρlíquido. Con 150 kg el bloque ya está entero dentro y el empuje máximo es 980 N; en el fondo aparece «Normal (fondo)», N = 1470 − 980 = 490 N |
| Actividad 3 | Empuje mientras baja cubierto: 980 N. En el fondo: 980 N. Cara de arriba: unos 346 N hacia abajo. Cara de abajo: unos 1326 N hacia arriba. 1326 − 346 = 980 N. Con el bloque sujeto y cubierto, a cualquier altura: «Empuje» 980 N y «Mano (hacia arriba)» 490 N (1470 − 980). El empuje depende del volumen sumergido y del líquido, no de la profundidad: al bajar, las dos fuerzas de presión crecen igual y su diferencia no cambia |
| Actividad 4 | 1,00 kg/L: se hunde, 100 L, 980 N. 1,50 kg/L: «NI FLOTA NI SE HUNDE», 100 L, 1470 N. 2,00 kg/L: flota, 75 L, 1470 N. 3,00 kg/L: flota, 50 L, 1470 N. Cuanto más denso es el líquido, más pesa cada litro apartado y basta menos volumen para igualar el peso |
| Actividad 5 | Corcho 0,24 kg/L, P = E = 235 N, flota. Madera 0,60, P = E = 588 N, flota. Aluminio 2,70, P = 2646 N, E = 980 N, se hunde. Plomo 11,34, P = 11 113 N, E = 980 N. Oro 19,30, P = 18 914 N, E = 980 N. Flotan los menos densos que el agua. Los tres metales apartan los mismos 100 L de agua, así que reciben el mismo empuje |
| Actividad 6 | Hielo: flota con 92 L en agua dulce y 89 L en agua de mar (asoma más en el mar), y se hunde en gasolina. Plástico: flota en agua dulce con 95 L y se hunde en aceite. Hierro: se hunde en agua dulce y flota en mercurio con unos 58 L. Flotar depende de la densidad del cuerpo comparada con la del líquido |
| Aplica lo aprendido | 1) E = 40 L · 1,00 kg/L · 9,8 N/kg = 392 N. 2) V<sub>sum</sub> = 10 · 0,24 / 1,00 = 2,4 L; asoma el 76 %. 3) P = 29,4 N; E = 1,2 · 1,00 · 9,8 = 11,76 N; se hunde; P − E = 17,64 N. 4) V = 2 000 000 kg / 1,025 kg/L ≈ 1 951 000 L ≈ 1951 m³ |
| Para ampliar | 1) N = P − E = 1470 − 980 = 490 N. 2) Con 1,03 kg/L se hunde si m > 120 L · 1,03 kg/L = 123,6 kg, es decir, desde 124 kg (con 1,025 kg/L, desde 123 kg) |
