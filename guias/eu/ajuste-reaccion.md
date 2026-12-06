# Irakaslearen gida: erreakzioen doikuntzaren simulazioa

## Laburpena

Simulazioak erreakzio kimikoak atomo eta molekulekin irudikatzen ditu: ekuazioak doitzen uzten du atomoak nola berrantolatzen diren ikusiz, Lavoisierren eta Prousten legeak balantza batekin eta matraze itxi batekin egiaztatzen eta erreaktibo mugatzailea eta errendimendua aurkitzen. Euskadin DBHko 3. eta 4. mailetako Fisika eta Kimikan erabiltzen da batez ere, eta Batxilergoko 1. mailan ere badu aplikaziorik.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-ajuste-reaccion](https://jrgrijota.github.io/simulacion-ajuste-reaccion/) |
| Mailak | DBHko 3. eta 4. mailak (erabilera nagusia), Batxilergoko 1. maila; noizbehinkako erabilera DBHko 1. eta 2. mailetan eta Batxilergoko 2. mailako Kimikan |
| Irakasgaia | Fisika eta Kimika |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Atomoak eta molekulak, formula kimiko errazak, erreaktiboak eta produktuak; DBHko 4. mailan eta Batxilergoko 1. mailan, masa molekularra eta mola |
| Irisgarritasuna | Lau gai bisual, horietako bat kontraste handikoa (engranajearen botoia); teklatuarekin erabil daiteke osorik, eta aldaketa garrantzitsuak pantaila-irakurgailuari iragartzen zaizkio |

## Nola dabil simulazioa

Simulazioa hiru modu dituen eszena bat da, eta goiburuan aukeratzen dira: «Doitu», «Proportzioak (Proust)» eta «Erreaktibo mugatzailea». Hiruretan, bolatxo bakoitza atomo bat da, bere kolorearekin (eta bere ikurrarekin, lekua dagoenean), eta elkartutako bolatxo talde bakoitza molekula bat edo konposatu ioniko baten formula-unitatea da. Erreakzioa ◀ ▶ geziekin aldatzen da, edo «Aukeratu…» botoiarekin: erreakzio guztiak miniaturan marraztuta dituen leiho bat irekitzen du.

| Modua | Irakasleak zer kontrolatzen duen | Zer erakusten duen |
| --- | --- | --- |
| Doitu | Erreakzioa (16 ekuazio hiru multzotan: «Errazak», «Errekuntzak» eta «Zailagoak»). Substantzia bakoitzaren koefizientea, 1etik 9ra, bere fitxako ▲ ▼ geziekin. «Zenbaketa agerian» etengailua eta «Ikusi erreakzioa», «Urratsez urrats», «Pista bat» eta «Dena 1era» botoiak | Ekuazioa handian, «Ekuazioaren balantza» plater bakoitzean beirazko kutxa batekin (erreaktiboak eta produktuak molekula gisa marraztuta) eta alde bakoitzaren masarekin, eta elementu bakoitzaren atomoen zenbaketa duen panel bat, ✓ edo ≠ ikurrekin |
| Proportzioak (Proust) | Zazpi konposatu (H₂O, H₂O₂, CO₂, CO, NH₃, FeS eta MgO). Erreaktibo bakoitzaren hasierako kantitatea. «Erreakzionatu», «Berrabiarazi» eta «Urratsez urrats» botoiak eta 🗑 (esperimentuen taula ezabatzeko) | Matraze itxi bat balantza elektroniko baten gainean, molekulen eredua duen zirkulu bat, konposatuaren bi elementuen masa-proportzioa, ehuneko konposizioa, konbinatutako masen grafiko handigarri bat eta esperimentu bakoitza jasotzen duen taula bat |
| Erreaktibo mugatzailea | Zazpi erreakzio doitu. Erreaktibo bakoitzaren hasierako kantitatea eta «Errendimendua», % 10etik % 100era | Matrazea balantzan, molekulen eredua, «Hasiera / Aldaketa / Azkena / Masa» taula, produktu teorikoa eta erreala, masa osoa aurretik eta ondoren, eta «Aurretik eta ondoren» tira, substantzia bakoitzaren molekulekin |

Hiru moduetan, «Marrazki 1 = molekula | mol» hautatzaileak eskala aldatzen du. «molekula» aukerarekin kantitateak molekulak dira eta masak, masa atomikoaren unitateak. «mol» aukerarekin marraztutako molekula bakoitza mol bat da eta masak gramotan ematen dira: zenbakiak ez dira aldatzen, unitatea baino ez.

Bost elementuk eusten diote azalpenari:

- **Erreakzioa, urratsez urrats.** «Doitu» moduan, «Ikusi erreakzioa» botoiak hiru urrats erakusten ditu: loturak hausten dira, atomoak aske geratzen dira eta beste era batera elkartzen dira. «Urratsez urrats» aktibatuta, irakasleak egiten du aurrera eta atzera «◀ Urratsa» eta «Urratsa ▶» botoiekin. Ekuazioa doituta ez badago, amaieran lekurik gabeko atomoak edo hutsuneak geratzen dira, eta panelak esaten du: «Ez dator bat: soberan: 1 O».
- **Atomoen zenbaketa.** Elementu bakoitzeko errenkada bat, erreaktiboen barra batekin eta produktuen beste batekin. «Zenbaketa agerian» itzalita, zenbaketa eta masak ezkutatu egiten dira eta panelak «DOITUTA?» galdetzen du «✓ Egiaztatu» sakatu arte.
- **Ekuazioaren balantza.** Idatzitako ekuazioak dioena pisatzen du: masa handiena duen aldera makurtzen da eta orekatuta geratzen da ekuazioa doituta dagoenean. Izenburuaren azpian gogorarazten da errealitatean masa beti kontserbatzen dela; balantza makurtzen bada, gaizki dagoena ekuazioa da. Beste bi moduetan, matraze itxia balantza elektroniko baten gainean dago, eta haren irakurketa ez da aldatzen erreakzioan zehar.
- **Azpiindizeak giltzarrapoarekin.** Formula bat ukitzean, eszenak erakusten du zer gertatuko litzatekeen azpiindize bat aldatuz gero: «Hori hidrogeno peroxidoa da: beste substantzia bat. Doitzeko, aldatu koefizientea bakarrik».
- **Egoera-mezua eta zigiluak.** Panelak «DOITU GABE» («Erreaktiboetan: 2 O; produktuetan: 1 bakarrik»), «DOITUTA» edo, koefizienteek zatitzaile komun bat badute, «SINPLIFIKA DAITEKE» adierazten du. Une gakoak zigilu batekin ospatzen dira: «DOITUTA!», «H₂ AGORTU DA!», «EZ DAGO SOBERAKINIK!» edo «BETI 7,94!».

«Pista bat» botoiak zenbakirik gabeko orientazio bat ematen du (zein elementurekin hasi, oxigenoa amaierarako utzi) eta ez du doikuntza ebazten. Proust moduan eta mugatzaile moduan, kantitate-graduatzaileak koefizientez koefiziente doaz: 2 H₂ + O₂ → 2 H₂O ekuazioarekin, hidrogenoa 2naka doa. Horrela, erreaktibo mugatzailea beti osorik agortzen da. «?» botoiak «Nola irakurri eszena» irekitzen du, «Pentsatu eta egiaztatu» ataleko bost galderarekin; «★ Erronkak» botoiak aukerako bost erronka proposatzen ditu, punturik eta denborarik gabe, eta estekaren botoiak «Klaserako esteka» kopiatzen du, simulazioa dagoen bezala irekitzeko.

## Maila bakoitzean nola erabili

DBHko 3. mailan, simulazioa erreakzioen interpretazio mikroskopikoaren eta Lavoisierren eta Prousten legeen euskarria da, eredu atomiko-molekularraren froga gisa. DBHko 4. mailan, ekuazioak doitzeko balio du, errekuntzak barne, eta molekin egiten diren lehen kalkulu estekiometrikoetarako. Batxilergoko 1. mailan, oinarrizko legeei, ehuneko konposizioari, erreaktibo mugatzaileari eta errendimenduari laguntzen die. Aipatutako oinarrizko jakintzak eta ebaluazio-irizpideak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

Euskadin ekuazioen doikuntza izen propioarekin DBHko 4. mailan agertzen da; 3. mailan curriculumak erreakzioen interpretazio mikroskopikoaz eta Lavoisierren eta Prousten legeez hitz egiten du. 3. mailako sekuentziak doikuntza atomoak kontserbatzen direla ikusteko modu gisa aurkezten du; ikastetxeak doikuntza sistematikoa 4. mailarako utz dezake. 4. maila aukerakoa denez, komeni da 3. mailan oinarrizko doikuntza lantzea, ikasle guztiek izan dezaten.

Aipatzen diren masak simulazioak erakusten dituenak dira, IUPACen masa atomikoekin, bi hamartarrera biribilduta.

### DBHko 1. eta 2. mailak (Natura Zientziak): noizbehinkako erabilera

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

Ez dago doikuntzari buruzko jakintzarik. «Doitu» moduak B multzoko «Sistema materialak: jasaten dituzten aldaketa moten azterketa, aldaketa horien sorburuak aldaketa horien ondorioekin lotuz.*» irudika dezake. «Uraren eraketa» doituta dagoela (2, 1 eta 2), «Ikusi erreakzioa» botoiak, «Urratsez urrats» aktibatuta, erakusten du loturak hausten direla eta hidrogeno- eta oxigeno-atomoak aske geratu eta berriro elkartzen direla substantzia berri bat osatuz, agertu edo desagertu gabe.

### DBHko 3. maila (Fisika eta Kimika): atomoen kontserbazioa eta Lavoisierren eta Prousten legeak

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

**Oinarrizko jakintzak.** E multzoa, «Aldaketa»: «Erreakzio kimikoen interpretazio makroskopikoa eta mikroskopikoa […].*» eta «Masa kontserbatzeko legea eta zehaztutako proportzioen legea: lege horien aplikazioa, materiaren eredu atomiko-molekularra baliozkotzea ahalbidetzen duten ebidentzia esperimental gisa.*». B multzoa: «Konposatu kimiko nagusiak: euren eraketa, propietate fisikoak eta kimikoak, euren aplikazioen balorazioa. Masa atomikoa eta masa molekularra.*».

**Ebaluazio-irizpideak.** 1.2 (problema fisiko-kimikoak lege eta teoria zientifiko egokiak erabiliz ebaztea, emaitzak behar bezala adieraziz) eta 3.1 (prozesu fisiko-kimiko bati buruzko informazioa interpretatzean datuak hainbat formatutan erabiltzea).

**Helburuak.** Ekuazio errazak doitzea koefizienteak bakarrik aldatuz. Masaren kontserbazioa atomoen kontserbazioarekin azaltzea. Konposatu batek bere elementuen masa-proportzio bera duela beti egiaztatzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Doitu» modua, «Uraren eraketa», koefiziente guztiak 1ean. Zenbaketak H 2 eta 2 ✓ eta O 2 eta 1 ≠ adierazten ditu; balantza makurtu egiten da: 34,01 u eta 18,02 u. Sakatu «Ikusi erreakzioa»: amaieran, «Ez dator bat: soberan: 1 O».
2. Galdetu nola konpondu. Norbaitek H₂O₂ idaztea proposatzen badu, ukitu H₂O formula: azpiindizeek giltzarrapoa dute eta eszenak erantzuten du «Hori hidrogeno peroxidoa da: beste substantzia bat». Jarri 2 bat H₂O-ren aurrean: orain oxigenoa bat dator, baina hidrogenoa ez (2 eta 4). «Ikusi erreakzioa»: «Ez dator bat: faltan: 2 H».
3. Jarri 2 bat H₂-ren aurrean. «DOITUTA!» zigilua agertzen da eta balantza orekatu egiten da: 36,03 u alde bakoitzean. Ikusi erreakzioa: «Atomo bakoitzak bere lekua aurkitzen du: ez dago ez soberan ez faltan». Adierazi Lavoisierren legea.
4. Zenbatu kutxa bakoitzeko molekulak: 3 erreaktiboetan eta 2 produktuetan. Panelak laburbiltzen du: «6 atomo alde bakoitzean… Molekulak aldatu egiten dira (3 → 2), atomoak ez: horregatik kontserbatzen da masa».
5. Itzali «Zenbaketa agerian» eta eskatu «Amoniakoaren sintesia» (1, 3, 2) eta «Magnesioaren oxidazioa» (2, 1, 2) doitzeko, «✓ Egiaztatu» sakatu aurretik.
6. «Proportzioak (Proust)» modua, «Ura (H₂O)», hasierako balioekin (4 H₂ eta 4 O₂). «Erreakzionatu»: 4 H₂O sortzen dira eta 2 O₂ geratzen dira soberan. Taulak O/H = 7,94 idazten du. Igo H₂ 24ra eta errepikatu: 8 H₂O sortzen dira, 16 H₂ geratzen dira soberan eta proportzioa 7,94 da oraindik. Grafikoko puntuak zuzen berean daude eta, bigarren esperimentu desberdinarekin, «BETI 7,94!» zigilua agertzen da: Prousten legea da.

### DBHko 4. maila (Fisika eta Kimika): ekuazioen doikuntza eta estekiometria

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** E multzoa, «Aldaketa»: «Ekuazio kimikoak: erreakzio kimikoen doikuntza eta estekiometrian oinarritutako aurreikuspen kualitatiboen eta kuantitatiboen egikaritzea, industriaren, ingurumenaren eta gizartearen prozesu fisiko-kimikoekin lotuta.*» eta «Erreakzio kimiko interesgarrien deskribapen kualitatiboa: errekuntza-erreakzioak […].*». B multzoa: «Materia kantitatearen kuantifikazioa: izaera desberdineko sistema materialen mol kopuruaren kalkulua […].*».

**Ebaluazio-irizpideak.** 1.2 (problema fisiko-kimikoak lege eta teoria zientifiko egokiak erabiliz ebaztea, emaitzak zuzen eta zehatz adieraziz) eta 3.2 (fisikaren eta kimikaren oinarrizko arauak behar bezala erabiltzea, unitate-sistemak eta tresna matematikoak barne).

Euskadiko curriculumak ez du erreakzio baten errendimendua 4. mailan aipatzen; «estekiometrian oinarritutako aurreikuspen […] kuantitatibo»etan sartzen da.

**Helburuak.** Hidrokarburoen errekuntzak doitzea. Koefizienteak mol-proportzio gisa interpretatzea. Erreaktibo baten kantitatetik produktuaren kantitatea kalkulatzea eta errendimendua aplikatzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Doitu» modua, «Metanoaren errekuntza». Doitu ohiko ordenan: lehenik karbonoa (bat dator jada), gero hidrogenoa (2 H₂O-ren aurrean) eta azkenik oxigenoa (2 O₂-ren aurrean). Balantza 80,04 u-n geratzen da alde bakoitzean.
2. «Propanoaren errekuntza», «Zenbaketa agerian» itzalita: ikasleek koefizienteak proposatzen dituzte (1, 5, 3 eta 4) eta «✓ Egiaztatu» botoiarekin egiaztatzen dira. Masa alde bakoitzean: 204,09 u. Panelak ohartarazten du 6 molekula daudela aurretik eta 7 ondoren, baina 21 atomo alde bakoitzean.
3. «Etanoaren errekuntza»: oxigenoa doitzean 7/2 ateratzen da O₂-ren aurrean; dena 2z biderkatzen da eta 2, 7, 4 eta 6 geratzen da. Alderantziz, norbaitek ura 4, 2 eta 4rekin doitzen badu, simulazioak ohartarazten du: «SINPLIFIKA DAITEKE… koefiziente guztiak 2 zenbakiarekin zati daitezke».
4. Aldatu «Marrazki 1 =» «mol» aukerara. Balantza gramotara pasatzen da zenbaki berberekin: masa molarra g/mol-etan eta masa molekularra u-tan bat datoz.
5. «Erreaktibo mugatzailea» modua, «Metanoaren errekuntza», 4 mol CH₄ eta 10 mol O₂-rekin. Galdetu zenbat CO₂ sortuko den: 4 mol, hau da, 176,04 g. Sakatu «Erreakzionatu» eta egiaztatu taulan.
6. Jaitsi «Errendimendua» % 75era «Uraren eraketa»n (8 mol H₂ eta 5 mol O₂). 6 mol H₂O sortzen dira (108,09 g), 8 teorikotik (144,12 g): panelak «Teorikoa: 8 H₂O · erreala: 6 H₂O» erakusten du, eta errendimendua erreala / teorikoa · 100 = % 75 da.

### Batxilergoko 1. maila: oinarrizko legeak, mugatzailea eta errendimendua

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa, «Erreakzio kimikoak»: «Kimikaren oinarrizko legeak: erlazio estekiometrikoak erreakzio kimikoetan eta konposatuen konposizioan. Eguneroko bizitzako kimikarekin lotutako gai kuantitatiboak ebaztea.», «Erreakzio kimikoen sailkapena […]» eta «Erreakzio kimikoen estekiometria: ingeniaritza kimikoaren industria-prozesu adierazgarrienetan dituzten aplikazioak.».

**Ebaluazio-irizpideak.** 1.2 (proposatutako problema fisiko-kimikoak ebaztea, lege eta teoria zientifikoak aplikatuz) eta 2.3 (hipotesiak baliozkotzean lege eta teoria zientifiko ezagunak integratzea, aldagaien arteko lotura kualitatibo eta kuantitatiboak aplikatuz).

Euskadiko curriculumak ez ditu Daltonen legea, erreaktibo mugatzailea eta errendimendua izenez aipatzen; «kimikaren oinarrizko legeak»etan eta «erreakzio kimikoen estekiometria»n sartzen dira.

**Helburuak.** Lege ponderalak Daltonen teoria atomikoarekin erlazionatzea. Ehuneko konposizioa kalkulatzea. Erreaktibo mugatzailea identifikatzea eta produktu teorikoa, soberakina eta errendimendua kalkulatzea.

**Azalpen-sekuentzia (15-20 min).**

1. Proust modua, «Ura (H₂O)»: ehuneko konposizioa % 11,2 H eta % 88,8 O da, eta m(O)/m(H) = 7,94. Egin bizpahiru esperimentu kantitate desberdinekin eta egiaztatu proportzioa ez dela aldatzen.
2. Aldatu «Hidrogeno peroxidoa (H₂O₂)» aukerara: m(O)/m(H) = 15,87, 7,94ren bikoitza justu. Errepikatu «Karbono monoxidoa (CO)» (1,33) eta «Karbono dioxidoa (CO₂)» (2,66) aukerekin. Adierazi proportzio anizkoitzen legea eta azaldu atomoekin: bigarren konposatuak bikoitza oxigeno-atomo ditu beste elementuaren atomo bakoitzeko.
3. «Erreaktibo mugatzailea» modua, «Uraren eraketa», hasierako balioekin (6 H₂ eta 4 O₂). Eszenak «Zein agortuko da lehenago?» galdetzen du: eskatu iragarpen bat eskua altxatuz. Jende askok O₂ aukeratzen du, gutxiago dagoelako. Erreakzionatu: «H₂ AGORTU DA! eta O₂ baino H₂ gehiago zegoen» zigilua agertzen da, eta panelak azaltzen du 6 H₂-rekin 3 O₂-k bakarrik erreakzionatzen dutela eta O₂ 1 soberan geratzen dela.
4. Ebatzi arbelean 8 mol H₂ eta 5 mol O₂-ren kasua «Marrazki 1 = mol» aukerarekin: 16,13 g H₂-k eta 159,99 g O₂-k 144,12 g H₂O ematen dute, eta 32,00 g O₂ geratzen dira soberan. Matrazearen balantzak 176,12 g markatzen ditu aurretik eta ondoren.
5. Jarri 8 H₂ eta 4 O₂: «EZ DAGO SOBERAKINIK!» zigilua; proportzio zehatzean daude eta biak batera agortzen dira.
6. Itzuli 8 H₂ eta 5 O₂-ra eta jaitsi «Errendimendua» % 75era: 6 H₂O sortzen dira eta 2 H₂ eta 2 O₂ geratzen dira erreakzionatu gabe. Iruzkindu industrian errendimendua jaitsi egiten dela erreakzio osatugabeengatik, bigarren mailako erreakzioengatik eta produktua bereiztean izandako galerengatik.

### Batxilergoko 2. maila (Kimika): noizbehinkako errepasoa

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

Ez dago jakintza espezifikorik. C multzoko «5. Erredox erreakzioak» atalaren aurretik errepaso gisa balio dezake, «Oxidazio-erredukzio ekuazio kimikoak doitzeko ioi-elektroi metodoa. Kalkulu estekiometrikoak.» lantzean. Simulazioak saiakeraz bakarrik doitzen du eta ez du ioi-elektroi metodoa lantzen; komeni da gogoraraztea metodo hori ere atomoak kontserbatzean oinarritzen dela, eta, gainera, karga kontserbatzean.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere doitzea atomoekin zerikusirik ez duen zenbaki-joko bat dela dioen ideiari egiten dio aurre. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Doitzeko azpiindizeak alda daitezke» | Azpiindize bat aldatzeak substantzia aldatzen du; koefizienteak bakarrik aldatzen dira | «Doitu» modua: azpiindizeek giltzarrapoa dute eta, ukitzean, eszenak esaten du zein beste substantzia litzatekeen. Proust modua: H₂O-k eta H₂O₂-k proportzio desberdinak dituzte (7,94 eta 15,87), substantzia desberdinak direlako |
| «Erreakzio batean masa galtzen da (zerbait erretzean, gutxiago pisatzen du)» | Masa osoa kontserbatu egiten da, atomoak kontserbatzen direlako | «Metanoaren errekuntza» doituta: 80,04 u balantzaren alde bakoitzean. Matraze itxian, balantza elektronikoak gauza bera markatzen du aurretik eta ondoren, gasak sortu arren |
| «Ekuazioa doituta badago, molekula kopuru bera dago alde bakoitzean» | Atomoak kontserbatzen dira, ez molekulak | 2 H₂ + O₂ → 2 H₂O: 3 molekula eta 2, baina 6 atomo alde bakoitzean. Propanoan, 6 molekula eta 7, eta 21 atomo alde bakoitzean |
| «Koefizienteek masa-proportzioa adierazten dute» | Partikulen edo molen proportzioa adierazten dute | 2 H₂ + O₂: H₂ molekulen bikoitza dago, baina O₂-k 32,00 u ematen ditu, H₂-ren 4,03 u-en aldean |
| «Erreaktibo mugatzailea gutxien dagoena da» | Ekuazioaren proportzioaren arabera lehenago agortzen dena da | Modu mugatzailearen hasierako balioak: 6 H₂ eta 4 O₂-rekin, mugatzailea H₂ da («eta O₂ baino H₂ gehiago zegoen») |
| «Erreaktibo bat gehiago gehitzen badut, beti sortzen da produktu gehiago» | Erreaktibo hori soberan badago, produktua ez da aldatzen | Proust modua, ura: 4 O₂ finko daudela, 8 H₂-tik 24ra pasatzeak ez ditu 8 H₂O-ak aldatzen; soberakina baino ez da handitzen |
| «% 100eko errendimenduarekin ez da ezer soberan geratzen» | % 100ean mugatzailea agortzen da; soberan dagoen erreaktiboa soberan geratzen da oraindik | Modu mugatzailearen hasierako balioak: O₂ 1 geratzen da soberan % 100eko errendimenduarekin |
| «Ekuazioa hobeto doituta dago zenbaki handiagoekin» | Koefiziente oso txikienak erabiltzen dira | «Uraren eraketa» 4, 2 eta 4rekin: «SINPLIFIKA DAITEKE» |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak atomoen kontserbazioari eta ekuazioaren proportzioari ematen die lehentasuna, eta horretarako molekulen forma, mekanismoa eta kantitateak sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Molekulak eredu lauak dira.** Atomoen posizioak gutxi gorabeherakoak eta bi dimentsiokoak dira: metanoa gurutze gisa marrazten da, ez tetraedro gisa, eta lotura-angeluak ez dira benetakoak.
2. **Solido ionikoak, metalak eta ez-metal solidoak partikula solteak dira.** NaCl, MgO, Fe₂O₃, Al₂O₃, CaCO₃, KClO₃, FeS, CaO eta KCl formula-unitate gisa marrazten dira, kristal-sareak izan arren. Metalak (Na, Mg, Al, Fe), karbonoa eta sufrea atomo isolatu gisa agertzen dira; benetako sufreak S₈ molekulak osatzen ditu.
3. **Erreakzioa hiru urratsetan kontatzen da.** Lotura guztiak haustea, atomoak aske uztea eta berriro elkartzea atomoak zenbatzeko modu bat da, ez benetako mekanismoa: ez dira irudikatzen talkak, tarteko espezieak edo energia. Horretarako dago erreakzio-abiaduraren simulazioa.
4. **Ekuazio guztiak ez dira idazten diren bezala gertatzen.** Batzuk balio didaktikoagatik aukeratu dira: hidrogeno peroxidoa ez da H₂ eta O₂ elkartuz fabrikatzen, eta NO₂ bi urratsetan sortzen da. Ez dira egoera fisikoak edo baldintzak adierazten.
5. **Kantitateak koefizientez koefiziente doaz.** Proust eta mugatzaile moduetan, erreaktibo bakoitza bere koefizientearen multiploetan aukeratzen da (gehienez 24 partikula), mugatzailea beti osorik agor dadin. Laborategian kantitateak jarraituak dira.
6. **Errendimendua erreakzioa geldituz modelatzen da.** % 100 baino errendimendu txikiagoarekin, erreakzioa lehenago gelditzen da eta bi erreaktiboen zati bat erreakzionatu gabe geratzen da. Errealitatean bigarren mailako erreakzioek eta produktua bereiztean izandako galerek ere eragiten dute.
7. **Mol bat marrazki bakoitzeko.** «Marrazki 1 = mol» aukerarekin, marraztutako molekula bakoitzak 6,022·10²³ molekula adierazten ditu. Kantitateak beti mol kopuru osoak dira.
8. **Liburukoak baino hamartar gehiagoko masa atomikoak.** IUPACenak erabiltzen dira (H = 1,008; O = 15,999…). Horregatik, uretan m(O)/m(H) 7,94 ateratzen da, eta ez 8, H = 1 eta O = 16 erabiliz bezala. Komeni da ohartaraztea ikasleek kalkuluak masa biribilduekin egiaztatzen badituzte.
9. **Koefizienteak 1etik 9ra doaz.** Nahikoa da zerrendako ekuazio guztietarako; koefiziente handiena 7 da (etanoa).

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/ajuste-reaccion/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 3. maila | Hasi aurretik, 1.etik 4.era bitarteko jarduerak, Aplikatu ikasitakoaren 1.etik 3.era bitarteko problemak, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat |
| DBHko 4. maila | 2., 5. eta 6. jarduerak eta Aplikatu ikasitakoa osorik | Saio bat |
| Batxilergoko 1. maila | 4.etik 6.era bitarteko jarduerak eta Gehiago jakiteko | Saio bat |

«Hasi aurretik» taulak erreakzioei buruzko bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Azpiindize bat aldatzeak substantzia aldatzen du (1. jarduera). b) Atomoak kontserbatzen dira, ez molekulak (3. jarduera). c) Masa kontserbatu egiten da; gasa ihes egiten badu, balantzan falta da, baina ez da desagertu (3. jarduera). d) Konposatu batek proportzio bera du beti (4. jarduera). e) Bat lehenago agortzen da: mugatzailea (5. jarduera) |
| 1. jarduera | 1, 1, 1: H 2/2, O 2/1, 34,01 u eta 18,02 u, «DOITU GABE» eta «Ez dator bat: soberan: 1 O». 1, 1, 2: H 2/4, O 2/2, 34,01 u eta 36,03 u, «Ez dator bat: faltan: 2 H». 2, 1, 2: H 4/4, O 2/2, 36,03 u alde bakoitzean, «DOITUTA». H₂O₂ hidrogeno peroxidoa (ur oxigenatua) da, beste substantzia bat. Balantza orekatu egiten da atomo berberak daudelako alde bakoitzean |
| 2. jarduera | N₂ + 3 H₂ → 2 NH₃. 2 Mg + O₂ → 2 MgO. CH₄ + 2 O₂ → CO₂ + 2 H₂O. C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Ordena erosoa: karbonoa, hidrogenoa eta azkenik oxigenoa, O₂ substantzia sinplea delako eta haren koefizienteak ez dituelako beste elementuak desorekatzen |
| 3. jarduera | Erreaktiboak: 3 molekula, 6 atomo, 36,03 u. Produktuak: 2 molekula, 6 atomo, 36,03 u. Lavoisierren legea: erreakzio kimiko batean masa osoa kontserbatu egiten da, atomoak berrantolatu baino ez direlako egiten |
| 4. jarduera | 4 H₂ + 4 O₂: 4 H₂O, 2 O₂ soberan. 24 H₂ + 4 O₂: 8 H₂O, 16 H₂ soberan. 8 H₂ + 12 O₂: 8 H₂O, 8 O₂ soberan. O/H = 7,94 beti: Prousten legea. Erreaktibo bat soberan geratzen da molekuletan 2 : 1 proportzioan ez dagoenean |
| 5. jarduera | Mugatzailea: CH₄. 4 CH₄-k 8 O₂ behar dituzte eta 10 daude; beraz, CH₄ guztia gastatzen da eta 2 O₂ geratzen dira soberan. 4 CO₂ (176,04 u) eta 8 H₂O sortzen dira. Ez da nahikoa: 4 CH₄ eta 6 O₂-rekin, mugatzailea O₂ da molekula gehiago egon arren, CH₄ bakoitzak 2 O₂ behar dituelako (3 CO₂ sortzen dira eta CH₄ 1 geratzen da soberan). Mugatzailea ekuazioaren proportzioaren araberakoa da |
| 6. jarduera | Mugatzailea: H₂ (8 molek 4 mol O₂ behar dituzte; mol 1 geratzen da soberan). Teorikoa: 8 mol H₂O = 144,12 g. Benetakoa: 6 mol = 108,09 g. Errendimendua % 75. Bigarren mailako erreakzioak daude, galerak bereiztean eta araztean, eta osatzen ez diren erreakzioak |
| Aplikatu ikasitakoa | 1) 4 Fe + 3 O₂ → 2 Fe₂O₃; 2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O. 2) 44 g, Lavoisierren legea. 3) 5 g, Prousten legea. 4) Mugatzailea O₂ (2 molek 4 mol H₂ behar dituzte); 4 mol H₂O sortzen dira eta 2 mol H₂ geratzen dira soberan |
| Gehiago jakiteko | 1) % 11,2 H eta % 88,8 O. 2) H₂O₂-n, m(O)/m(H) = 15,87, uretan baino bi aldiz handiagoa: 2 : 1 erlazioa, Daltonen proportzio anizkoitzen legea |
