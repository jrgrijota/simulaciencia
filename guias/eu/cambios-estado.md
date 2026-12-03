# Irakaslearen gida: egoera-aldaketen simulazioa

## Laburpena

Simulazioak substantzia bat berotu edo hozten du, eta aldi berean ontzia, haren partikulen eredu bat eta tenperatura-denbora kurba erakusten ditu; bigarren modu batean, uraren, CO₂-aren eta iodoaren fase-diagrama dago. Euskadin DBHko 1. eta 2. mailetako Natura Zientzietan erabiltzen da batez ere, curriculumak han kokatzen baititu teoria zinetiko-molekularra eta egoera-aldaketak. Fase-diagrama DBHko 4. mailako Fisika eta Kimikarako baliabidea da.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-cambios-estado](https://jrgrijota.github.io/simulacion-cambios-estado/) |
| Mailak | DBHko 1. eta 2. mailak, Natura Zientziak (erabilera nagusia); DBHko 4. maila, Fisika eta Kimika; noizbehinkako errepasoa Batxilergoko 1. mailan eta 2. mailako Kimikan |
| Irakasgaia | Natura Zientziak (DBHko 1.-2.), Fisika eta Kimika (DBHko 4. eta Batxilergoko 1.), Kimika (Batxilergoko 2.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere (mugikorrean eszena bertikalean jartzen da), ezer instalatu gabe. Diagramako puntua hatzarekin arrasta daiteke |
| Aurretiko ezagutzak | Agregazio-egoerak maila intuitiboan, tenperatura °C-tan, grafiko baten irakurketa. DBHko 4. mailan, presioa atm-tan |
| Irisgarritasuna | Lau gai engranajean ⚙ («SimulaCiencia», «Iluna», «Argia» eta «Kontraste handia»), R tekla berrabiarazteko, teklatuko geziak talde bateko aukeren artean mugitzeko, eta egoera-paneleko mezuak, pantaila-irakurgailuek irakurtzen dituztenak |
| Aurreko bertsioa | Bertsio klasikoak eskuragarri jarraitzen du «Bertsio berritua · ireki aurrekoa» oharretik, 2027ko martxoaren 1era arte; jarduera-fitxek eszena berria erabiltzen dute |

## Nola dabil simulazioa

Pantaila eszena bat da. Goian daude moduen karrila («Berotu eta hoztu» eta «Presioa eta tenperatura»), «?» botoia (laguntza), «★ Erronkak» eta engranajea ⚙. Azpian, «Substantzia» karrila. «Berotu eta hoztu» moduan eszenak hiru zati ditu: ezkerrean, plakaren gaineko ontzia, bere termometroarekin eta plakaren kontrolekin; erdian, partikula-eredua; eskuinean, egoera-panela. Behean grafikoa duen zerrenda bat dago. «Presioa eta tenperatura» moduan ikusten dira kontrolak dituen zilindroa, diagrama, egoera-panela, molekula-eredua eta «Pentsatu eta egiaztatu» panela.

| Modua | Zer kontrolatzen du irakasleak | Zer erakusten du |
| --- | --- | --- |
| Berotu eta hoztu | «Substantzia»: «Ura» (hasierakoa), «Alkohola», «Nitrogenoa», «Burdina» eta «Izotz lehorra (CO₂)». «Berrabiarazi» (R tekla) hasierara itzultzen da eta plaka lehen zegoen bezala uzten du. Plaka: «Hoztu», «Itzali» (hasierakoa) eta «Berotu», «Potentzia»rekin, −% 100etik +% 100era, 5eko pausoetan (hasieran % 0). «Itzali»tik, «Berotu» eta «Hoztu» aukerek ±% 50 jartzen dute; norabidea aldatzean intentsitatea mantentzen da. «Itzali» aukerak tenperatura finko uzten du, partikulak mugimenduan direla, lasai azaltzeko. Hasierako tenperatura: ura −30 °C, alkohola −150 °C, nitrogenoa −223 °C, burdina 1100 °C, izotz lehorra −115 °C. Erlojua ez da abiatzen plaka lehen aldiz piztu arte | Estalki mugikor batekin 1 atm-an itxitako ontzia plakaren gainean, solidoa, likidoa, burbuilak edo tantak estalkian dituela. Plakaren errotuluak «Plaka itzalita», «Berotzen % 50 · energia sartzen da» edo «Hozten % 50 · energia ateratzen da» dio. Termometroak «urtzea 0 °C» eta «irakitea 100 °C» markak ditu («sublimazioa» izotz lehorrean). «Substantzia» azpian aldaketa-tenperaturak irakurtzen dira («Urtze-puntua: 0 °C · Irakite-puntua: 100 °C») eta datu bitxi bat. Egoera-panelak errotulu bat ematen du (SOLIDOA, URTZEA, IRAKITEA…), gertatzen dena azaltzen duen esaldi bat eta «Substantziaren egoera» barra, solidoaren, likidoaren eta gasaren ehunekoarekin |
| Berotu eta hoztu, partikula-eredua | Engranajean ⚙, «Partikulen ikuspegia»: «Erakutsi partikulen arteko erakarpenak» eta «Erakutsi abiadura (arrastoak)», biak aktibatuta hasieran | «Eredua: horrela irudikatzen ditugu molekulak» zirkuluak (burdinan, «Eredua: horrela irudikatzen ditugu burdinaren atomoak») ontzian gertatzen dena handitzen du. Beti 96 partikula berberak dira: bibratzen duen sare ordenatu bat, irristatzen diren partikulak edo partikula askeak. Ura H₂O molekula gisa marrazten da, nitrogenoa N₂ gisa eta izotz lehorra CO₂ gisa; alkohola eta burdina, esfera gisa. Loturak sendoak dira solidoan, ahulak likidoan eta ez dira existitzen gasean |
| Berotu eta hoztu, grafikoa | ⤢ botoiak grafikoa handitzen du (✕ edo Esc tekla sakatuta bere lekura itzultzen da) | Beheko zerrendak tenperatura denboraren funtzioan marrazten du (min-tan), aldaketa-tenperatura bakoitzean marra etena duela. Tarte bakoitzak bere kolorea du eta lautada bakoitzak «LAUTADA: URTZEA», «LAUTADA: LURRUNTZEA»… eta «tenperatura konstantea» errotuluak ditu. Izar batek egoera-aldaketa bakoitza non hasten den markatzen du |
| Presioa eta tenperatura, ura | «Tenperatura» −40tik 160 °C-ra (hasieran 20 °C). «Presioa» 0,003tik 5 atm-ra, eskala logaritmikoan (hasieran 1 atm). «Itsas maila», «Everest», «Presio-lapikoa» eta «Puntu hirukoitza» adibideak. Puntua ere arrastatu daiteke | Zilindroa enboloarekin, termometroarekin, manometroarekin eta termostatoarekin. Diagrama, SOLIDOA, LIKIDOA eta GASA eskualdeekin, 1 atm-ko lerroarekin («0 °C-tan urtzen da» eta «100 °C-tan irakiten du») eta puntu hirukoitzarekin. Egoera-panelak «Presio honetan, substantzia…» gehitzen du, presio horretako aldaketa-tenperaturekin |
| Presioa eta tenperatura, CO₂ | Tenperatura −120tik 30 °C-ra. Presioa 0,30etik 100 atm-ra. «Izotz lehorra», «Aire zabala», «Itzalgailua» eta «Puntu hirukoitza» adibideak | CO₂-aren diagrama bera, bere puntu hirukoitza 5,11 atm-tan eta −57 °C-tan duela. 1 atm-tan «−78 °C-tan sublimatzen da» markatzen du |
| Presioa eta tenperatura, iodoa | Tenperatura 20tik 220 °C-ra. Presioa 0,0003tik 5 atm-ra. «Laborategia», «Presio txikia», «Iodo urtua» eta «Puntu hirukoitza» adibideak | Iodoaren diagrama, bere puntu hirukoitza 0,12 atm-tan eta 113,5 °C-tan duela. 1 atm-tan 114 °C-tan urtzen da eta 184 °C-tan irakiten du; 0,12 atm-tik behera sublimatu egiten da |

Diagrama bakoitzeko adibideek izen osoa erakusten dute saguaren erakuslea botoiaren gainean uzten denean (adibidez, «Everesten gailurra» eta «CO₂ itzalgailua»).

Bost elementuk eusten diote azalpenari:

- **Grafikoko lautada.** Urtzean eta irakitean kurba lau geratzen da eta «tenperatura konstantea» errotulua agertzen da. Termometroa aldi berean gelditzen da.
- **Egoera-panela.** Errotulua gertatzen denarekin aldatzen da, eta azpiko esaldiak partikula-ereduarekin azaltzen du. Lautada batean, energia partikulak banantzeko (edo elkartzeko) erabiltzen dela dio, ez tenperatura aldatzeko. Plaka itzalita aldaketa baten erdian, errotulua OREKA da eta proportzioa ez da aldatzen.
- **Ikuspegi bikoitza.** Ontzian gertatzen dena aldi berean agertzen da partikula-ereduan. «Substantziaren egoera» barrak eta legendak solidoaren, likidoaren eta gasaren ehunekoa ematen dute.
- **Termometroaren muturrak.** Gehienera iristean (uraren kasuan 250 °C) plaka bere kabuz itzaltzen da eta «MUGA» agertzen da. −273,15 °C-raino hozten bada, «ZERO ABSOLUTUA» agertzen da: partikulak geldirik gelditzen dira eta plaka ere bere kabuz itzaltzen da. Substantzia guztietan tenperatura bera da.
- **Diagramako puntua.** Lerro bat zeharkatzean, panelak aldaketaren izena ematen du (URTZEA, LURRUNTZEA, SUBLIMAZIOA…). Berotzeagatik edo presioa aldatzeagatik izan den ere esaten du. Lerro baten gainean, zer egoera dauden batera adierazten du, eta partikulak eraztun batekin markatzen dira egoeraz aldatzen dutenean.

«?» botoiak «Zer da egoera-aldaketa bat?» irekitzen du, «Funtsezko kontzeptuak» atalarekin: sei egoera-aldaketak eta hiru ideia (tenperatura konstantea aldaketa bitartean, substantzia bakoitzaren tenperatura propioak eta aldatzen ez diren partikulak). Diagrama moduan, «Nola irakurri fase-diagrama» atalak eskualdeak, lerroak, puntu hirukoitza eta eskala trinkotua azaltzen ditu.

«★ Erronkak» aukerakoa da eta hasieran ezkutatuta dago (`?retos=1` erabiliz ere irekitzen da). Substantzia bakoitzak lau erronka ditu: dena urtzea (edo sublimatzea) aldaketa-tenperatura gainditu gabe eta plaka itzaliz, likidoa (edo gasa) tenperatura zehatz batean uztea eta plaka itzaltzea, egoera-aldaketa batetik joan-etorria egitea, eta ahalik eta tenperatura baxuena aurkitzea. Diagramak bost erronka propio ditu. 20 zigiluko album batek benetan ikusitako aldaketak gordetzen ditu: urtzea, solidotzea, lurruntzea eta kondentsazioa uretan, alkoholean, nitrogenoan eta burdinan, eta sublimazioa eta alderantzizko sublimazioa izotz lehorrean eta iodoan. Lortutakoa nabigatzaile horretan bakarrik gordetzen da, eta «Ezabatu lortutakoa» aukerarekin ezabatzen da.

## Maila bakoitzean nola erabili

DBHko 1. eta 2. mailetan, Natura Zientzietan, simulazioak egoerak eta egoera-aldaketak teoria zinetikoarekin aurkezteko eta aldaketen energia aztertzeko balio du; DBHko 4. mailan, egoera-aldaketak presioarekin lotzeko. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Euskadin teoria zinetiko-molekularra eta egoera-aldaketak Natura Zientzietan lantzen dira. DBHko 3. mailako Fisika eta Kimikak ez ditu berriro lantzen: B multzoan egitura atomikoa eta konposatuak daude. Horregatik, beste erkidego batzuetan 3. mailan dagoen sekuentzia (aldaketen energia) hemen 1. eta 2. mailetan dago, bigarren saio gisa. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 1. eta 2. mailak (Natura Zientziak): egoerak eta egoera-aldaketak

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

**Oinarrizko jakintzak.** A multzoa: «Gai zientifiko jakin bati erantzuteko saiakuntzak eta landa-lana, tresnak eta espazioak (laborategia, ikasgelak, ingurunea…) modu egokian erabiliz» eta «Emaitzen analisia pentsamendu logiko edo konputazionalaren bidez». B multzoa, «Materia eta aldaketa» atala: «Teoria zinetiko-molekularra: materiari buruzko oharretan aplikazioa, haren propietateak, agregazio-egoerak, egoera-aldaketak, eta nahasteen eta disoluzioen eraketa azalduz.*» eta «Sistema materialak: jasaten dituzten aldaketa moten azterketa, aldaketa horien sorburuak aldaketa horien ondorioekin lotuz.*». C multzoa, «Energia» atala: «Beroak materian dituen efektuak: efektuen azterketa eta eguneroko egoeratan aplikazioa.*».

Ikastetxe bakoitzak erabakitzen du zein mailatan lantzen den materiaren zatia. Curriculumak ez ditu tenperatura-eskalak, beroaren kontzeptua edo sublimazioa izenez aipatzen.

**Helburuak.** Solidoa, likidoa eta gasa partikula-ereduarekin deskribatzea. Sei egoera-aldaketak izendatzea. Urtzean eta irakitean tenperatura ez dela aldatzen ohartzea. Substantzia bakoitza bere urtze- eta irakite-tenperaturekin lotzea. Bigarren saioan: lautada batean tenperatura zergatik ez den aldatzen azaltzea partikula-ereduarekin, eta tenperatura igotzen duen energia partikulak banantzen dituenetik bereiztea.

**Azalpen-sekuentzia, 1. saioa (15-20 min).** Denborak plaka +% 100ean dagoenean grafikoaren eskalakoak dira; «Itzali» aukerak berotzea edozein unetan gelditzen du, lasai iruzkintzeko.

1. Berotu eta hoztu modua, urarekin (hasierako konfigurazioa): plaka itzalita eta izotza −30 °C-tan. Erakutsi partikula-eredua: ordenatuta eta beren lekuan bibratzen. Irakurri SOLIDOA errotulua eta legendako «Solidoa»ren deskribapena.
2. Sakatu «Berotu» eta jarri «Potentzia» +% 100ean. Galdetu zer markatuko duen termometroak izotza urtzen ari den bitartean. Grafikoaren ardatzeko 4 min inguruan 0 °C-ra iristen da.
3. Seinalatu lautada: tenperatura 0 °C-n geratzen da 18 min arte eta grafikoak «LAUTADA: URTZEA» errotulatzen du. Ereduan, partikulek sarea uzten dute; ontzian, izotzak flotatu egiten du eta txikitzen joaten da.
4. Likidoa 100 °C-raino berotzen da 44 min inguruan; grafikoan izotza baino motelago igotzen da. Galdetu zer diren burbuilak. Ereduak erakusten du partikula berberak direla, orain bananduta. Lautadak 70 min arte irauten du eta panelak IRAKITEA dio.
5. Utzi lurruna 100 °C-tik gora berotzen: tenperatura berriro igotzen da. 250 °C-ra iristean (termometroaren goiko muga), plaka bere kabuz itzaltzen da eta «MUGA» agertzen da. Sakatu «Hoztu» (plaka itzalita dagoenetik −% 50 jartzen du): tantak estalkian (KONDENTSAZIOA) eta gero SOLIDOTZEA. Ireki «?» eta, «Funtsezko kontzeptuak» atalean, izendatu sei aldaketak.
6. Aldatu Alkoholera (−114 °C-tan urtzen da, 78 °C-tan irakiten du) eta Nitrogenora (−210 °C eta −196 °C). Kurbak tarte berberak ditu eta haren lautadek iraupen bera dute; tenperaturak dira aldatzen direnak. Ondorioztatu propietate bereizgarriak direla.

**Azalpen-sekuentzia, 2. saioa: aldaketen energia (15-20 min).**

1. Ura, «Berotu» eta «Potentzia» +% 100ean. Engranajean ⚙, «Partikulen ikuspegia» atalak bi laukiak aktibatuta ditu. Lotu solidoaren bibrazioa eta likidoaren abiadura tenperaturarekin.
2. Handitu grafikoa ⤢ botoiarekin eta alderatu bi lautadak: urtzeak 14 min irauten du (4tik 18ra) eta irakiteak 26 min (44tik 70era). Lurruntzeak urtzeak baino ia bi aldiz energia gehiago behar du: partikulak erabat banantzea garestiagoa da sarean askatzea baino. Irakurri egoera-panelean lautada bakoitzean zer dioen: energia partikulak banantzeko erabiltzen da, ez tenperatura igotzeko.
3. Jarri «Potentzia» +% 50ean, sakatu «Berrabiarazi» eta errepikatu. Urtzeak 28 min irauten du (8tik 36ra) 14ren ordez, baina 0 °C-tan jarraitzen du. Potentzia handiagoak lautada laburtzen du; ez du aldaketa-tenperatura igotzen.
4. Urtzearen erdian, sakatu «Itzali». Errotulua OREKA bihurtzen da eta panelak dio solidoa eta likidoa 0 °C-tan batera daudela. Energia-trukerik gabe, «Substantziaren egoera» barraren proportzioa ez da aldatzen.
5. Berotu gasa izan arte 140 °C-tan, sakatu «Hoztu» eta komentatu hozte-kurba: lautada berberak, orain KONDENTSAZIOA eta SOLIDOTZEA. Aldatu Nitrogenora eta irakurri grafikoan haren tenperaturak, identifikatzeko.
6. Igaro Presioa eta tenperatura modura, CO₂, «Izotz lehorra» adibidea (1 atm, −100 °C). Igo tenperatura: −78 °C inguruan solidoa zuzenean gas bihurtzen da. Puntua sublimazio-lerroaren gainean geratzen da (SOLIDO + GASA) eta, zeharkatzean, panelak SUBLIMAZIOA dio. Kurban ere ikus daiteke: Berotu eta hoztu moduak, «Izotz lehorra (CO₂)» aukerarekin, lautada bakarra du, −78 °C-tan, «LAUTADA: SUBLIMAZIOA» errotuluarekin, likido-tarterik gabe.
7. Denbora badago: Berotu eta hoztu moduan, sakatu «Hoztu» urarekin edo alkoholarekin. Tenperatura −273,15 °C-raino jaisten da eta «ZERO ABSOLUTUA» agertzen da: partikulak geldirik gelditzen dira eta plaka bere kabuz itzaltzen da. Ahalik eta tenperatura baxuena da, eta substantzia guztietan bera da.

### DBHko 3. maila (Fisika eta Kimika): jakintza espezifikorik gabe

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

3. mailako curriculumak ez ditu egoera-aldaketak lantzen. Simulazioak partikula-ereduaren errepaso gisa balio dezake E multzoko «Erreakzio kimikoen interpretazio makroskopikoa eta mikroskopikoa» lantzen hasi aurretik, aldaketa fisikoa (partikula berberak) eta kimikoa (partikula berriak) bereizteko.

### DBHko 4. maila (Fisika eta Kimika): egoera-aldaketak eta presioa

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Indarrak eta presioa fluidoetan: indarrek eta presioak likidoetan eta gasetan dituzten efektuak. Efektu horiek deskribatzen dituzten oinarrizko printzipioak.*». C multzoa: «Energia-transferentziak: lana eta beroa, indarrekin edo tenperatura-diferentziarekin lotutako sistemen arteko energia-transferentziarako modu gisa. […]*».

Curriculumak ez ditu presio atmosferikoa edo fase-diagramak izenez aipatzen; presioak egoera-aldaketetan duen eragina likidoetako eta gasetako presioaren azterketan sartzen da.

**Helburuak.** Fase-diagrama bat irakurtzea. Irakite-tenperatura presioaren mende dagoela azaltzea. Presio-lapikoa eta goi-mendiko egosketa justifikatzea. Puntu hirukoitza eta izotz lehorraren sublimazioa kokatzea.

**Azalpen-sekuentzia (15-20 min).**

1. Presioa eta tenperatura modua, ura, «Itsas maila» adibidea (1 atm, 20 °C): LIKIDOA errotulua. Seinalatu 1 atm-ko lerroa, «0 °C-tan urtzen da» eta «100 °C-tan irakiten du». Ohartarazi presio-eskala trinkotuta dagoela («Nola irakurri fase-diagrama» botoiak azaltzen du).
2. Adibidea sakatu aurretik, egin «Pentsatu eta egiaztatu» ataleko lehen galdera: «Presio honetan, substantzia…» panelak erantzuna emango luke. Sakatu «Everest» (0,33 atm) eta galdetu zein tenperaturatan irakingo duen. Igo tenperatura «Tenperatura» graduatzailearekin: 70 eta 74 °C artean puntua lerroaren gainean dago eta errotulua LIKIDO + GASA da. 74 °C-tik aurrera panelak baieztatzen du 72 °C-tan irakiten duela.
3. «Presio-lapikoa» adibidea (2 atm). «Presio honetan, substantzia…» panelak dio 121 °C-tan irakiten duela. Lotu presio handiagoa egosketa-tenperatura handiagoarekin.
4. Itzuli «Itsas maila» adibidera eta jaitsi presioa bakarrik. 0,023 atm inguruan urak 20 °C-tan irakiten du. Panelak dio: «Presioa jaistean, likidoak irakin egiten du berotu gabe!».
5. «Puntu hirukoitza» adibidea (0,006 atm eta 0 °C): hiru egoerak daude batera eta errotulua PUNTU HIRUKOITZA da. Presio horretatik behera ez dago likidorik; 0,005 atm-tan izotza −2 °C-tan sublimatzen da.
6. Aldatu CO₂-ra. «Aire zabala» (1 atm, 20 °C) gasa da. «Itzalgailua» (65 atm) likidoa da, eta 26 °C-tan irakingo du. 1 atm-tan CO₂-a ez da inoiz likidoa.
7. Aldatu Iodora. «Laborategia» (1 atm, 80 °C) solidoa da, eta 1 atm-tan 114 °C-tan urtuko litzateke. «Presio txikia» (0,01 atm, 80 °C) gasa da: 0,12 atm-tik behera iodoa sublimatu egiten da. Galdetu zergatik ikusten diren lurrun moreak likidorik gabe hodi ireki batean iodoa berotzean: lurruna airean barreiatzen da, eta iodoaren presioa oso txikia izaten jarraitzen du.

### Batxilergoko 1. maila: noizbehinkako errepasoa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

Simulazioa errepaso gisa egokitzen da G multzoko «Sistema baten aldagai termodinamikoak, baldintzen arabera: esperimentatzen dituen tenperatura-aldaketen zehaztapena eta ingurunearekin gertatzen diren energia-transferentziak» lantzean. Lautada batean beroa sartzen da eta tenperatura ez da aldatzen: egoera-panelak energia partikulak banantzeko erabiltzen dela dio, eta horrek barne-energia handitzen dela eztabaidatzeko aukera ematen du. Erakarpenen laukiak («Partikulen ikuspegia» atalean) zubi gisa balio du B multzoko «Atomoen eta ioien egonkortasunari buruzko teoriak: elementuen arteko loturen sorrera aurreikustea, horiek irudikatzea eta sustantzia kimikoen propietateak ondorioztatzea» jakintzarako, uraren 100 °C-ak eta nitrogenoaren −196 °C-ak alderatuz.

### Batxilergoko 2. maila (Kimika): noizbehinkako errepasoa

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

Diagraman, edozein lerroren gainean edo puntu hirukoitzean, partikulek beren egoera trukatzen dute 0,65 s-ro, eta eraztun etenarekin markatzen dira. C multzoko «Oreka kimikoa prozesu dinamiko gisa» irudikatzen du, erreakziorik behar izan gabe. Uraren, etanolaren eta nitrogenoaren irakite-tenperaturak B multzoko «Molekulen arteko indarrak lotura kimikoaren ezaugarrien eta molekulen geometriaren arabera» eta «Konposatu molekularren propietate makroskopikoak» jakintzetarako sarrera dira.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere egoeraz aldatzean partikulak aldatzen direlako ideia du jomugan, baita beroaren eta tenperaturaren arteko nahasmena ere. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Berotzen jarraitzen badut, irakiten ari den urak tenperaturaz igotzen jarraitzen du» | Irakitean tenperatura konstante mantentzen da | Ura +% 100ean: termometroa 100 °C-n geratzen da 44tik 70 min-era, eta grafikoak «tenperatura konstantea» errotulatzen du |
| «Su handiagoarekin urak tenperatura handiagoan irakiten du» | Potentziak lautada laburtzen du, baina ez du irakite-tenperatura aldatzen | Alderatu +% 100 eta +% 50: irakiteak 26 min irauten du 52ren ordez, eta 100 °C-tan jarraitzen du |
| «Irakiten ari den uraren burbuilak airea dira» | Substantzia bera dira, gas egoeran | Begiratu partikula-ereduari IRAKITEA bitartean: likidoaren partikulak gas gisa ihes egiten dute. Ontzia itxita dago eta ez dago beste partikularik |
| «Urtzean edo lurruntzean, partikulak dilatatu, biguntzen edo aldatu egiten dira» | Partikulak berberak dira; haien ordena, banantzea eta mugimendua aldatzen dira | Ibili uraren kurba osoa: beti daude 96 H₂O molekula berberak. Irakurri «Funtsezko kontzeptuak» |
| «Solido batean partikulak geldirik daude» | Solidoaren partikulek beren posizioaren inguruan bibratzen dute, zenbat eta beroago, orduan eta gehiago | Sakatu «Itzali» izotza −30 °C-tan dagoela eta ikusi bibratzen jarraitzen dutela: plaka itzalita, tenperatura ez da aldatzen. Sakatu «Hoztu» eta ikusi gero eta mantsoago bibratzen dutela, zero absolutuan (−273,15 °C) geldirik gelditu arte |
| «Gas baten partikulen artean airea dago» | Partikulen artean hutsa bakarrik dago | Ur-lurruna 120 °C-tan: partikula-eredua hutsik dago haien artean |
| «Solido bat berotzean, beti urtzen da gas bihurtu aurretik» | Badira substantziak 1 atm-tan solidotik gasera zuzenean igarotzen direnak | Izotz lehorra (CO₂) Berotu eta hoztu moduan: lautada bakarra −78 °C-tan, SUBLIMAZIOA, eta ontzian ez da inoiz likidorik agertzen |
| «Hoztea hotza gehitzea da» | Hoztea energia ateratzea da | Potentzia −% 50ean: plakaren errotuluak «Hozten % 50 · energia ateratzen da» dio, eta panelak azaltzen du partikulek energia galtzen dutela eta mantsoago mugitzen direla |
| «Urak beti 100 °C-tan irakiten du» | Irakite-tenperatura presioaren mende dago | Uraren diagrama: «Everest» adibidean 72 °C-tan irakiten du, eta «Presio-lapikoa» adibidean 121 °C-tan |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak lautadak eta partikula-eredua ondo ikustea lehenesten du, eta horretarako energiak eta denborak eskalatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Energia berdinak substantzia guztietarako.** Urtzeak 14 unitate xurgatzen ditu eta lurruntzeak 26, likidoa duten substantzia guztietan; izotz lehorrean, sublimazioak biak batera xurgatzen ditu, 40. Hiru berotze-tarteek 50 unitate banatzen dituzte, tarte bakoitzean tenperatura zenbat igotzen den kontuan hartuta. Tenperaturak benetakoak dira; errealitatean substantzia bakoitzak bere bero espezifikoak eta ezkutuak ditu.
2. **Tarteen arteko proportzioak ez dira errealak.** Lurruntzeak 26 unitate xurgatzen ditu, urtzearen 14en aldean: 1,9 aldiz gehiago, gutxi gorabehera. Benetako uretan 6,8 aldiz gehiago da (2257 eta 334 J/g). Nahikoa da «energia gehiago» esatea.
3. **Likidoak beti bikoitza behar du gradu bakoitzeko.** Likidoa duten substantzietan, likidoak solidoak eta gasak baino energia bikoitza behar du gradu bakoitzeko, eta, beraz, kurbaren tarte hori ez da hain malkartsua. Uraren kasua da (4,18 eta 2 J/g·°C inguru), baina alkoholean, nitrogenoan edo burdinan benetako proportzioa bestelakoa da. Maldak uraren barruan alderatu daitezke, ez substantzien artean.
4. **Denbora ez da erreala.** Grafikoaren ardatzeko «min» bakoitzak 0,8 benetako segundo inguru irauten du, eta ez dago abiadura-botoirik. Ura +% 100ean, kurba osoak (250 °C-raino) 89 min irauten du, minutu erreal bat baino zertxobait gehiago; +% 50ean, 177 min. Denbora-zifrek tarteak elkarren artean alderatzeko baino ez dute balio.
5. **Estalki mugikor batek 1 atm mantentzen du.** Ontzia libreki mugitzen den estalki batekin itxita dago; beraz, presioa ez da aldatzen eta lautadak 1 atm-koak dira. Ontzi zurrun batean presioa igo egingo litzateke lurruna sortzean, eta ez legoke 100 °C-ko lautadarik; ontziaren errotuluak («ontzi itxia · estalki mugikorra 1 atm-an») eta «?» botoiko oharrak adierazten dute. Gainera, ez da gasik agertzen irakite-tenperatura arte: haren azpiko lurrunketa ez da irudikatzen. Komeni da hori zehaztea zabalduta dagoen arropari buruz hitz egitean.
6. **Zero absolutua idealizazio bat da.** Eredu klasikoarekin, −273,15 °C-tan partikulak geldirik gelditzen dira eta ezin da energia gehiago atera. Errealitatean zero absolutua ez da lortzen eta partikulek bibrazio txiki bat gordetzen dute. Gainera, muturrera hurbildu ahala solidoak energia gutxiago behar du gradu bakoitzeko (errealitatean bezala, bero-ahalmena jaisten baita), baina arau oso sinplifikatu batekin, zero absolutura iristeak segundo batzuk baino ez eramateko.
7. **Astindua ez dago tenperatura absolutuaren mende.** Likidoak eta gasak bere astindua tarte propio baten barruan banatzen dute, substantzia bakoitzaren aldaketa-tenperaturen artean. −190 °C-ko nitrogeno gasa 120 °C-ko ur-lurrunaren berdin mugitzen da. Solidoan, bibrazioa zeroraino jaisten da zero absolutuan. Substantziak alderatzeko, erabili termometroa, ez partikula-eredua.
8. **Beti 96 partikula daude eta haien tamaina orientagarria da.** Izotzean partikulak ur likidoan baino zertxobait urrunago daude, eta horregatik flotatzen du izotzak; gainerako substantzietan sarea trinkoa da. Ereduan solidoa beti hondoan dago; ontzian, aldiz, izotzak flotatu egiten du. Uraren, nitrogenoaren, CO₂-aren eta iodoaren molekulek benetako forma dute, baina atomoen tamainak orientagarriak dira, eta alkohola esfera gisa marrazten da ikuspegia ez kargatzeko.
9. **Fase-diagrama eskematikoa da.** Presioa eskala logaritmikoan doa. Uraren urtze-lerroak benetako malda du (−0,0075 °C/atm), baina 5 atm-tan −0,03 °C-raino baino ez da jaisten, eta bertikala dirudi. Ez du balio anomalia hori erakusteko. CO₂-aren diagrama bere puntu kritikoa (31 °C eta 73 atm) baino lehen amaitzen da: lurruntze-kurba 30 °C-tan eta 71,5 atm-tan amaitzen da. Iodoan, kurbak haren puntu hirukoitzera, 1 atm-ko irakitera eta 25 °C-ko lurrun-presiora (0,0004 atm) egokitzen dira; urtze-lerroaren malda gutxi gorabeherakoa da.
10. **Lerroek lodiera dute.** Puntua lerro baten gainean dago lerrotik oso gertu badago (eta puntu hirukoitzean, harengandik zertxobait gertuago badago). Horregatik agertzen da «LIKIDO + GASA» tarte batean, 70etik 74 °C-ra Everesten. Lerroaren gainean partikulak erdibana banatzen dira, errealitatean proportzioa emandako energiaren mende dagoen arren.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/cambios-estado/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 1. edo 2. maila (Natura Zientziak), 1. saioa | Hasi aurretik, 1., 2., 4. eta 5. jarduerak, Aplikatu ikasitakoa, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat |
| DBHko 1. edo 2. maila (Natura Zientziak), 2. saioa | 3. eta 6. jarduerak (3.a egoera-panelarekin) | Saio erdi bat |
| DBHko 4. maila | 1. eta 3. jarduerak errepaso gisa, eta Gehiago jakiteko, fase-diagramarekin | Saio bat |

«Hasi aurretik» taulak ideia okerren taulako sei aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Denborak grafikoaren ardatzean irakurtzen dira eta potentziaren eta «Berrabiarazi» noiz sakatzen den araberakoak dira; soluzioetakoak plaka +% 100ean dagoela emanda daude (eta +% 50ean 3. jardueran). Estekek simulazioa martxan irekitzen dute; beraz, komeni da «Berrabiarazi» sakatzea hasieratik hasteko.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) eta b) Tenperatura 100 °C-n geratzen da irakiten ari den bitartean, edozein potentziarekin (1. eta 3. jarduerak). c) Ur-lurruna dira (2. jarduera). d) Partikulak berberak dira; haien ordena, banantzea eta mugimendua aldatzen dira (2. jarduera). e) Beren posizioaren inguruan bibratzen dute (2. jarduera). f) Presioaren mende dago (Gehiago jakiteko) |
| 1. jarduera | 4 min inguruan hasten da urtzen 0 °C-tan, eta 18 min inguruan amaitzen da, 0 °C-tan; 44 min inguruan hasten da irakiten 100 °C-tan, eta 70 min inguruan amaitzen da. Grafikoak bi tarte lau (lautada) ditu: tenperatura ez da aldatzen urtzean ez irakitean. Irakiteak (26 min) urtzeak (14 min) baino ia bi aldiz gehiago irauten du |
| 2. jarduera | Solidoa: sarean ordenatuta, beren lekuan bibratzen dute, lotura sendoak. Likidoa: hurbil baina desordenatuta, irristatu egiten dira, lotura ahulak. Gasa: oso bananduta, azkar eta lerro zuzenean mugitzen dira, loturarik gabe. Partikulak ez dira aldatzen; haien ordena, banantzea eta mugimendua aldatzen dira. Burbuilak ura bera dira, gas egoeran. Gasaren partikulen artean hutsa dago |
| 3. jarduera | 100 °C-tan irakiten du bi potentziekin. Irakiteak 26 min inguru irauten du +% 100ekin, eta 52 min inguru +% 50ekin. Potentzia handiagoak lautada laburtzen du, baina ez du tenperatura igotzen: irakitean energia partikulak banantzen erabiltzen da, ez tenperatura igotzen |
| 4. jarduera | Kondentsazioa 100 °C-tan (tantak estalkian) eta solidotzea 0 °C-tan (izotza sortzen da). Hoztea ez da hotza gehitzea: energia ateratzea da, eta plakaren errotuluak «energia ateratzen da» dio |
| 5. jarduera | Ura: 0 eta 100 °C, likidoa 20 °C-tan. Alkohola: −114 eta 78 °C, likidoa. Nitrogenoa: −210 eta −196 °C, gasa. Burdina: 1538 eta 2862 °C, solidoa. Substantzia bakoitzari dagozkio eta ez daude kantitatearen mende; beraz, substantziak identifikatzeko balio dute |
| 6. jarduera | Lautada bakarra, −78 °C-tan (simulazioan, −78,5 °C): SUBLIMAZIOA. Ez da likidorik agertzen. Presio atmosferikoan CO₂ solidoa zuzenean gas bihurtzen da; beraz, busti gabe hozten du |
| Aplikatu ikasitakoa | 1) Urtzea, lurruntzea eta sublimazioa: energia eman behar da. Solidotzea, kondentsazioa eta alderantzizko sublimazioa: energia kendu behar da. 2) 120tik 100 °C-ra jaisten den gasa, kondentsazio-lautada 100 °C-tan, likidoa 100etik 0 °C-ra, solidotze-lautada 0 °C-tan, solidoa 0tik −20 °C-ra. 3) Alkohola (etanola); 0 °C-tan likidoa da. 4) Biak 100 °C-tan daude; su biziko lapikoa lehenago lurruntzen da |
| Gehiago jakiteko | 1) 72 °C inguruan: urak tenperatura txikiagoan irakiten du, eta pasta okerrago egosten da. 2) 121 °C: ur likidoak tenperatura handiagoa hartzen du eta lehenago egosten du. 3) 0,023 atm inguruan |
