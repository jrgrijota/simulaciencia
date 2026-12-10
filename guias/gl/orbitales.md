# Guía docente: visor «Orbitais atómicos»

## Ficha rápida

«Orbitais atómicos» é un visor de laboratorio para ver a forma, o tamaño e a estrutura interna dos orbitais. Na vista **Orbital** debuxa a solución exacta da ecuación de Schrödinger para un electrón e un núcleo de carga Z (H, He⁺, Li²⁺…), do 1s ao 6f, sen mallas nin debuxos feitos de antemán: a función calcúlase en cada píxel. Pódese ver como **isosuperficie** co signo de ψ en cor, como **densidade** ou como **puntos** que aparecen un a un en posicións sorteadas coa probabilidade real. Un **corte** abre o orbital para ver os seus nós, e as gráficas de probabilidade radial lense sobre o propio visor. Na vista **Átomo** escóllese un elemento do H ao Kr e vense os seus orbitais ocupados coa carga nuclear efectiva, para entender por que o 4s marca o tamaño do potasio. Ten dous niveis: **Bacharelato** e **Universidade**, que engade as fórmulas de R(r) e Y(θ, φ), a función radial e o raio medio. O seu uso principal é a Química de 2.º de Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [jrgrijota.github.io/simulacion-orbitales](https://jrgrijota.github.io/simulacion-orbitales/?lang=gl) |
| Cursos | Química de 2.º de Bacharelato (aplicación en Física e Química de 1.º de Bacharelato e nos primeiros cursos de universidade) |
| Materia | Química; Física e Química |
| Duración orientativa | 15–20 minutos de explicación co visor proxectado; a ficha de actividades dá para unha sesión |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada. «Modo proxección» dá todo o ancho ao visor e garda os mandos nun caixón «Controis» |
| Coñecementos previos | Modelo de Bohr e espectros, números cuánticos e configuración electrónica |
| Accesibilidade | O orbital xírase arrastrando ou coas frechas do teclado e achégase coa roda ou con + e −; todos os mandos se usan co teclado. Letra grande pensada para lerse desde o fondo da aula. O botón «Ligazón» copia un enderezo que abre o visor tal como está, para poñelo na ficha ou na aula virtual |

## Como funciona a simulación

Arriba escóllese a vista (**Orbital** ou **Átomo**) e o nivel (**Bacharelato** ou **Universidade**). Á esquerda van os mandos, no centro o visor e á dereita a explicación, as gráficas e os datos.

**Vista Orbital.** Catro mandos fixan o orbital: *n* (nivel, de 1 a 6), *l* (forma: s, p, d, f), *m* (orientación) e Z (carga nuclear, de 1 a 10). En Universidade os rótulos pasan a «principal», «secundario» e «real». Úsanse os orbitais reais que saen nos libros (pₓ, d_xy, d_z²…). Na orientación, o valor **«todos»** amosa á vez as 2l+1 orientacións do subnivel, coma se estivese cheo.

| Representación | Que mostra |
| --- | --- |
| Isosuperficie | A superficie que encerra unha porcentaxe da probabilidade de atopar o electrón (90 % por defecto; cámbiase de 10 a 99 %). Con «Fase», a cor é o signo de ψ: laranxa positivo e azul negativo. Non é a carga |
| Densidade | ψ² como unha nube: máis intensa onde é máis probable atopar o electrón |
| Puntos | Cada punto é unha posición sorteada con probabilidade ψ², como unha medida de onde está o electrón. Os puntos aparecen e apáganse; con «Acumular posicións» quédanse e un contador di cantos van. Non son unha traxectoria |

**Corte.** «Metade» quita a metade do orbital que mira á cámara polo plano xy, xz ou yz, e «Cuña» quita un cuarto. Sobre o plano debúxase ψ con curvas de nivel: as liñas escuras son nós. «Nós radiais» debuxa as esferas nas que ψ se anula.

**Panel dereito.** A gráfica de **probabilidade radial** (r²R² en Universidade) di a que distancia do núcleo é máis probable atopar o electrón. Ao pasar o dedo ou o rato pola gráfica, o raio márcase no visor. Debaixo van a enerxía Eₙ, os nós radiais e angulares (coa súa posición) e o raio máis probable en a₀ e en pm. En Universidade engádense as fórmulas de R(r) e de Y(θ, φ), a gráfica de R(r), o raio medio ⟨r⟩ e a dexeneración. ⤢ amplía cada gráfica.

**Vista Átomo.** Escóllese un elemento do H ao Kr. O panel esquerdo dá a súa configuración e a lista de orbitais ocupados coa súa carga nuclear efectiva Z_ef, calculada coas regras de Slater ou cos valores de Clementi-Raimondi. Ao escoller un subnivel vese o seu orbital no visor. A «Escala» compárao co tamaño do átomo (círculo do raio atómico) ou co mesmo orbital no hidróxeno. Á dereita, a **distribución radial do átomo** amosa un máximo por capa (K, L, M, N) e o subnivel escollido en cor.

**Para a clase.** «Fondo» branco para proxectar en aulas con moita luz. «Exportar» garda a vista en PNG ou as curvas radiais en CSV (con punto ou con coma decimal para Excel) e copia unha cita da ferramenta. **«Ligazón»** copia un enderezo que abre o visor como está. Tamén se escribe a man: `?n=2&l=1`, `?n=3&l=2&k=-1` (os cinco d á vez), `?rep=puntos&acum=1`, `?corte=mitad&plano=xz`, `?vista=atomo&el=K&sub=4s`, `?nivel=uni` ou `?fondo=blanco`.

## Uso en cada curso

En Galicia, o modelo mecanocuántico e o concepto de orbital son contidos da Química de 2.º de Bacharelato; en Física e Química de 1.º o visor serve para pasar da órbita de Bohr ao orbital. Os contidos e criterios citados son os do currículo de Galicia.

### 2.º de Bacharelato (Química): o modelo mecanocuántico do átomo

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Contidos.** Bloque 2, «Enlace químico e estrutura da materia», apartado «Principios cuánticos da estrutura atómica»: «Principio de incerteza de Heisenberg e dualidade onda-corpúsculo do electrón. Natureza probabilística do concepto de orbital», «Do modelo de Bohr aos modelos mecano-cuánticos: necesidade dunha estrutura electrónica en diferentes niveis» e «Números cuánticos e principio de exclusión de Pauli. Estrutura electrónica do átomo». Criterio CA2.3.

**Obxectivos.** Explicar que é un orbital como rexión de probabilidade e non como traxectoria. Relacionar n co tamaño e a enerxía, l coa forma e m coa orientación. Contar os nós radiais (n − l − 1) e angulares (l) dun orbital. Ler unha gráfica de probabilidade radial. Explicar o efecto da carga nuclear e da blindaxe no tamaño dos orbitais.

**Secuencia de explicación (15–20 min).**

1. Comezar co 1s en **Puntos** e sen dicir nada. Os puntos aparecen un a un: cada un é unha medida da posición do electrón. Preguntar onde caen máis. Premer «Acumular posicións» e ver como sae a nube. Un orbital é iso: onde é probable atopar o electrón.
2. Pasar a **Isosuperficie**: a esfera encerra o 90 % deses puntos. Mover «Probabilidade encerrada» a 99 %: crece, porque o orbital non ten bordo. Ler a gráfica radial: o máximo está en 1 a₀ = 52,9 pm, o raio de Bohr.
3. Subir *n* a 2 e 3 con *l* = 0. O orbital crece, a enerxía sobe cara a 0 (−13,6; −3,40; −1,51 eV) e aparecen nós radiais. Con «Corte · Metade» vense as capas de dentro do 3s, e con «Nós radiais», as súas esferas.
4. Con *n* = 2, pasar a *l* = 1: o 2p ten un plano nodal e dous lóbulos de signo contrario. Cambiar *m*: pₓ, p_y, p_z. Insistir en que a cor é o signo de ψ, non a carga.
5. Con *n* = 3, *l* = 2, percorrer os cinco d e poñer «todos». Despois pasar a **Densidade**: a suma dos cinco é esférica. Un subnivel cheo non ten dirección preferida.
6. Subir Z a 2 (He⁺): o 1s encolle á metade e a enerxía multiplícase por catro (−54,4 eV). O núcleo atrae máis.
7. Pechar coa vista **Átomo** no potasio: o 4s, cunha Z_ef baixa, esténdese moito máis cós orbitais internos e marca o tamaño do átomo. Con «Escala · H» compárase co 4s do hidróxeno.

### 1.º de Bacharelato (Física e Química): do modelo de Bohr ao orbital

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Contidos.** Bloque 2, «Enlace químico e estrutura da materia»: «Estrutura electrónica dos átomos tras a análise da súa interacción coa radiación electromagnética: explicación da posición dun elemento na táboa periódica e da similitude nas propiedades dos elementos químicos de cada grupo.» Criterio CA2.1.

En 1.º abonda coa vista Orbital en Bacharelato e as representacións Puntos e Isosuperficie. Serve para pasar da órbita de Bohr ao orbital: o raio de Bohr do hidróxeno sae como o raio máis probable do 1s, pero o electrón non está nunha circunferencia. E para darlles forma ás letras s, p e d da configuración electrónica: cantas orientacións ten cada subnivel e por iso cantos electróns caben (2, 6 e 10).

### Universidade: química xeral e química física

No nivel Universidade pódense comprobar as fórmulas de R(r) e Y(θ, φ) coa gráfica, comparar o raio máis probable co raio medio ⟨r⟩ (no 1s, 1 a₀ e 1,5 a₀), localizar os conos nodais do 3d_z² (54,7° e 125,3°) e exportar as curvas en CSV para traballalas nunha folla de cálculo. A vista Átomo permite discutir o modelo de orbitais de Slater e comparar as súas Z_ef coas de Clementi-Raimondi.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «O electrón dá voltas pola superficie do orbital» | O orbital di onde é probable atopar o electrón; non hai traxectoria | **Puntos**: cada punto é unha posición medida, sen camiño entre un e outro |
| «O orbital ten un bordo: fóra non hai electrón» | A probabilidade baixa pouco a pouco e non chega a cero; a superficie debúxase nunha porcentaxe escollida | Mover «Probabilidade encerrada» de 90 a 99 %: a superficie crece |
| «As dúas cores dun orbital p son cargas + e −» | A cor é o signo de ψ (a fase); a probabilidade ψ² é positiva nos dous lóbulos | Pasar de Isosuperficie a Densidade: os dous lóbulos son iguais |
| «O electrón dun orbital p salta dun lóbulo a outro pasando polo núcleo» | No plano nodal a probabilidade é cero, pero o electrón non é unha boliña que viaxa | **Puntos** no 2p: non hai puntos no plano nodal e aparecen nos dous lóbulos |
| «O raio de Bohr é a distancia fixa do electrón ao núcleo» | É a distancia máis probable no 1s; o electrón pode estar máis preto ou máis lonxe | Gráfica radial do 1s: máximo en 1 a₀ e curva ancha |
| «O 2s é un 1s máis grande» | O 2s ten un nó radial e unha parte interna de signo contrario | «Corte · Metade» e «Nós radiais» no 2s |
| «Un subnivel d cheo ten forma de flor» | A suma das cinco orientacións é esférica | m «todos» en Densidade |
| «Os orbitais dun átomo pesado son coma os do hidróxeno» | O núcleo atrae máis e os electróns internos blindan: cada orbital ten o seu tamaño | Vista Átomo, «Escala · H», e a lista de Z_ef |

## Simplificacións que convén coñecer

1. **Un electrón, sen relatividade.** A vista Orbital é a solución exacta dun electrón e un núcleo fixo de carga Z, sen spin-órbita nin correccións relativistas. Por iso a enerxía só depende de *n*.
2. **Orbitais reais, non complexos.** Debúxanse as combinacións reais (pₓ, d_xy…) dos harmónicos esféricos con +m e −m. Os orbitais con m definido (complexos) non teñen eses lóbulos: veranse nunha versión posterior.
3. **A vista Átomo é aproximada.** Cada electrón descríbese cun orbital de tipo Slater: a parte angular do hidróxeno e unha parte radial cunha carga efectiva. Reproduce ben o tamaño e as capas, pero un orbital de Slater non ten nós radiais. O panel márcao como «aproximado».
4. **Dous xogos de Z_ef.** As regras de Slater son empíricas e sinxelas; os valores de Clementi-Raimondi saen de cálculos máis precisos. O raio atómico que se debuxa é o calculado por Clementi, Raimondi e Reinhardt, que non coincide cos raios de enlace das táboas.
5. **Isosuperficie dunha porcentaxe.** O 90 % é unha convención. Con outro valor o orbital vese máis grande ou máis pequeno, pero a súa forma é a mesma.
6. **Puntos con vida limitada.** Se non se acumulan, cada punto dura uns segundos para que a nube non se sature. Son posicións sorteadas dunha en unha, non unha película do electrón.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/orbitales/) segue o esquema predí, observa e explica. Cada actividade ten unha ligazón ao visor xa preparado, así que funciona na aula de informática, con tabletas ou como tarefa na casa. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º de Bacharelato (Química) | Actividades 1 a 6 e Aplica o aprendido | Unha sesión de 50–55 minutos |
| 1.º de Bacharelato (Física e Química) | Actividades 1, 2 e 4, e Aplica o aprendido (1 e 2) | Media sesión |

A táboa de «Antes de comezar» recolle seis ideas previas. Convén non corrixila ao principio: o alumnado volve a ela en «Revisa as túas ideas».

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: non hai traxectoria; cada punto é unha posición medida (actividade 1). b) Falsa: a superficie encerra unha porcentaxe e fóra a probabilidade non é cero (actividade 1). c) Falsa: a cor é o signo de ψ (actividade 3). d) Falsa: é a distancia máis probable, non a única (actividade 2). e) Falsa: o 2s ten un nó radial e unha parte interna (actividade 2). f) Falsa: con máis carga nuclear o orbital encolle (actividade 5) |
| Actividade 1 | Os puntos aparecen ao chou, máis xuntos preto do núcleo, sen camiño entre un e outro. Ao acumulalos sae unha nube esférica, densa no centro. A superficie do 90 % crece ao pasar a 99 %: o orbital non ten bordo, a superficie é unha elección |
| Actividade 2 | 1s: máximo en 1,00 a₀ (52,9 pm), sen nós, −13,6 eV. 2s: máximo en 5,24 a₀, un nó radial en 2,00 a₀, −3,40 eV. 3s: máximo en 13,1 a₀, dous nós (1,90 e 7,10 a₀), −1,51 eV. Ao subir n o orbital crece, a enerxía achégase a 0 e hai n − 1 nós radiais. O máximo do 1s coincide co raio de Bohr, pero a curva é ancha |
| Actividade 3 | 2p: un plano nodal e dous lóbulos de signo contrario; 0 nós radiais e 1 angular (total 1). 3p: 1 radial e 1 angular (total 2). 3d: dous planos (ou dous conos no 3d_z²); 0 radiais e 2 angulares (total 2). Nós radiais n − l − 1 e angulares l; en total n − 1. En Densidade os dous lóbulos do p son iguais: a cor era o signo de ψ, non unha carga |
| Actividade 4 | Tres orientacións p, cinco d e sete f (2l + 1). Con «todos» en Densidade a suma é esférica. Por iso caben 6, 10 e 14 electróns: dous por orbital (Pauli) |
| Actividade 5 | H: 1 a₀ e −13,6 eV. He⁺: 0,500 a₀ e −54,4 eV. Li²⁺: 0,333 a₀ e −122 eV. O raio divídese por Z e a enerxía multiplícase por Z²: o núcleo atrae máis o electrón |
| Actividade 6 | No potasio o 4s ten Z_ef = 2,20 (Slater) e o 1s, 18,7: os electróns internos blindan o núcleo. A distribución radial ten catro máximos, un por capa (K, L, M, N). O 4s chega moito máis lonxe ca o resto e marca o tamaño do átomo (raio calculado 243 pm). No hidróxeno o 4s tería o máximo en 24,6 a₀ (1303 pm); no potasio está en 6,22 a₀ con Slater e en 4,58 a₀ con Clementi-Raimondi |
| Aplica o aprendido | 1) 4f: n = 4, l = 3; 0 nós radiais e 3 angulares; 7 orientacións. 2) 3p: 1 nó radial e 1 angular; −1,51 eV no hidróxeno. 3) O 2s do Li²⁺ (Z = 3): raio máis probable 5,24/3 ≈ 1,75 a₀ e enerxía −3,40 · 9 ≈ −30,6 eV. 4) Porque os electróns internos blindan: o electrón 3s do sodio sente unha carga efectiva de 2,20, non de 11 |
