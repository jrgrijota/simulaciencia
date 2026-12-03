# Guía docente: simulación de circuítos eléctricos

## Ficha rápida

A simulación de circuítos eléctricos é unha escena cun taboleiro de madeira: unha fonte de alimentación, lámpadas (ou resistencias), amperímetros, un voltímetro e un interruptor de coitela, unidos con cables polos que se ven moverse os electróns. Mostra a tensión, a intensidade e a potencia de cada receptor e, ao lado, o cable «por dentro», unha gráfica ou unha táboa, selos e retos. Ten tres modos: lei de Ohm cun receptor e aparellos de medida, receptores en serie e receptores en paralelo. En Galicia o seu uso principal é en 3.º de ESO, onde o currículo sitúa os circuítos eléctricos, con uso puntual en 2.º e 4.º de ESO.

| Dato | Detalle |
| --- | --- |
| Ligazón | [jrgrijota.github.io/simulacion-circuitos](https://jrgrijota.github.io/simulacion-circuitos/) |
| Cursos | 3.º de ESO (uso principal); uso puntual en 2.º e 4.º de ESO e en 1.º de Bacharelato |
| Materia | Física e Química |
| Duración orientativa | 15–20 minutos de explicación coa simulación proxectada (dúas sesións en 3.º) |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada. En pantallas estreitas a escena pasa a unha soa columna (taboleiro, mandos, panel, cable por dentro e gráfica, de arriba abaixo); para explicar é mellor unha pantalla grande |
| Coñecementos previos | A materia está formada por átomos con electróns. Para a lei de Ohm, despexar nunha fórmula de tres magnitudes e ler unha gráfica |
| Accesibilidade | Catro temas na roda dentada «Axustes» (SimulaCiencia, Escuro, Claro e Alto contraste), pantalla completa, interruptor «Electróns» para ocultar a animación, teclado (barra espazadora, Intro, 1, 2, 3, R e Esc) e mensaxes que len os lectores de pantalla. As lámpadas e o interruptor do taboleiro tamén se poden manexar co teclado |

## Como funciona a simulación

A pantalla é unha escena con tres zonas. Á esquerda está o taboleiro cos aparellos e, debaixo, os mandos. Á dereita, de arriba abaixo, están o panel de estado, o modelo do cable por dentro e a gráfica (ou a táboa). Na cabeceira, o carril de modos «Lei de Ohm», «Serie» e «Paralelo», e xusto debaixo «Receptor» («Lámpadas» ou «Resistencias»), «Vista» («Montaxe» ou «Esquema»), unha frase que resume a idea do modo, «Ligazón para a aula» e «Reiniciar». Os cambios vense ao instante: non hai que premer nada para que o circuíto «funcione».

| Modo | Que controla o docente | Que mostra |
| --- | --- | --- |
| Lei de Ohm | «Tensión da fonte», de 0 a 12 V en pasos de 0,5 (comeza en 6,0 V). «Resistencia R», de 5 a 100 Ω en pasos de 5 (comeza en 20 Ω). «Anotar medida» e «Borrar medidas» | Fonte de alimentación, amperímetro en serie, unha lámpada (ou unha resistencia) co voltímetro conectado aos seus dous lados, e interruptor. No panel, V, I, R, V / I e P. Abaixo, a gráfica «Intensidade I (A)» fronte á tensión V ou a táboa «Medidas anotadas» |
| Serie | «Tensión» (0–12 V), «R₁», «R₂» e «R₃» (5–100 Ω; comezan en 10, 20 e 30 Ω), «Receptores» (2 ou 3; comeza en 3) e os botóns R₁, R₂ e R₃ de «Conectados» | Os receptores un detrás doutro, cun amperímetro á entrada («A₁ · entra») e outro á saída («A₂ · sae»). Xunto a cada receptor, a súa V, a súa I e a súa P. Abaixo, as barras «Tensións (V)» e «Intensidades (A)» ou a táboa «Receptores» |
| Paralelo | Os mesmos mandos ca en serie | Cada receptor na súa rama, entre o cable de arriba e o de abaixo, cos seus valores ao lado e un único amperímetro «A · total» na liña principal. As mesmas barras ou a mesma táboa |
| Nos tres modos | «Abrir interruptor» e «Pechar interruptor». Interruptor «Electróns» (activado ao empezar). «Receptor»: «Lámpadas» ou «Resistencias». «Vista»: «Montaxe» ou «Esquema» | As lámpadas brillan máis canta máis potencia teñen; as resistencias levan as súas bandas de cores e o rótulo «quéntase», coa súa potencia. «Esquema» debuxa o mesmo circuíto cos símbolos do libro |

O interruptor ábrese e péchase co seu botón, premendo a coitela no taboleiro ou coa barra espazadora. En «Serie» e «Paralelo», un receptor quítase e vólvese pór cos botóns R₁, R₂ e R₃ de «Conectados», premendo nel no taboleiro ou coas teclas 1, 2 e 3; no seu lugar quedan os dous bornes baleiros e o rótulo «R₂ quitada · 0 A». En «Lei de Ohm», Intro anota unha medida. A tecla R reinicia. Ao reiniciar consérvase o modo, pero volven os valores de partida, e ao cambiar de modo a tensión e as resistencias consérvanse.

### Cinco elementos sosteñen a explicación

- **O taboleiro.** A fonte de alimentación ten un mando de tensión e dous bornes: o vermello é o polo + e o negro o polo −. Os cables vermello e negro só son un convenio para non equivocarse de borne: por dentro son iguais. Os electróns son puntos azuis moi ampliados que percorren os cables de − a + (ao abrir o interruptor quedan quietos, non desaparecen). As frechas laranxas marcan o sentido convencional da corrente, de + a −. Na parte de abaixo do taboleiro hai unha lenda cos dous sentidos. Os aparellos de medida teñen pantalla coa súa lectura e o seu rótulo («amperímetro», «voltímetro»).
- **O panel de estado.** Un rótulo di o que pasa, unha frase explícao e debaixo van os datos co seu símbolo. En «Lei de Ohm»: «CIRCUÍTO PECHADO» («a lámpada brilla» ou «a resistencia quéntase»), «ACÉNDESE» durante uns segundos tras pechar, «CIRCUÍTO ABERTO», «SEN TENSIÓN» (con 0 V) e «UNHA RECTA». En «Serie»: «UN SÓ CAMIÑO», «ACÉNDENSE», «APÁGANSE TODAS» e «CIRCUÍTO ABERTO». En «Paralelo»: «EN PARALELO», «ACÉNDENSE», «AS DEMAIS SEGUEN», «SEN CAMIÑO» (todas quitadas) e «CIRCUÍTO ABERTO». Os datos son «tensión V», «intensidade I», «resistencia R», V / I, «potencia P» e o número de «medidas» (Lei de Ohm); en serie, «intensidade I», a suma V₁ + V₂ + V₃, «R equivalente», «entra (A₁)», «sae (A₂)» e «potencia total»; en paralelo, «V en cada unha», a suma I₁ + I₂ + I₃, «R equivalente», cada I e a «potencia total».
- **«Modelo: así imaxinamos o cable por dentro».** Un círculo punteado numerado «1» marca no taboleiro o anaco de cable que se amplía aquí: ións de cobre que «vibran no seu sitio» e electróns libres que «avanzan moi amodo». Debaixo, a «velocidade real» dos electróns nun cable de cobre de 1 mm² e cantos pasan «cada segundo»: con 0,300 A son uns 0,02 mm/s e 1,9 · 10¹⁸ electróns por segundo. Sen corrente pon «quietos: non hai corrente».
- **A gráfica e a táboa.** O carril «Gráfica» · «Táboa» elixe como ver os datos, e o botón ⤢ amplía cada gráfica sobre o taboleiro (✕ ou Esc para volver). En «Lei de Ohm», cada medida anotada é un punto da gráfica e a recta I = V / R de cada resistencia usada queda debuxada; un círculo marca o punto de funcionamento actual. A escala de intensidade cambia por tramos (ata 0,15, 0,3, 0,6, 1,2 ou 2,5 A) e sempre está rotulada. A táboa «Medidas anotadas» (N.º, R, V, I e V / I) garda ata 12 filas e no panel pequeno só caben as catro últimas: para velas todas, hai que ampliar con ⤢. En «Serie» e «Paralelo» as barras «Tensións (V)» e «Intensidades (A)» teñen unha barra por receptor e outra máis: «fonte» nas tensións e «total» nas intensidades. Cando a última é a suma das demais, debúxase apilada. Un receptor quitado deixa un oco punteado. A táboa «Receptores» dá R, V, I e P de cada un e, na última fila, «fonte» cos totais.
- **Selos e retos.** Catro selos saen sobre o taboleiro uns segundos: «UNHA RECTA!» (en «Lei de Ohm», ao anotar cinco medidas coa mesma R e cinco tensións distintas), «TODAS Á VEZ!» (en «Serie» ou «Paralelo», ao pechar o interruptor con dúas ou máis lámpadas), «APÁGANSE TODAS!» (ao quitar un receptor en serie) e «AS DEMAIS SEGUEN!» (ao quitar un en paralelo). Ademais, «★ Retos» abre cinco retos opcionais, que se gardan só nese navegador: «Exactamente 0,5 A» (en «Lei de Ohm», de dous xeitos distintos), «Dúas rectas» (cinco medidas cunha R e outras cinco con outra), «A de atrás brilla máis» (en «Serie», R₃ a que máis brilla), «Ao revés» (en «Paralelo», R₃ a que máis brilla) e «R equivalente de 10 Ω» (en «Paralelo», con dous receptores). Os dous retos con R₃ obrigan a cambiar a orde das resistencias; con 10, 20 e 30 Ω en serie R₃ xa brilla máis, así que hai que cambialas e volver ordenalas.

Ten ademais un panel de axuda («?», titulado «Que se ve?») coa idea de cada modo, as fórmulas e sete ideas que adoitan confundir, e «Ligazón para a aula»: copia unha ligazón que abre a simulación tal e como está nese momento (modo, tensión, resistencias, receptores quitados, interruptor e vista), para pegala na aula virtual ou nunha ficha.

### Valores de referencia

Con 6,0 V e receptores «Lámpadas». A escena mostra a R equivalente cun decimal e as intensidades con tres.

| Situación | R equivalente | Intensidade total | Potencia total |
| --- | --- | --- | --- |
| «Lei de Ohm», 20 Ω | 20 Ω | 0,300 A | 1,80 W |
| «Serie», 10, 20 e 30 Ω | 60 Ω | 0,100 A | 0,60 W |
| «Serie», 10, 20 e 30 Ω, sen R₂ | ∞ (cortado) | 0,000 A | 0,00 W |
| «Paralelo», 10, 20 e 30 Ω | 5,5 Ω (5,45 Ω) | 1,100 A | 6,60 W |
| «Paralelo», 10, 20 e 30 Ω, sen R₂ | 7,5 Ω | 0,800 A | 4,80 W |
| «Paralelo», 2 receptores de 10 e 20 Ω | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |
| «Serie», 3 lámpadas de 20 Ω | 60 Ω | 0,100 A | 0,60 W |
| «Paralelo», 3 lámpadas de 20 Ω | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |

## Uso en cada curso

En 3.º de ESO a simulación serve para presentar o circuíto eléctrico, os seus elementos e as magnitudes eléctricas cos seus aparellos de medida, e despois para traballar a lei de Ohm e a asociación de resistencias en serie e en paralelo. En 2.º de ESO, en 4.º de ESO e en 1.º de Bacharelato o seu uso é puntual. Os contidos e os criterios de avaliación citados son os do currículo de Física e Química de Galicia (Decreto 156/2022, DOG do 26 de setembro de 2022), que organiza cada curso en bloques.

En Galicia os circuítos eléctricos son contido de 3.º; en 2.º só aparecen os fenómenos eléctricos como experimentos sinxelos. Por iso as dúas secuencias van en 3.º, en dúas sesións.

### 3.º de ESO: o circuíto, as magnitudes eléctricas e a lei de Ohm

*14–15 anos · 9th grade nos EUA · Year 10 no Reino Unido*

**Contidos.** Bloque 3: «Natureza eléctrica da materia: electrización dos corpos», «Enerxía eléctrica: obtención. Circuítos eléctricos» e «O aforro enerxético e a conservación sostible do ambiente». Bloque 1: «A linguaxe científica: unidades do sistema internacional de unidades e os seus símbolos. Ferramentas matemáticas básicas en diferentes escenarios científicos e de aprendizaxe» e «Diversas contornas e recursos de aprendizaxe científica como os laboratorios ou as contornas virtuais».

**Criterios de avaliación.** CA3.1 (identificar e comprender fenómenos relacionados coa natureza eléctrica da materia e da enerxía), CA3.2 (resolver problemas sobre a natureza eléctrica da materia e da enerxía), CA3.4 (empregar as metodoloxías da ciencia na identificación e descrición destes fenómenos) e CA3.5 (interpretar e comunicar datos en diferentes formatos).

O currículo galego non nomea a lei de Ohm, a corrente continua nin a asociación de resistencias; son o contido habitual dos «circuítos eléctricos» de 3.º e dos problemas que pide o CA3.2.

**Obxectivos.** Recoñecer os elementos dun circuíto e os seus símbolos. Distinguir tensión, intensidade e resistencia, coas súas unidades. Saber como se conectan o amperímetro e o voltímetro. Explicar a corrente continua como un movemento de electróns nun só sentido. Comprobar experimentalmente a lei de Ohm e representala nunha gráfica. Calcular a resistencia equivalente de dúas ou tres resistencias en serie e en paralelo.

**Secuencia de explicación, 1.ª sesión: o circuíto e as magnitudes (15–20 min).**

1. Modo «Lei de Ohm» cos valores iniciais. Sinalar a fonte de alimentación (borne vermello +, borne negro −), o interruptor de coitela, os cables e a lámpada. Premer «Esquema» en «Vista» e debuxar no encerado os símbolos do libro; no da fonte, a placa longa é o polo +. Volver a «Montaxe».
2. Premer «Abrir interruptor». A lámpada apágase, o panel di «CIRCUÍTO ABERTO» e os electróns quedan quietos, pero seguen nos cables: non saen da fonte, xa estaban aí. O amperímetro marca 0,000 A. Premer «Pechar interruptor»: aparece «ACÉNDESE» e todos os electróns arrancan á vez.
3. Ler os aparellos. O amperímetro, en serie, mide a intensidade: 0,300 A. Explicar que a intensidade é a carga que pasa en cada segundo (I = q / t): 0,3 C cada segundo, 18 C nun minuto. O voltímetro, conectado aos dous lados da lámpada, mide a tensión: 6,00 V. Escribir as unidades: voltio (V), amperio (A) e ohmio (Ω).
4. Subir a «Tensión da fonte» a 12 V. A intensidade duplícase (0,600 A), os electróns van o dobre de rápido e a lámpada brilla máis. Baixala a 0 V: aparece «SEN TENSIÓN», a fonte non impulsa os electróns e non hai corrente.
5. Explicar a corrente continua: os electróns móvense sempre no mesmo sentido, de − a +. Por convenio, o sentido da corrente é o contrario, de + a −, como marcan as frechas laranxas. Mirar o modelo do cable por dentro: os electróns libres avanzan de verdade a uns 0,02 mm/s, moi amodo, e aínda así a lámpada acéndese ao instante porque todos arrancan á vez.
6. Pasar a «Serie» e logo a «Paralelo» e quitar en cada un a lámpada R₂ (botón R₂ de «Conectados» ou premendo na lámpada). En serie sae «APÁGANSE TODAS!» e apáganse todas; en paralelo, «AS DEMAIS SEGUEN!». Preguntar como estarán conectadas as luces da casa.

**Secuencia de explicación, 2.ª sesión: lei de Ohm e asociación de resistencias (15–20 min).**

1. Modo «Lei de Ohm» con R = 20 Ω. Formular a pregunta: como cambia a intensidade ao cambiar a tensión? Levar a «Tensión da fonte» a 2, 4, 6, 8, 10 e 12 V e premer «Anotar medida» en cada unha. Ao anotar a quinta medida sae o selo «UNHA RECTA!». Premer «Táboa» e ampliar con ⤢: dá 0,100, 0,200, 0,300, 0,400, 0,500 e 0,600 A, e a columna V / I vale sempre 20 Ω.
2. Volver a «Gráfica»: os puntos forman unha recta que pasa pola orixe. Tensión e intensidade son proporcionais e a constante é a resistencia: V = I · R.
3. Cambiar «Resistencia R» a 40 Ω e anotar 4, 8 e 12 V: 0,100, 0,200 e 0,300 A. A nova recta ten a metade de pendente (0,025 A/V fronte a 0,050 A/V): con máis resistencia pasa menos corrente para a mesma tensión. Con cinco medidas distintas a 40 Ω (por exemplo, ademais das tres, 2 e 6 V) cúmprese o reto «Dúas rectas».
4. Expor un problema: que resistencia fai pasar 0,240 A cunha fonte de 12 V? R = 12 / 0,24 = 50 Ω. Comprobalo co deslizador.
5. Modo «Serie» cos valores iniciais (6,0 V; 10, 20 e 30 Ω). A intensidade é a mesma nos tres, 0,100 A, e as tensións, 1,00, 2,00 e 3,00 V, suman os 6,0 V da fonte: a barra «fonte» está apilada. R equivalente = 10 + 20 + 30 = 60 Ω e I = 6 / 60 = 0,100 A. Quitar R₂: córtase o único camiño e non circula corrente por ningún; o panel di que entre os extremos do oco hai 6,0 V.
6. Modo «Paralelo» cos mesmos valores. Todos teñen 6,0 V e as intensidades, 0,600, 0,300 e 0,200 A, suman 1,100 A. 1 / R equivalente = 1/10 + 1/20 + 1/30, logo R equivalente = 5,45 Ω (a escena mostra 5,5 Ω), menor ca a máis pequena. Quitar R₂: as outras ramas non cambian e a intensidade total baixa a 0,800 A (R equivalente = 7,5 Ω).
7. Opcional, con «★ Retos»: «R equivalente de 10 Ω» en «Paralelo» con dous receptores (dous de 20 Ω, ou un de 15 Ω e outro de 30 Ω) e «Exactamente 0,5 A» en «Lei de Ohm».

### 2.º de ESO: uso puntual

*13–14 anos · 8th grade nos EUA · Year 9 no Reino Unido*

O bloque 4 inclúe «Fenómenos gravitatorios, eléctricos e magnéticos: experimentos sinxelos que evidencian a relación coas forzas da natureza», e o bloque 3, «Deseño e comprobación experimental de hipóteses relacionadas co uso doméstico e industrial da enerxía nas súas distintas formas e as transformacións entre elas». A simulación pode servir para mostrar, sen cálculos, que a fonte pon en movemento os electróns e que a lámpada transforma a enerxía eléctrica en luz e calor (pasos 1, 2 e 6 da primeira sesión de 3.º).

### 4.º de ESO: uso puntual

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

No bloque 3 aparece «A enerxía no noso mundo: estimación da enerxía consumida na vida cotiá mediante a procura de información contrastada, a experimentación e o razoamento científico…». A simulación dá a potencia de cada receptor (P = V · I) e serve para estimar a enerxía consumida con E = P · t. Por exemplo, a lámpada do modo «Lei de Ohm» con 6 V e 20 Ω consome 1,80 W; nunha hora son 1,80 W · 3600 s = 6480 J. Con tres lámpadas iguais de 20 Ω a 6 V, en paralelo cada unha consome 1,80 W e en serie só 0,20 W: nove veces menos, por iso en serie brillan moito menos. Non trata a enerxía en kWh nin o custo da factura.

### 1.º de Bacharelato: repaso puntual

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

O bloque 7 inclúe «Conceptos de traballo e potencia: elaboración de hipóteses sobre o balance enerxético de sistemas mecánicos ou eléctricos da contorna cotiá e o seu rendemento». A táboa «Receptores» permite comprobar que a potencia total é a suma das potencias de cada receptor, tanto en serie coma en paralelo, e repasar P = V · I = I² · R = V² / R.

## Concepcións alternativas que axuda a corrixir

A simulación ataca sobre todo a idea de que a corrente «se gasta» ao pasar polos receptores e a de que a fonte dá sempre a mesma corrente. Cada fila indica a idea previa frecuente e como desmontala coa simulación.

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «A corrente gástase nas lámpadas: á última chega menos» | En serie a intensidade é a mesma en todos os puntos do circuíto; o que se transforma é a enerxía | Modo «Serie»: A₁ e A₂ marcan o mesmo, 0,100 A, e a intensidade é 0,100 A nas tres lámpadas |
| «Os electróns saen da fonte e tardan en chegar á lámpada» | Os electróns xa están en todos os cables; ao pechar o interruptor póñense en movemento todos á vez | «Abrir interruptor» e «Pechar interruptor»: os electróns páranse e arrancan á vez en todo o circuíto; o selo «TODAS Á VEZ!» lémbrao en serie e en paralelo |
| «Os electróns corren polo cable» | Avanzan moi amodo, uns centésimos de milímetro por segundo; o sinal non é un electrón que viaxa | No modelo do cable por dentro, «velocidade real»: 0,02 mm/s con 0,300 A |
| «O cable está cargado» | O cobre ten tantas cargas positivas (os ións) como negativas (os electróns libres): é neutro | No modelo do cable vense ións e electróns; os electróns só se poñen en marcha |
| «A fonte dá sempre a mesma intensidade» | A fonte mantén a tensión; a intensidade depende da resistencia do circuíto | Con 6 V: 0,300 A cun receptor de 20 Ω, 0,100 A con tres en serie e 1,100 A con tres en paralelo |
| «Con máis lámpadas, máis resistencia» | En serie a resistencia equivalente aumenta; en paralelo diminúe | «Paralelo» con 2 receptores: 6,7 Ω e 0,900 A; con 3: 5,5 Ω e 1,100 A |
| «Se se funde unha lámpada apáganse todas» | Só en serie; en paralelo cada rama é independente | Quitar R₂ en «Serie» («APÁGANSE TODAS!») e en «Paralelo» («AS DEMAIS SEGUEN!») |
| «Tensión e intensidade son o mesmo» | Pode haber tensión sen corrente | «Lei de Ohm» co interruptor aberto: o amperímetro marca 0,000 A e o panel di que a fonte segue marcando 6,0 V |
| «A lámpada con máis resistencia brilla sempre menos» | En serie brilla máis a de maior resistencia (P = I² · R); en paralelo, a de menor | Valores iniciais: en serie brilla máis R₃ (0,30 W); en paralelo, R₁ (3,60 W). Son os retos «A de atrás brilla máis» e «Ao revés» |
| «Os electróns van de + a −, coma a corrente» | O sentido convencional é de + a −; os electróns van de − a + | As frechas laranxas e os electróns azuis van en sentidos opostos; a lenda do taboleiro dío |

## Simplificacións que convén coñecer

A simulación prioriza que se vexan as regras da serie e do paralelo e, para iso, trata todos os elementos como ideais. Convén coñecer estas licenzas para non reforzar ideas incorrectas sen querer.

1. **Fonte ideal.** Fai de pila e non ten resistencia interna: dá sempre a súa tensión, pase a corrente que pase. Con tres receptores de 5 Ω en paralelo a 12 V circulan 7,2 A, algo que unha fonte real non podería manter. Non se simulan curtocircuítos nin fusibles.
2. **Receptores óhmicos.** As lámpadas teñen unha resistencia constante («lámpada ideal»). Nunha lámpada real de filamento a resistencia crece moito ao quentarse, así que a súa gráfica I–V non é unha recta. A lei de Ohm cúmprese ben en resistencias a temperatura constante.
3. **Cables, interruptor e aparellos ideais.** Os cables e o interruptor non teñen resistencia; o amperímetro tampouco e o voltímetro non deixa pasar corrente. As cores vermella e negra dos cables non cambian nada.
4. **Electróns debuxados.** Son puntos moi ampliados. A súa velocidade no taboleiro é proporcional á intensidade (100 px/s por amperio) cun tope: se a maior intensidade do circuíto o supera, todas se reducen por igual, de modo que a corrente se conserva tamén nos nós. A velocidade real aparece á parte, no modelo do cable, calculada para un cable de cobre de 1 mm². No modelo do cable os electróns avanzan sempre amodo, sen escala.
5. **Brillo orientativo.** O brillo crece coa potencia pero satúrase (P / (P + 0,5 W)), para que se distingan tanto 0,1 W coma 3 W. Non é unha medida da luz emitida. A resistencia «quéntase» só de forma orientativa.
6. **Tensión nos ocos.** Cun único oco en serie (un receptor quitado ou o interruptor aberto), entre os seus extremos está toda a tensión da fonte; o panel dío con palabras. Con dous ocos á vez esa tensión non está definida nun circuíto ideal e a escena non a dá.
7. **Só corrente continua e valores a saltos.** Non hai corrente alterna, nin rede doméstica de 230 V, nin consumo en kWh. As resistencias van de 5 en 5 Ω, a tensión de 0,5 en 0,5 V e hai dous ou tres receptores como máximo. En «Lei de Ohm» só hai un receptor.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/circuitos/) segue o esquema predí, observa e explica. Cada actividade leva unha ligazón á simulación xa preparada, así que funciona na aula de informática, con tabletas ou como tarefa na casa. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 3.º de ESO | Ficha completa salvo Para ampliar | Dúas sesións, ou unha se os problemas se fan como tarefa |
| 2.º de ESO | Antes de comezar, actividades 1 e 6, e Revisa as túas ideas | Unha sesión |
| 4.º de ESO | Actividades 4 a 6 e Para ampliar, como repaso con potencia e enerxía | Unha sesión |

A táboa de «Antes de comezar» recolle seis ideas previas sobre a corrente eléctrica. Convén non corrixila ao principio: o alumnado volve a ela en «Revisa as túas ideas». Os valores da simulación son exactos, así que as solucións tamén; a escena arredonda a R equivalente a un decimal.

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | Todas falsas. a) En serie a intensidade é a mesma en todas as lámpadas (actividade 4). b) Os electróns xa están en todos os cables e póñense en marcha á vez (actividade 1). c) A intensidade depende da resistencia (actividade 3). d) En paralelo a resistencia equivalente diminúe (actividade 5). e) Só en serie; en paralelo as demais seguen acesas (actividades 4 e 5). f) Co interruptor aberto hai tensión, pero non corrente (actividade 1) |
| Actividade 1 | Fonte de alimentación: dá a enerxía que move os electróns; marca 6,0 V co interruptor pechado e aberto. Amperímetro: mide a intensidade, en serie; 0,300 A pechado e 0,000 A aberto. Voltímetro: mide a tensión da lámpada, conectado aos seus dous lados, en paralelo; 6,00 V pechado e 0,00 V aberto. Os electróns páranse, pero seguen nos cables. O amperímetro ten que deixar pasar por el toda a corrente; o voltímetro compara dous puntos do circuíto. Os electróns van de − a +; por convenio, a corrente vai de + a −. Os ións de cobre vibran no seu sitio e os electróns libres avanzan moi amodo: uns 0,02 mm/s, e aínda así a lámpada acéndese ao instante porque todos arrancan á vez |
| Actividade 2 | 0,100, 0,200, 0,300, 0,400, 0,500 e 0,600 A; V / I = 20 Ω sempre. A gráfica é unha recta que pasa pola orixe: V e I son directamente proporcionais. A constante é a resistencia: V = I · R. Ao anotar a quinta medida sae o selo «UNHA RECTA!» |
| Actividade 3 | 10 Ω: 0,600 A e 3,60 W. 20 Ω: 0,300 A e 1,80 W. 30 Ω: 0,200 A e 1,20 W. 60 Ω: 0,100 A e 0,60 W. Ao aumentar R, a intensidade e o brillo diminúen. A fonte mantén a tensión; a intensidade depende da resistencia: I = V / R. Reto «Exactamente 0,5 A»: por exemplo 20 Ω con 10 V e 10 Ω con 5 V (tamén valen 5 Ω con 2,5 V e 15 Ω con 7,5 V) |
| Actividade 4 | R₁: 10 Ω, 1,00 V, 0,100 A, 0,10 W. R₂: 20 Ω, 2,00 V, 0,100 A, 0,20 W. R₃: 30 Ω, 3,00 V, 0,100 A, 0,30 W. Total («fonte»): 60 Ω, 6,00 V, 0,100 A, 0,60 W. Ao quitar R₂ apáganse todas («APÁGANSE TODAS!»): córtase o único camiño e o panel di que entre os extremos do oco hai 6,0 V. A intensidade é a mesma en todas: a corrente non se gasta, o que se transforma é a enerxía. V = V₁ + V₂ + V₃ e R equivalente = R₁ + R₂ + R₃ |
| Actividade 5 | R₁: 10 Ω, 6,00 V, 0,600 A, 3,60 W. R₂: 20 Ω, 6,00 V, 0,300 A, 1,80 W. R₃: 30 Ω, 6,00 V, 0,200 A, 1,20 W. Total («fonte»): 5,5 Ω (5,45 Ω), 6,00 V, 1,100 A, 6,60 W. Ao quitar R₂ («AS DEMAIS SEGUEN!») as demais seguen igual e a intensidade total baixa a 0,800 A (7,5 Ω). Todas teñen a tensión da fonte; I = I₁ + I₂ + I₃. A R equivalente é menor ca a menor delas: cada rama nova é un camiño máis para a corrente |
| Actividade 6 | Serie: 2,00 V, 0,100 A e 0,20 W cada unha; total 0,100 A; ao quitar unha apáganse todas. Paralelo: 6,00 V, 0,300 A e 1,80 W cada unha; total 0,900 A; as demais seguen acesas. Nas casas conéctanse en paralelo: cada aparello recibe toda a tensión da rede e funciona aínda que se apague ou se estrague outro |
| Aplica o aprendido | 1) I = 9 V / 30 Ω = 0,300 A. 2) R = 12 V / 0,240 A = 50 Ω. 3) R = 15 + 45 = 60 Ω; I = 12 / 60 = 0,200 A; V₁ = 0,2 · 15 = 3 V e V₂ = 0,2 · 45 = 9 V (suman 12 V). 4) I₁ = 12 / 15 = 0,800 A; I₂ = 12 / 45 ≈ 0,267 A; I = 1,067 A; R = 12 / 1,067 ≈ 11,25 Ω (ou 1/R = 1/15 + 1/45); a escena arredóndaa a 11,3 Ω |
| Para ampliar | 1) E = 1,80 W · 3600 s = 6480 J. 2) Nove veces: en paralelo cada unha ten o triplo de tensión e o triplo de intensidade ca en serie (1,80 W fronte a 0,20 W). 3) En serie brilla máis R₃ (0,30 W), a de maior resistencia, porque P = I² · R coa mesma I; en paralelo brilla máis R₁ (3,60 W), a de menor resistencia, porque P = V² / R coa mesma V. Non é certo en serie. 4) Reto «R equivalente de 10 Ω»: dúas de 20 Ω, ou unha de 15 Ω e outra de 30 Ω (1 / R = 1/15 + 1/30 = 1/10) |
