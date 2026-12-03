# Guía docente: simulación do principio de Arquímedes

## Ficha rápida

A simulación do principio de Arquímedes solta un bloque (ou o propio Arquímedes) nun depósito de vidro e calcula en cada instante o seu peso, o empuxe e a forza neta. Ao carón do depósito debuxa as forzas a escala e o líquido que desprazou o bloque. En Galicia o seu uso principal é en 4.º de ESO, onde o currículo sitúa as forzas nos fluídos, con aplicación en 2.º de ESO ao estudo das forzas e da súa resultante.

| Dato | Detalle |
| --- | --- |
| Ligazón | [jrgrijota.github.io/simulacion-arquimedes](https://jrgrijota.github.io/simulacion-arquimedes/) |
| Cursos | 4.º de ESO (uso principal), 2.º de ESO; uso puntual en 1.º de Bacharelato |
| Materia | Física e Química |
| Duración orientativa | 15–20 minutos de explicación coa simulación proxectada |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Densidade (ρ = m / V), peso (P = m · g), forza como magnitude con dirección e sentido |
| Accesibilidade | Catro temas en «⚙» (SimulaCiencia, Escuro, Claro e Alto contraste), pantalla completa, teclado (S para soltar outra vez, F para as forzas, frechas arriba e abaixo para suxeitar o bloque) e mensaxes que len os lectores de pantalla |

## Como funciona a simulación

A pantalla é unha escena con tres partes: á esquerda, o depósito de vidro co bloque e, debaixo, os mandos; no centro, o papel coas forzas a escala; á dereita, o panel de estado cos cálculos. Debaixo hai unha tira coa regra de densidades. Na cabeceira, o carril escolle entre «Valores libres», o modo inicial, e «Materiais reais». Xunto a el están «Soltar outra vez», o interruptor «Forzas», o botón «?», «★ Retos» e «⚙».

| Modo | Que controla o docente | Que mostra |
| --- | --- | --- |
| Valores libres | «Masa do bloque» (10–200 kg, inicial 50 kg), «Volume do bloque» (50–150 L, inicial 100 L) e «Densidade do líquido» (0,50–13,60 kg/L, en pasos de 0,01, inicial 1,00 kg/L) | Un cubo macizo que cae ao líquido. A súa densidade sae de m / V e vai de 0,07 a 4,00 kg/L. Cos valores iniciais o bloque flota |
| Materiais reais | Fila de bloques: «Cortiza» (0,24 kg/L), «Madeira» (0,60), «Xeo» (0,917), «Plástico» (0,95), «Aluminio» (2,70), «Ferro» (7,87), «Chumbo» (11,34), «Ouro» (19,30) e «Arquímedes» (0,98). «Líquido do depósito»: «Gasolina» (0,740), «Etanol» (0,789), «Aceite» (0,920), «Auga doce» (1,000), «Auga de mar» (1,025), «Glicerina» (1,261) e «Mercurio» (13,534 kg/L) | O mesmo, co aspecto de cada material e de cada líquido. Os bloques miden sempre 100 L e a masa sae de m = ρ · V. Comeza con madeira en auga doce. Ao cambiar de material o bloque solta de novo; ao cambiar de líquido, móvese desde onde está |
| «Arquímedes» (en Materiais reais) | «↑ Sacalo da auga» ou «↓ Metelo na auga», e «↺ Encher ata o bordo» | Unha figura de 70 L e 0,98 kg/L (68,6 kg) que salta a un depósito cheo ata o bordo. A auga que reborda é o volume do seu corpo que queda baixo a auga. Aquí «Soltar outra vez» substitúese por estes botóns |
| Interruptor «Forzas» (nos dous modos) | Aceso ao abrir; tamén coa tecla F | Aceso: o papel, as frechas e os newtons. Apagado: o depósito medra, desaparecen o papel e os newtons e o panel fala de densidades e de litros desprazados. Está pensado para 2.º de ESO e para comezar sen cálculos |

Cinco elementos sosteñen a explicación:

- **O panel de estado.** Un rótulo di que pasa («CAE», «MERGÚLLASE», «EMERXE», «FLOTA», «AFÚNDESE», «NO FONDO», «NIN FLOTA NIN SE AFUNDE», «SUXÉITASLO»; con Arquímedes, tamén «FÓRA» e «Á AUGA!») xunto á porcentaxe mergullada e unha explicación en linguaxe sinxela. Debaixo, «Peso», «Empuxe» (co seu cálculo, por exemplo E = Vsub · ρlíq · g = 50,0 · 1,000 · 9,8), «Normal (fondo)» ou «Man» cando existen e «Forza neta» co seu comentario («P − E = 0 → quieto»). Cando o bloque queda quieto aparece un selo no depósito: «FLOTA!», «AFÚNDESE!» ou «NIN FLOTA NIN SE AFUNDE!».
- **O papel.** Coa lapela «Forzas» vense, a escala, as frechas de peso (vermella), empuxe (azul) e normal (violeta) «sobre o bloque» e, ao carón, «o líquido desprazado»: un bloque de líquido cos seus litros e o seu peso («50 L de líquido pesan 490 N»). Debaixo, «Empuxe = peso do líquido desprazado» e a forza neta. Coa lapela «De onde sae o empuxe?» vense as forzas do líquido sobre as caras do bloque: «arriba», «abaixo» e «lados: anúlanse».
- **A regra de densidades.** Unha escala de 0 a 20 kg/L, comprimida a partir de 2 (rótulo «escala comprimida»), cos oito materiais, a densidade do bloque nunha burbulla e a do líquido nunha marca. O que queda á esquerda do líquido flota (verde) e o que queda á dereita afúndese (laranxa).
- **O nivel do líquido.** O depósito mide 12 · 6,5 · 11 dm. Unha liña continua «con bloque» e outra descontinua «sen bloque» mostran canto sobe o nivel ao entrar o bloque: é o volume desprazado repartido sobre a base.
- **A man.** Pódese coller o bloque co rato, o dedo ou as frechas do teclado (co foco no bloque; o Espazo solta). Mentres se suxeita, o panel di «SUXÉITASLO» e engade «Man (cara arriba)» ou «Man (cara abaixo)» coa forza que fai falta. O botón «?» abre «Que di o principio de Arquímedes?», coas tres fórmulas (empuxe, peso e «Flota quieto») e cinco ideas clave.

A caída vai a cámara lenta para que se vexa. Con «Soltar outra vez» (ou a tecla S) o bloque volve caer desde arriba.

### Retos e álbum

O botón «★ Retos» abre cinco retos: facer que un bloque flote con máis da metade fóra do líquido; conseguir un bloque que nin flote nin se afunda; facer flotar un bloque de ferro; atopar un líquido no que o xeo se afunda; e mergullar un bloque que se afunde para ver se o empuxe cambia coa profundidade. Debaixo está o álbum «Álbum: algo que flote en…», con sete selos, un por líquido, que se gañan ao ver flotar quieto un bloque nese líquido. Hai ademais un selo secreto, «Eureka!», que o alumnado descobre ao probar o bloque «Arquímedes» (se non queres desvelalo, non o menciones). O conseguido gárdase só nese navegador, sen cookies, e «↺ Borrar o conseguido» baleira.

### Arquímedes e o rebordo

Con «Materiais reais» e «Arquímedes», o depósito comeza cheo ata o bordo e a figura salta á auga. Flota co 98 % do corpo mergullado (E = P = 672 N), e rebordan uns 69–70 L de auga doce, o volume do seu corpo baixo a auga (68,6 L). Con «↑ Sacalo da auga», o panel di cantos litros faltan para encher o depósito; «↺ Encher ata o bordo» énchelo de novo. En auga de mar rebordan uns 69 L e mergúllase o 96 %. En gasolina, que é menos densa ca el, afúndese e rebordan os seus 70 L enteiros.

## Uso en cada curso

En 4.º de ESO a simulación serve para presentar o principio de Arquímedes e calcular o empuxe; en 2.º de ESO, para traballar o empuxe como unha forza máis e a resultante de forzas opostas. Os contidos e os criterios de avaliación citados son os do currículo de Física e Química de Galicia (Decreto 156/2022, DOG do 26 de setembro de 2022), que organiza cada curso en bloques.

En Galicia as forzas e as leis de Newton estúdanse en 2.º de ESO e volven en 4.º; o currículo de 3.º non ten bloque de interacción. Por iso a secuencia sobre o empuxe como forza vai en 2.º. Non encaixa en 2.º de Bacharelato.

### 4.º de ESO: principio de Arquímedes e flotación

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Contidos.** Bloque 4: «Forzas e presión nos fluídos: efectos das forzas e da presión sobre os líquidos e os gases, estudando os principios fundamentais que as describen», «Principais forzas da contorna cotiá, recoñecemento do peso, a normal, o rozamento, a tensión ou o empuxe e o seu uso na explicación de fenómenos físicos en distintos escenarios» e «Carácter vectorial das forzas: uso da álxebra vectorial básica para a realización gráfica e numérica de operacións con forzas…». Bloque 1: «Diversas contornas e recursos de aprendizaxe científica, como os laboratorios ou as contornas virtuais».

**Criterios de avaliación.** CA4.1 (explicar fenómenos cotiáns relacionados coas forzas e os seus efectos), CA4.2 (resolver problemas sobre as forzas e os seus efectos) e CA4.4 (aplicar as leis e teorías máis importantes para validar hipóteses).

O currículo galego non nomea o principio de Arquímedes nin o de Pascal; son os «principios fundamentais» que describen as forzas nos fluídos.

**Obxectivos.** Enunciar o principio de Arquímedes. Calcular o empuxe con E = ρlíquido · g · Vsomerxido. Predicir se un corpo flota comparando a súa densidade coa do líquido. Explicar que fracción queda somerxida cando flota. Entender de onde sae o empuxe.

**Secuencia de explicación (15–20 min).**

1. Valores libres cos valores iniciais: 50 kg, 100 L e 1,00 kg/L. Preguntar por que o bloque se detén a media altura. Ler «50 % mergullado» e os 50 L de líquido desprazados. Eses 50 L de auga teñen 50 kg e pesan 490 N, igual ca o empuxe. Enunciar o principio co botón «?».
2. Mirar o papel: «Peso» e «Empuxe» valen 490 N, as frechas son iguais e a forza neta é «P − E = 0 → quieto». Flotar é equilibrio de forzas, non ausencia de peso.
3. Pedir unha predición e subir «Masa do bloque» a 80 kg. O bloque baixa ata desprazar 80 L e E = P = 784 N. Na regra, a burbulla do bloque (0,80) queda baixo o líquido (1,000): Vsub / V = ρbloque / ρlíq = 0,80 / 1,00 = 80 %.
4. Subir a masa a 150 kg (ρ = 1,50 kg/L). O bloque afúndese. Con todo o volume dentro, o empuxe alcanza o seu máximo: 100 · 1,00 · 9,8 = 980 N, menor ca P = 1470 N. Ao chegar ao fondo aparece «Normal (fondo)»: N = 1470 − 980 = 490 N. O rótulo pasa a «NO FONDO» e a forza neta é «P − E − N = 0 → quieto no fondo».
5. Abrir a lapela «De onde sae o empuxe?». Co bloque no fondo, o líquido empurra cara abaixo na cara de arriba con uns 346 N e cara arriba na de abaixo con uns 1326 N. A diferenza é o empuxe: 1326 − 346 = 980 N. Os lados anúlanse. Máis fondo, as dúas forzas medran igual e a diferenza non cambia.
6. Sen tocar a masa, levar «Densidade do líquido» a 2,00 kg/L. O bloque sobe e flota con 75 L desprazados: 75 · 2,00 · 9,8 = 1470 N. O empuxe depende do líquido, non do bloque.
7. Pasar a «Materiais reais». O ferro afúndese en auga doce e flota en mercurio con uns 58 L desprazados (7,87 / 13,534). Pechar co xeo: 92 L mergullados en auga doce e 89 L en auga de mar (o panel arredonda os litros a unidades desde 10 L). Relacionalo cos icebergs e coa liña de flotación dos barcos.

### 2.º de ESO: o empuxe como forza e a resultante

*13–14 anos · 8th grade nos EUA · Year 9 no Reino Unido*

**Contidos.** Bloque 4: «As forzas como axentes de cambio: efectos das forzas, tanto no estado de movemento ou de repouso dun corpo como na produción de deformacións» e «Aplicación das leis de Newton: observación de situacións cotiás ou de laboratorio que permiten entender como se comportan os sistemas materiais ante a acción das forzas…». Bloque 1: «A linguaxe científica: unidades do sistema internacional e os seus símbolos. Ferramentas matemáticas básicas en diferentes escenarios científicos e de aprendizaxe».

**Criterios de avaliación.** CA4.1 e CA4.2 (explicar e resolver problemas sobre movementos e sobre forzas e os seus efectos) e CA1.3 (uso de unidades de medida).

A esta idade convén manter o cálculo sinxelo (P = m · g e restas de dúas forzas) e deixar o principio de Arquímedes como idea cualitativa: o líquido empurra cara arriba.

**Obxectivos.** Recoñecer o empuxe como unha forza que exerce o líquido. Sumar dúas forzas de igual dirección e sentido contrario. Relacionar resultante nula con repouso e resultante non nula con cambio de velocidade. Expresar a densidade en kg/L e en kg/m³.

**Secuencia de explicación (15–20 min).**

1. Valores libres cos valores iniciais e «Forzas» aceso. Presentar as dúas forzas: peso cara abaixo e empuxe cara arriba. Co bloque quieto, «Peso» e «Empuxe» valen 490 N e a forza neta é 0 N.
2. Calcular o peso no encerado: P = m · g = 50 · 9,8 = 490 N. Comprobalo no panel («P = m · g = 50,0 · 9,8»).
3. Subir a masa a 150 kg. Mentres baixa, o panel di «AFÚNDESE» e a forza neta é «P − E: cara abaixo → mergúllase máis». Co bloque xa cuberto, Fn = 1470 − 980 = 490 N cara abaixo. Hai resultante e por iso cambia a velocidade.
4. Co bloque quieto no fondo, sinalar a terceira forza: o fondo empurra cara arriba con «Normal (fondo)» N = 490 N e a resultante volve ser 0 (P − E − N = 0). Coller o bloque co rato ou o dedo e subilo un pouco sen sacalo da auga: o panel mostra «Man (cara arriba)» 490 N, xusto o que falta, porque E = 980 N e P = 1470 N.
5. Baixar a masa a 30 kg. Ao soltar o bloque, o panel indica «E − P: cara arriba → sobe» e unha forza neta cara arriba de ata 980 − 294 = 686 N. Mentres sobe, o rótulo di «EMERXE»: o volume mergullado diminúe e o empuxe baixa ata igualar o peso.
6. O bloque queda flotando con 30 L desprazados e E = P = 294 N. Resultante nula de novo: primeira lei de Newton.
7. Con «Forzas» apagado, o panel mostra «Densidade do bloque» (0,30 kg/L). Cambio de unidades: 30 kg / 100 L = 0,30 kg/L = 300 kg/m³. Lembrar que 1 kg/L = 1 g/cm³ = 1000 kg/m³. Para introducir a densidade é mellor a simulación de densidade.

### 1.º de Bacharelato: repaso puntual

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

No bloque 6 aparecen «Predición, a partir da correspondente composición vectorial, do comportamento estático ou dinámico dunha partícula» e «Relación da mecánica vectorial aplicada sobre unha partícula ou un sólido ríxido co seu estado de repouso ou de movemento». A simulación serve para repasar o equilibrio de translación dun corpo que flota e para traballar o peso e a normal. Con 150 kg e 100 L o bloque repousa no fondo e o panel dá «Normal (fondo)»: N = P − E = 1470 − 980 = 490 N. Pódese pedir ao alumnado que a calcule con «Forzas» apagado e que a comprobe despois ao acendelo.

## Concepcións alternativas que axuda a corrixir

A simulación ataca sobre todo a idea de que flotar depende do peso ou do tamaño do obxecto. Cada fila indica a idea previa frecuente e como desmontala coa simulación.

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «O que pesa moito afúndese e o lixeiro flota» | Flotar depende da densidade do corpo comparada coa do líquido | Valores libres con 140 kg e 150 L: P = 1372 N, ρ = 0,93 kg/L e flota. Logo 60 kg e 50 L: P = 588 N, ρ = 1,20 kg/L e afúndese |
| «Os obxectos grandes flotan e os pequenos afúndense» | Co mesmo tamaño uns flotan e outros non | Materiais reais en auga doce: todos os bloques miden 100 L. A madeira flota e o aluminio afúndese |
| «Se un obxecto se afunde, a auga non o empurra» | Todo corpo mergullado recibe empuxe, flote ou non | Materiais reais, ferro en auga doce: o bloque afúndese con «Empuxe» 980 N fronte a «Peso» 7713 N |
| «Canto máis fondo, máis empuxe» | O empuxe depende do volume mergullado, non da profundidade | Valores libres con 150 kg e 100 L: mentres o bloque baixa totalmente mergullado, «Empuxe» mantense en 980 N. Co bloque suxeito a distintas alturas, tamén |
| «Un corpo máis pesado recibe máis empuxe» | Co mesmo volume mergullado e o mesmo líquido, o empuxe é o mesmo | Materiais reais en auga doce: aluminio, chumbo e ouro reciben os tres 980 N |
| «Se flota, o empuxe é maior ca o peso» | Nun corpo que flota en repouso, E = P | Valores iniciais: «Peso» e «Empuxe» valen 490 N e a forza neta é «P − E = 0 → quieto» |
| «Un obxecto flota ou afúndese por si mesmo, sexa cal for o líquido» | Depende da densidade do líquido | Materiais reais: o plástico flota en auga doce (0,95 < 1,000) e afúndese en aceite (0,95 > 0,920). O ferro flota en mercurio |
| «O xeo sempre flota» | Flota en auga porque é menos denso ca ela, non porque sexa xeo | Materiais reais: o xeo (0,917) afúndese en gasolina (0,740) e en etanol (0,789) |

## Simplificacións que convén coñecer

A simulación prioriza a comparación entre peso e empuxe e, para iso, simplifica o movemento, o depósito e algunhas forzas. Convén coñecer estas licenzas para non reforzar ideas incorrectas sen querer.

1. **A normal só aparece no fondo.** O fondo é a única superficie de apoio (e a mesa, cando Arquímedes sae da auga): non hai paredes laterais nin tapa que empurren. Co bloque no fondo a normal é N = P − E e a forza neta, 0.
2. **«NIN FLOTA NIN SE AFUNDE» esixe densidades iguais.** Só aparece se a do bloque e a do líquido coinciden (cunha tolerancia de 0,001 kg/L). É un caso límite: o bloque queda quieto onde estea. Calquera diferenza apreciable faino subir ou baixar.
3. **O nivel sobe de verdade, en 3D.** O nivel do líquido sobe segundo o volume desprazado repartido sobre a base do depósito (12 · 6,5 dm). Os bloques son cubos macizos e o seu lado medra coa raíz cúbica do volume: con 100 L miden uns 4,6 dm.
4. **As presións son unha explicación, non unha medida.** En «De onde sae o empuxe?» as forzas de arriba e de abaixo calcúlanse coa profundidade de cada cara e o empuxe sae da súa diferenza. No panel, o empuxe calcúlase directamente como E = ρlíquido · g · Vsub. Os dous camiños dan o mesmo valor. Os lados anúlanse por simetría e non se calculan.
5. **Unidades prácticas, non SI.** As densidades van en kg/L e os volumes en L; así L · kg/L · 9,8 dá newtons directamente. Úsase g = 9,8 N/kg. Os litros arredóndanse a unidades desde 10 L (91,7 L lese 92 L) e as cifras de cinco díxitos levan un espazo (11 113 N). Convén pasar a kg/m³ e m³ cando se traballen os cambios de unidades.
6. **Intervalos limitados.** Cos desprazadores a densidade do bloque só vai de 0,07 a 4,00 kg/L e a do líquido vai de 0,01 en 0,01: non se pode pór 1,025, senón 1,02 ou 1,03. Para densidades maiores hai que usar Materiais reais, onde o volume é sempre 100 L e a masa chega a 1930 kg co ouro.
7. **Movemento só cualitativo.** A caída vai a cámara lenta e o líquido frea o bloque cun rozamento inventado. O bloque oscila un pouco e párase de forma orientativa. Non serve para medir tempos nin aceleracións. Ata que se para, os valores de «Empuxe» e de «Forza neta» cambian: convén agardar o selo.
8. **Bloque ideal.** O bloque é sempre un cubo que non xira nin envorca. Non se trata a estabilidade dos barcos nin a forma do casco. As ondas e as burbullas que suben cando o bloque se afunde son só decorativas.
9. **Arquímedes é un corpo de xoguete.** Debúxase como unha caixa de flotación de 70 L con 0,98 kg/L. O que reborda (uns 69–70 L) é algo máis có volume que acaba baixo a auga (68,6 L) porque o corpo oscila ao entrar. Con outros líquidos compórtase como calquera bloque.
10. **Densidades fixas.** Cada material e cada líquido ten un valor único, sen efecto da temperatura.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/arquimedes/) segue o esquema predí, observa e explica. Cada actividade leva unha ligazón á simulación xa preparada, así que funciona na aula de informática, con tabletas ou como tarefa na casa. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º de ESO | Antes de comezar, actividades 1 a 6, Aplica o aprendido, Revisa as túas ideas e Autoavaliación | Unha sesión de 50–55 minutos, ou dúas se se fan na clase os problemas |
| 2.º de ESO | Actividades 1, 2 e 3, centradas no peso, o empuxe, a normal, a man e a resultante | Unha sesión |
| 1.º de Bacharelato | Actividade 2 e Para ampliar, como repaso do equilibrio de translación | 20–25 minutos |

A táboa de «Antes de comezar» recolle cinco das ideas previas da táboa de concepcións alternativas. Convén non corrixila ao principio: o alumnado volve a ela en «Revisa as túas ideas». Co bloque xa quieto, os valores coinciden cos das solucións; se aínda se move, difiren uns poucos newtons.

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | Todas falsas. a) Depende da densidade, non do peso (actividades 2 e 5). b) Todo corpo mergullado recibe empuxe (actividades 3 e 5). c) O empuxe depende do volume mergullado, non da profundidade (actividade 3). d) Se flota en repouso, E = P (actividade 1). e) Depende do líquido (actividades 4 e 6) |
| Actividade 1 | P = 490 N, E = 490 N, 50 L desprazados, «FLOTA». Está quieto porque a forza neta é nula. 50 L de auga teñen 50 kg e pesan 490 N, igual ca o empuxe. Principio de Arquímedes: todo corpo mergullado nun fluído recibe un empuxe vertical cara arriba igual ao peso do fluído que desaloxa |
| Actividade 2 | 50 kg: 0,50 kg/L, 50 L, 490 N, flota. 80 kg: 0,80 kg/L, 80 L, 784 N, flota. 100 kg: 1,00 kg/L, 100 L, 980 N, «NIN FLOTA NIN SE AFUNDE». 150 kg: 1,50 kg/L, 100 L, 980 N, afúndese («NO FONDO»). A fracción mergullada é ρbloque / ρlíquido. Con 150 kg o bloque xa está enteiro dentro e o empuxe máximo é 980 N; no fondo aparece «Normal (fondo)», N = 1470 − 980 = 490 N |
| Actividade 3 | Empuxe mentres baixa cuberto: 980 N. No fondo: 980 N. Cara de arriba: uns 346 N cara abaixo. Cara de abaixo: uns 1326 N cara arriba. 1326 − 346 = 980 N. Co bloque suxeito e cuberto, a calquera altura: «Empuxe» 980 N e «Man (cara arriba)» 490 N (1470 − 980). O empuxe depende do volume mergullado e do líquido, non da profundidade: ao baixar, as dúas forzas de presión medran igual e a súa diferenza non cambia |
| Actividade 4 | 1,00 kg/L: afúndese, 100 L, 980 N. 1,50 kg/L: «NIN FLOTA NIN SE AFUNDE», 100 L, 1470 N. 2,00 kg/L: flota, 75 L, 1470 N. 3,00 kg/L: flota, 50 L, 1470 N. Canto máis denso é o líquido, máis pesa cada litro desprazado e abonda menos volume para igualar o peso |
| Actividade 5 | Cortiza 0,24 kg/L, P = E = 235 N, flota. Madeira 0,60, P = E = 588 N, flota. Aluminio 2,70, P = 2646 N, E = 980 N, afúndese. Chumbo 11,34, P = 11 113 N, E = 980 N. Ouro 19,30, P = 18 914 N, E = 980 N. Flotan os menos densos ca a auga. Os tres metais desprazan os mesmos 100 L de auga, así que reciben o mesmo empuxe |
| Actividade 6 | Xeo: flota con 92 L en auga doce e 89 L en auga de mar (asoma máis no mar), e afúndese en gasolina. Plástico: flota en auga doce con 95 L e afúndese en aceite. Ferro: afúndese en auga doce e flota en mercurio con uns 58 L. Flotar depende da densidade do corpo comparada coa do líquido |
| Aplica o aprendido | 1) E = 40 L · 1,00 kg/L · 9,8 N/kg = 392 N. 2) V<sub>som</sub> = 10 · 0,24 / 1,00 = 2,4 L; asoma o 76 %. 3) P = 29,4 N; E = 1,2 · 1,00 · 9,8 = 11,76 N; afúndese; P − E = 17,64 N. 4) V = 2 000 000 kg / 1,025 kg/L ≈ 1 951 000 L ≈ 1951 m³ |
| Para ampliar | 1) N = P − E = 1470 − 980 = 490 N. 2) Con 1,03 kg/L afúndese se m > 120 L · 1,03 kg/L = 123,6 kg, é dicir, desde 124 kg (con 1,025 kg/L, desde 123 kg) |
