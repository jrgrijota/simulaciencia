# Guía docente: simulación de espectros atómicos

## Ficha rápida

La simulación muestra que un átomo solo absorbe y emite fotones de energías concretas, al recibir luz o choques de electrones, y construye su espectro. Su uso principal es 1.º Bachillerato, con aplicaciones en 4.º ESO y 2.º Bachillerato Química.

| Dato | Detalle |
| --- | --- |
| Enlace | [jrgrijota.github.io/simulacion-espectros](https://jrgrijota.github.io/simulacion-espectros/) |
| Cursos | 1.º Bachillerato (uso principal), 4.º ESO, 2.º Bachillerato Química; repaso puntual en 2.º Bachillerato Física |
| Materia | Física y Química |
| Duración orientativa | 15–20 minutos de explicación con la simulación proyectada |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Idea de átomo con electrones en niveles, espectro visible y colores; en Bachillerato, E = h·f y el electronvoltio |
| Accesibilidad | Cuatro temas en «Ajustes» (SimulaCiencia, Oscuro, Claro y Alto contraste), pantalla completa, teclado (barra espaciadora para pausar, L para limpiar, D para disparar) y mensajes que leen los lectores de pantalla |
| Aula virtual | Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/) |
| Versión anterior | La versión clásica sigue disponible desde el aviso «Versión renovada · abrir la anterior» hasta el 1 de marzo de 2027; las fichas de actividades usan la escena nueva |

## Cómo funciona la simulación

La pantalla es una escena con tres partes. A la izquierda, el experimento del modo elegido (lámpara, cañón de electrones o tubo de descarga, con su ampolla de gas y el prisma) y, debajo, sus mandos. En el centro, el modelo de Bohr: un átomo o, en el tubo, los átomos del gas. A la derecha, el panel de estado. Abajo, el espectroscopio. En la cabecera, el carril de modos «Fotones», «Colisión» y «Gas ionizado» (en pantallas estrechas, «Gas»); debajo, el carril «Elemento» con «Hidrógeno» (4 niveles), «Helio» (3), «Sodio» (3) y «Neón» (5) y los botones «⏸ Pausar» y «Limpiar». «Limpiar» borra los espectros y los contadores y deja el átomo en su nivel inferior; cambiar de modo o de elemento también lo hace.

| Modo | Qué controla el docente | Qué muestra |
| --- | --- | --- |
| Fotones | Fuente: «Luz blanca» (inicial) o «Un solo color». Con «Un solo color», «Longitud de onda» de 380 a 780 nm, en pasos de 2 nm (inicial 550 nm). Después, «Un fotón» o «Continua» (inicial). Con «Un fotón», «▸ Disparar» (también pulsando la lámpara o con la tecla D). Con «Continua», «Flujo de fotones»: «Lento» (inicial), «Pausado», «Medio», «Rápido» o «Máximo» | Una lámpara envía fotones al átomo. Con luz blanca llegan de cualquier longitud de onda entre 380 y 780 nm y se absorben los que caen a menos de 18 nm de una línea; con un solo color solo se absorbe el que coincide con el salto. Si se absorbe, la etiqueta dice «ABSORBE 656 nm» y el electrón sube de órbita; si no, «PASA DE LARGO» |
| Colisión | «Energía del electrón» de 0,5 a 6,0 eV, en pasos de 0,1 (inicial 3,0 eV). «Un electrón» (inicial) o «Haz continuo». Con «Un electrón», «▸ Disparar» (también pulsando el cañón o con D). Con «Haz continuo», «Frecuencia de disparo» de «Lenta» a «Máxima» (inicial «Media») | Un electrón del cañón choca con el átomo. Si lleva al menos la energía de un salto, «EXCITADO»: cede esa energía y sigue con la que le sobra. Si no, «CHOQUE SIN SALTO» y rebota. En «Niveles de energía», cada nivel marca «✓ llega» o «✗ no llega» |
| Gas ionizado | «Energía de los electrones» de 1 a 8 eV, en pasos de 0,2 (inicial 5,0 eV). «Cantidad de gas» de «Muy diluida» a «Muy densa» (de 4 a 20 átomos; inicial «Media», 10 átomos) | Un tubo de descarga por el que cruzan electrones. Excitan átomos, que brillan y emiten. La etiqueta dice «BRILLA» o, si la energía no llega al primer salto, «SIN LUZ». Un contador indica «Excitados: 4 de 10 · fotones: 12» y, sobre cada raya visible del espectroscopio, el número de fotones emitidos |

Cinco elementos sostienen la explicación:

- **El experimento.** Lámpara de luz blanca o de un solo color, cañón de electrones o tubo de descarga; después, una ampolla con el gas (que en la realidad sería invisible, y así lo rotula la escena) y un prisma que abre la luz en colores. Con un solo color, la lectura de la lámpara marca la longitud de onda; en el cañón y en el tubo, la lectura marca la energía de los electrones.
- **El modelo de Bohr.** Núcleo y órbitas rotuladas con el nombre de cada nivel (n=2, 3s, E₁…). El fotón se dibuja como un paquete de onda del color de su longitud de onda (gris si es infrarrojo), el electrón es azul y un círculo discontinuo rodea al que acaba de saltar.
- **El panel de estado.** Una etiqueta de color («ABSORBE 656 nm», «EMITE 1879 nm · IR», «EXCITADO», «PASA DE LARGO», «CHOQUE SIN SALTO», «EN REPOSO», «BRILLA», «SIN LUZ») y una o dos frases que lo explican con niveles y energías. Debajo, «Niveles de energía» («la altura es energía, no distancia»): cada nivel con su energía en eV, un punto para el electrón y una flecha con el «ΔE» y la «λ» del último salto. Al pie, «Absorbidos: 3 · emitidos: 2» o, en el gas, «Excitados: 4 de 10 · fotones: 12».
- **Ver saltos.** El botón, abajo a la derecha del panel, abre «Saltos del hidrógeno» (o del elemento elegido): una tabla con cada salto (n=2 ↔ n=3), su ΔE en eV, su longitud de onda y su tipo (visible, UV o IR), más una nota sobre el elemento.
- **El espectroscopio.** En «Fotones» tiene dos bandas: arriba, «absorción · de frente», la luz que atraviesa el gas, con rayas oscuras donde el átomo se ha quedado fotones; abajo, «emisión · de lado», la luz que el átomo emite en cualquier dirección, con rayas brillantes. En «Colisión» y «Gas ionizado» solo hay «emisión». A los lados, las cajas «UV» e «IR» (hasta 3000 nm) recogen las rayas que no se ven; en pantallas estrechas se escriben bajo la regla. Las rayas se apagan despacio (pierden la mitad de su brillo en unos 77 s), salvo en pausa.

El botón «?» abre «¿Por qué cada átomo tiene sus colores?», con las fórmulas E = h · f = h · c / λ, ΔE = E_sup − E_inf y E (eV) = 1240 / λ (nm) y las ideas clave (absorción, emisión, choques, el prisma y el modelo de Bohr). El engranaje de «Ajustes» da la pantalla completa y los cuatro temas.

### Sellos, retos y álbum de huellas

Tres sellos aparecen en la escena cuando ocurre algo que merece una pausa. Cada uno sale una sola vez por elemento y visita: al recargar la página vuelven a estar disponibles.

| Sello | Cuándo aparece | Qué muestra |
| --- | --- | --- |
| «¡COINCIDEN!» | En «Fotones» con luz blanca, un átomo emite una raya visible justo donde el espectroscopio tiene una raya oscura de absorción | El átomo absorbe y emite los mismos colores. De frente falta esa luz; de lado, sobra. Con el flujo «Máximo» sale casi siempre en 5–15 s |
| «¡SALTA!» | En «Colisión», un electrón excita el átomo y le sobran 0,3 eV o menos | Lo que cuesta el salto: a un electrón le basta tener al menos esa energía; un fotón tendría que traerla justa. Con hidrógeno sale a 2,0 eV; con sodio, a 2,1 eV |
| «¡HUELLA DEL HIDRÓGENO!» (o del helio, el sodio o el neón) | En «Gas ionizado», han salido ya todas las rayas visibles del elemento: 3 en el hidrógeno, 2 en el helio, 1 en el sodio y 4 en el neón | Cada elemento tiene su huella. A 5,0 eV tarda de 5 a 15 s en el hidrógeno, el helio y el sodio, y de 8 a 45 s en el neón |

El botón «★ Retos» despliega cinco retos con un anillo de progreso y un «Álbum de huellas». Lo conseguido se guarda solo en el navegador del equipo; «↺ Borrar lo conseguido» lo vacía, con confirmación.

| Reto | Cómo se consigue |
| --- | --- |
| «Con luz de un solo color, haz que el hidrógeno absorba sus tres rayas visibles» | Fotones, hidrógeno, «Un solo color»: 656, 486 y 434 nm, en cualquier orden |
| «Dispara 100 fotones seguidos de un color que el hidrógeno no absorba ninguna vez» | Fotones, hidrógeno, «Un solo color» y «Continua» con una longitud de onda que no coincida con ningún salto (por ejemplo, 550 nm). Si se cambia de longitud de onda o el átomo absorbe un fotón, la cuenta vuelve a 0 |
| «Enciende el sodio con el electrón de menos energía posible» | Colisión, sodio, 2,1 eV (el primer salto cuesta 2,10 eV) |
| «Consigue que el sodio emita una luz que no se ve (infrarrojo)» | El sodio emite 819 nm: en Colisión a partir de 3,7 eV o en Gas ionizado a partir de 3,8 eV |
| «Gas misterioso: acierta tres seguidos por su huella» | «? Probar un gas misterioso» pasa a Gas ionizado (con al menos 4 eV) y oculta el nombre del gas, el color del núcleo, la escalera de niveles y la tabla de saltos. El alumnado mira las rayas y pulsa el elemento que cree que es. Acertar sube la racha («Racha: 1 de 3»); fallar la deja en 0. «✕ Salir del reto» lo abandona |

El «Álbum de huellas» (botón «Ver el álbum») tiene una tira por elemento con sus 10 rayas visibles (3 del hidrógeno, 2 del helio, 1 del sodio y 4 del neón). Cada raya se pega la primera vez que un átomo la emite, en cualquier modo.

## Uso en cada curso

En 4.º ESO la simulación sirve para dar contenido al modelo de Bohr y a la luz como transporte de energía. En 1.º Bachillerato es la herramienta central para relacionar espectros y estructura electrónica. En 2.º Bachillerato Química apoya los postulados de Bohr y el espectro del hidrógeno. En 2.º y 3.º ESO no hay saberes donde encaje. Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid para Física y Química.

### 4.º ESO: niveles de energía y color de la luz

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** Bloque A: «Empleo de diversos entornos y recursos de aprendizaje científico, como el laboratorio o los entornos virtuales». Bloque B: «Modelos atómicos: desarrollo histórico de los principales modelos atómicos clásicos y cuánticos y descripción de las partículas subatómicas». Bloque E: «La luz y el sonido como ondas que transfieren energía».

**Objetivos.** Reconocer que el electrón solo ocupa niveles de energía concretos. Asociar absorber con subir de nivel y emitir con bajar. Relacionar el color de la luz con la energía del salto. Entender el espectro como huella de cada elemento.

**Secuencia de explicación (15–20 min).**

1. Fotones con hidrógeno. Pulsar «Un solo color» y «Un fotón» (la escena empieza con «Luz blanca» y «Continua») y dejar 550 nm. Disparar con «▸ Disparar» o pulsando la lámpara. El fotón pasa de largo: la etiqueta dice «PASA DE LARGO» y explica que lleva 2,25 eV y que ningún salto del átomo cuesta eso. Preguntar por qué el átomo no lo aprovecha.
2. Subir la longitud de onda a 656 nm y disparar. La etiqueta dice «ABSORBE 656 nm», explica que es el salto de n=2 a n=3 (1,89 eV) y el electrón sube a la órbita siguiente. En «Niveles de energía», una flecha marca «ΔE = 1,89 eV».
3. Esperar unos 3–5 s: la etiqueta dice «EMITE 656 nm» y el átomo emite un fotón en cualquier dirección. La línea roja aparece en «emisión · de lado» del espectroscopio. Concluir que el átomo devuelve la energía como luz del mismo color.
4. Repetir con 486 nm (2,55 eV) y 434 nm (2,86 eV), esperando a que el átomo baje antes de cada disparo (o con «Limpiar»). Señalar que la luz más azul o violeta corresponde a saltos mayores. A veces la bajada se hace en varios pasos: «EMITE 1879 nm · IR» y luego «EMITE 656 nm»; el fotón infrarrojo no se ve, pero se marca en la caja «IR».
5. Pasar a «Gas ionizado» a 5,0 eV. Aparecen las tres líneas visibles del hidrógeno y, en unos segundos, el sello «¡HUELLA DEL HIDRÓGENO!». Cambiar el elemento a sodio (línea amarilla de 589 nm, farolas antiguas) y a neón (rojos y naranjas de los letreros). Cada elemento da un espectro distinto.

### 1.º Bachillerato: espectros y estructura electrónica

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque A: «Estructura electrónica de los átomos tras el análisis de su interacción con la radiación electromagnética» y «Los espectros atómicos y la estructura electrónica de los átomos».

**Objetivos.** Calcular la energía de un fotón con E = h·c / λ. Relacionar cada línea con una diferencia de energía entre niveles. Distinguir la excitación por fotones (energía exacta) de la excitación por choque (energía mínima). Aplicar la conservación de la energía a las cascadas.

**Secuencia de explicación (15–20 min).**

1. Fotones con hidrógeno y «Un solo color» a 656 nm. Abrir «Ver saltos» y comprobar el ΔE de n=2 ↔ n=3. Calcular en la pizarra la energía de un fotón de 656 nm: E = 6,63·10⁻³⁴ · 3,00·10⁸ / 656·10⁻⁹ = 3,03·10⁻¹⁹ J = 1,89 eV. Comprobar que coincide con la tabla.
2. Poner 600 nm (con las flechas del teclado sobre el deslizador) y disparar: la etiqueta dice «PASA DE LARGO» y que lleva 2,07 eV, que no corresponde a ningún salto. Poner 486 nm: se absorbe y el electrón sube al nivel de 2,55 eV.
3. Observar la desexcitación desde 2,55 eV. Si baja en dos pasos, emite 1879 nm (0,66 eV) y 656 nm (1,89 eV). Sumar: 0,66 + 1,89 = 2,55 eV. La energía se conserva.
4. Modo «Colisión» con hidrógeno y «Un electrón». Con 1,5 eV sale «CHOQUE SIN SALTO»: no llega al primer salto (1,89 eV) y los tres niveles marcan «✗ no llega». Con 2,0 eV, «EXCITADO» y el sello «¡SALTA!»: cede 1,89 eV y sigue con 0,1 eV. Con 3,0 eV llega a los tres niveles, excita el de 2,86 eV y sigue con 0,1 eV. Comparar con el fotón, que necesita la energía justa.
5. «Gas ionizado» con sodio a 3,0 eV: solo aparece la línea de 589 nm (2,10 eV) y, al ser la única visible, el sello «¡HUELLA DEL SODIO!». A 3,6 eV todavía no hay más: hacen falta 3,62 eV. A 3,8 eV los choques llegan al nivel 3d y aparece también 819 nm en la caja «IR». Comprobar que 2,10 + 1,52 = 3,62 eV. No hay línea directa 3d → 3s: ese salto está prohibido y el átomo baja siempre por 3p.
6. Cerrar con el espectro de absorción. Volver a «Fotones» con hidrógeno, «Luz blanca», «Continua» y «Flujo de fotones» en «Máximo». El átomo retira del haz justo los fotones de 434, 486 y 656 nm: en pocos segundos aparecen rayas oscuras en esas posiciones en «absorción · de frente» y, justo debajo, las rayas brillantes de «emisión · de lado», con el sello «¡COINCIDEN!». Preguntar por qué de lado sobra la luz que de frente falta.

### 2.º Bachillerato Química: modelo de Bohr y espectro del hidrógeno

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque A: «El espectro de emisión del hidrógeno», «Relación entre el fenómeno de los espectros atómicos y la cuantización de la energía», «Modelo atómico de Bohr. Postulados. Energía de las órbitas del átomo de hidrógeno», «Interpretación de los espectros de emisión y absorción de los elementos» y «Aciertos y limitaciones del modelo atómico de Bohr».

**Objetivos.** Interpretar el espectro visible del hidrógeno como la serie de Balmer. Ligar los postulados de Bohr con lo que se ve. Mostrar la cuantización con umbrales de energía. Reconocer las limitaciones del modelo en átomos con varios electrones.

**Secuencia de explicación (15–20 min).**

1. Señalar los rótulos del hidrógeno: los niveles de la simulación son n = 2, 3, 4 y 5, con energías medidas desde n = 2. El fundamental, n = 1, queda fuera del modelo.
2. Comprobarlo con E_n = −13,6 / n² eV: E₃ − E₂ = 1,89 eV, E₄ − E₂ = 2,55 eV y E₅ − E₂ = 2,86 eV. Coinciden con «Niveles de energía». Con la fórmula de Balmer salen 656, 486 y 434 nm.
3. «Gas ionizado» con hidrógeno a 2,0 eV: solo aparece la línea de 656 nm. Subir a 2,6 eV: aparece también 486 nm. A 3,0 eV aparece 434 nm. Pulsar «Limpiar» antes de cada cambio y esperar unos 30 s: cada línea tiene un umbral, la energía está cuantizada.
4. Señalar las líneas IR de 1879 y 1278 nm en la caja «IR». Corresponden a saltos que acaban en n = 3, la serie de Paschen.
5. Volver a «Fotones» con «Luz blanca», «Continua» y «Máximo». Las rayas oscuras de «absorción · de frente» quedan justo encima de las líneas de «emisión · de lado» y aparece «¡COINCIDEN!»: las longitudes de onda absorbidas son las mismas que las emitidas. Relacionar los dos espectros del mismo elemento.
6. Cambiar a sodio. Las etiquetas 3s y 3p remiten a subniveles que Bohr no explica. Usarlo para presentar las limitaciones del modelo y la necesidad de los números cuánticos.

### 2.º Bachillerato Física: repaso puntual

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

No hay un saber específico de espectros más allá de una mención. La simulación puede apoyar el saber del bloque D «Otras limitaciones de la física clásica: radiación del cuerpo negro, efecto fotoeléctrico y espectros atómicos». Con hidrógeno, «Un solo color» a 550 nm y «Continua» al «Flujo de fotones» «Máximo», ningún fotón se absorbe (y se completa el reto de los 100 fotones). La analogía con el efecto fotoeléctrico es directa: importa la energía de cada fotón, no cuántos llegan.

## Concepciones alternativas que ayuda a corregir

La simulación ataca sobre todo la idea de que la energía de la luz es continua y depende solo de su intensidad. Cada fila indica la idea previa frecuente y cómo desmontarla con la simulación.

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Si llega mucha luz, el átomo acabará absorbiendo» | Cada fotón se absorbe solo si su energía coincide con un salto | Hidrógeno, «Un solo color» a 550 nm, «Continua» y «Flujo de fotones» «Máximo»: todos pasan de largo. A 656 nm, se absorben |
| «El electrón puede tener cualquier energía» | La energía del átomo está cuantizada | «Niveles de energía» con hidrógeno: solo 0; 1,89; 2,55 y 2,86 eV. A 600 nm el fotón pasa de largo |
| «La luz roja tiene más energía que la azul» | La energía del fotón crece al bajar λ | Hidrógeno: 656 nm corresponde a 1,89 eV y 434 nm a 2,86 eV. Verlo en «Ver saltos» |
| «El átomo devuelve el mismo fotón al instante, como un espejo» | Queda excitado un tiempo y emite en cualquier dirección, a veces en varios pasos | Hidrógeno a 486 nm: tras unos segundos puede emitir 1879 nm y luego 656 nm, en direcciones distintas |
| «Si un átomo absorbe un color, ya no puede emitirlo» o «absorbe unos colores y emite otros» | Absorbe y emite los mismos colores; de frente falta esa luz y de lado sobra | Hidrógeno, «Luz blanca», «Continua» y «Máximo»: rayas oscuras en «absorción · de frente» y brillantes en «emisión · de lado» en las mismas posiciones («¡COINCIDEN!») |
| «Un electrón necesita la energía justa, igual que un fotón» | Por choque basta con una energía igual o mayor que el salto; el electrón sigue con la que le sobra | Colisión con hidrógeno a 2,0 eV: «EXCITADO» y «¡SALTA!»; a 3,0 eV llega a tres niveles. A 1,5 eV, «CHOQUE SIN SALTO» |
| «La lámpara brilla porque el gas se calienta o arde» | Los choques de electrones excitan los átomos y estos emiten al desexcitarse | «Gas ionizado» con hidrógeno a 1,0 eV: «SIN LUZ», hay electrones pero ningún átomo se excita. Subir a 2,0 eV: «BRILLA» con la luz de 656 nm |
| «Todos los gases dan la misma luz» | Cada elemento tiene su espectro, como una huella | «Gas ionizado» a 5,0 eV: cambiar entre hidrógeno, helio, sodio y neón. Cada uno acaba con su sello «¡HUELLA DEL …!». Después, «? Probar un gas misterioso» |
| «Solo existe la luz que vemos» | Hay emisiones ultravioletas e infrarrojas | «Gas ionizado» con sodio a 3,8 eV: aparece 819 nm en la caja «IR». Con hidrógeno a 5,0 eV, 1879 y 1278 nm |

## Simplificaciones que conviene conocer

La simulación prioriza la idea «niveles discretos, saltos con energía concreta» y para ello simplifica los átomos y los tiempos. Conviene conocer estas licencias para no reforzar ideas incorrectas sin querer.

1. **El hidrógeno empieza en n = 2.** Los niveles son n = 2 a n = 5 y valen 0; 1,89; 2,55 y 2,86 eV, medidos desde n = 2: las líneas son las de Balmer. El fundamental, n = 1, queda fuera, y la nota de «Ver saltos» lo avisa. En 4.º ESO basta con hablar de «nivel inferior».
2. **Energías positivas y pocos niveles.** Todas las energías se miden desde el nivel inferior, con valor 0, y no hay energías negativas ni ionización. Cada átomo tiene entre 3 y 5 niveles. En 2.º Bachillerato conviene recordar que E_n = −13,6 / n² eV.
3. **El nivel inferior no siempre es el fundamental.** En helio y neón, el nivel E₁ ya es un estado excitado. Desde el fundamental real harían falta unos 20 eV. En sodio los niveles son 3s, 3p y 3d, con energías reales; el salto 3s ↔ 3d está prohibido y no aparece. Para Bachillerato, presentarlos como modelos de niveles, no como datos exactos.
4. **Margen de absorción.** Con «Luz blanca» se absorbe cualquier fotón a menos de 18 nm de una línea: con hidrógeno, 640 nm también se absorbe como si fuera 656 nm. Con «Un solo color» el margen es de solo 2 nm, así que hay que poner la longitud de onda exacta (el deslizador avanza de 2 en 2 nm). Las líneas reales son mucho más estrechas. Además, solo se absorben fotones visibles y solo desde el nivel inferior: un átomo ya excitado deja pasar los fotones hasta que baja.
5. **Cascada al azar y tiempos lentos.** El átomo pasa 1,3–2,7 s excitado y luego 2 s en cada nivel antes de emitir (en el tubo, 0,7–1,7 s excitado y 2 s por nivel; tras emitir, cada átomo descansa 2 s). El salto del electrón entre órbitas, en cambio, dura una décima de segundo. Desde cada nivel baja a cualquiera inferior con transición permitida, con igual probabilidad (en sodio, desde 3d solo a 3p). En la realidad la vida media ronda los nanosegundos y unas transiciones son mucho más probables que otras.
6. **Choques simplificados.** En «Colisión», el electrón excita el nivel más alto que alcanza, cede justo esa energía y sigue más despacio con la que le sobra; si no llega a ningún salto, rebota con la misma energía. Solo choca con el átomo si está libre, en su nivel inferior. En «Gas ionizado» cada choque posible excita con una probabilidad del 40 % y el electrón se frena, pero sigue hacia el ánodo. La «Energía de los electrones» es la de cada electrón, no la tensión real de una lámpara.
7. **Órbitas como planetas.** El electrón gira en órbitas circulares dibujadas sin escala (los radios del hidrógeno van de 68 a 168 unidades del dibujo). En Bohr los radios crecen con n². En 2.º Bachillerato conviene contrastarlo con la idea de orbital.
8. **Espectros que se borran solos.** Las rayas de los espectros y de las cajas UV e IR pierden la mitad de su brillo en unos 77 s; en pausa se congelan. El espectro de absorción solo aparece en «Fotones» y solo recoge rayas visibles. En «Gas ionizado», los contadores de fotones sobre cada raya no se apagan: solo se ponen a cero con «Limpiar» o al cambiar la «Cantidad de gas».
9. **Caja IR limitada a 3000 nm.** Las líneas de 4003 nm del hidrógeno y de 3444 y 6889 nm del neón se emiten pero no se dibujan. Solo aparecen en «Ver saltos».
10. **Sellos y retos.** Los sellos salen una vez por elemento y visita. Lo conseguido en los retos y el álbum se guarda en el navegador del equipo, así que en un ordenador compartido se mezcla el progreso de varios alumnos: «↺ Borrar lo conseguido» lo reinicia.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/espectros/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada, así que funciona en el aula de informática, con tabletas o como tarea en casa. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º ESO | Antes de empezar, actividades 1 a 4, preguntas 3 y 4 de Aplica lo aprendido, Revisa tus ideas y Autoevaluación | Una sesión |
| 1.º Bachillerato | Antes de empezar, actividades 1 a 6 (la 7 es opcional), Aplica lo aprendido, Revisa tus ideas y Autoevaluación | Una sesión de 50–55 minutos, o dos |
| 2.º Bachillerato Química | Actividades 3, 5 y 6 y Para ampliar | Una sesión |

La tabla de «Antes de empezar» recoge cinco ideas previas sobre la luz y los átomos. Conviene no corregirla al principio: el alumnado vuelve a ella en «Revisa tus ideas». La actividad 7 (el gas misterioso) sirve de cierre o de tarea para casa, tras la actividad 4. Algunas actividades llevan tiempos de espera (el átomo tarda unos 5 s en volver abajo y las rayas del gas, de 10 a 40 s en salir): conviene avisar al alumnado.

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | Todas falsas. a) Solo absorbe las longitudes de onda de sus saltos (actividad 1). b) Solo ocupa ciertos niveles (actividad 1). c) Importa la energía de cada fotón, no cuántos llegan (actividad 1). d) Cada elemento tiene su espectro (actividad 4). e) La azul transporta más (actividad 3) |
| Actividad 1 | 550 nm (verde): no, «PASA DE LARGO». 600 nm (naranja): no. 656 nm (rojo): sí, n = 2 → 3, 1,89 eV. 486 nm (azul verdoso): sí, n = 2 → 4, 2,55 eV. 434 nm (violeta): sí, n = 2 → 5, 2,86 eV. El electrón solo puede pasar a niveles concretos; el fotón tiene que llevar exactamente esa diferencia de energía |
| Actividad 2 | No: a los 3–5 s baja y emite un fotón. 656: emite 656 nm en cualquier dirección; línea roja en «emisión · de lado». 486: emite 486 nm o, en dos pasos, 1879 nm (IR, caja «IR») y 656 nm. 0,66 + 1,89 = 2,55 eV: se conserva la energía |
| Actividad 3 | 656 nm, rojo, n = 2 ↔ 3, 1,89 eV. 486 nm, azul verdoso, n = 2 ↔ 4, 2,55 eV. 434 nm, violeta, n = 2 ↔ 5, 2,86 eV. A menor longitud de onda, más energía, como dice E = h · c / λ |
| Actividad 4 | Hidrógeno: 656, 486 y 434 nm (rojo dominante). Helio: 588 y 447 nm (amarillo y azul). Sodio: 589 nm (amarillo). Neón: 703, 639, 585 y 454 nm (rojos y naranjas). Cada elemento tiene niveles distintos y emite líneas distintas: identificándolas se sabe qué elementos hay en la luz de una estrella |
| Actividad 5 | 1,5 eV: «CHOQUE SIN SALTO», ningún nivel («✗ no llega»), el electrón rebota con 1,5 eV. 2,0 eV: «EXCITADO» y «¡SALTA!»; alcanza el nivel de 1,89 eV y sigue con 0,1 eV. 3,0 eV: alcanza los niveles de 1,89, 2,55 y 2,86 eV, excita el más alto y sigue con 0,1 eV. El electrón no necesita la energía exacta: basta con que tenga al menos la del salto, y se lleva el resto |
| Actividad 6 | Rayas oscuras en 656, 486 y 434 nm, justo encima de las líneas brillantes; sello «¡COINCIDEN!». El átomo absorbe y emite en los mismos saltos entre los mismos niveles: de frente falta esa luz, y de lado sobra |
| Actividad 7 | Respuesta abierta. Pistas: 656, 486 y 434 nm, hidrógeno; 588 y 447 nm, helio; solo 589 nm, sodio; 703, 639, 585 y 454 nm, neón. Helio y sodio tienen una raya amarilla casi igual (588 y 589 nm): se distinguen por la de 447 nm del helio y por el infrarrojo (1851 nm en el helio, 819 nm en el sodio). No hace falta esperar a todas las rayas |
| Aplica lo aprendido | 1) E = 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / 656 · 10⁻⁹ = 3,03 · 10⁻¹⁹ J = 1,89 eV. 2) λ = h · c / E = 1,99 · 10⁻²⁵ / (2,10 · 1,60 · 10⁻¹⁹) ≈ 592 nm, amarillo: el sodio (589 nm). 3) El sodio emite casi solo en 589 nm (amarillo) y el neón tiene sus líneas visibles más intensas en el rojo y el naranja. 4) Su energía (2,07 eV) no coincide con ningún salto: da igual cuántos lleguen |
| Para ampliar | 1) E₃ − E₂ = 13,6 · (1/4 − 1/9) = 1,89 eV; E₄ − E₂ = 2,55 eV; E₅ − E₂ = 2,86 eV. Coinciden. 2) 656 nm aparece con 2,0 eV (el primer valor del deslizador por encima de 1,89 eV), 486 nm con 2,6 eV (2,55 eV) y 434 nm con 3,0 eV (2,86 eV): cada línea tiene un umbral porque la energía está cuantizada |
