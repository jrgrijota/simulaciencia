# Irakaslearen gida: zirkuitu elektrikoen simulazioa

## Laburpena

Zirkuitu elektrikoen simulazioa zurezko taula bat duen eszena da: elikadura-iturri bat, bonbillak (edo erresistentziak), amperemetroak, voltmetro bat eta labana-etengailu bat, elektroiak mugitzen ikus daitezkeen kableekin lotuta. Hartzaile bakoitzaren tentsioa, intentsitatea eta potentzia erakusten ditu, eta, alboan, kablea «barrutik», grafiko edo taula bat, zigiluak eta erronkak. Hiru modu ditu: Ohm-en legea, hartzaile batekin eta neurgailuekin; hartzaileak seriean; eta hartzaileak paraleloan. Euskadin DBHko 3. mailako Fisika eta Kimikan erabiltzen da batez ere, curriculumak han kokatzen baititu zirkuitu elektrikoak, eta noizbehinka DBHko 4. mailan eta Batxilergoko 1. mailan.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-circuitos](https://jrgrijota.github.io/simulacion-circuitos/) |
| Mailak | DBHko 3. maila, Fisika eta Kimika (erabilera nagusia); noizbehinkako erabilera DBHko 4. mailan eta Batxilergoko 1. mailan |
| Irakasgaia | Fisika eta Kimika |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta (bi saio 3. mailan) |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Pantaila estuetan eszena zutabe bakarrean geratzen da (taula, kontrolak, panela, kablea barrutik eta grafikoa, goitik behera); azaltzeko, hobe da pantaila handi bat |
| Aurretiko ezagutzak | Materia elektroiak dituzten atomoz osatuta dago. Ohm-en legerako, hiru magnitudeko formula batean askatzea eta grafiko bat irakurtzea |
| Irisgarritasuna | Lau gai «Ezarpenak» engranajean (SimulaCiencia, Iluna, Argia eta Kontraste handia), pantaila osoa, «Elektroiak» etengailua animazioa ezkutatzeko, teklatua (zuriune-barra, Sartu, 1, 2, 3, R eta Esc) eta pantaila-irakurgailuek irakurtzen dituzten mezuak. Taulako bonbillak eta etengailua teklatuaz ere erabil daitezke |

## Nola dabil simulazioa

Pantaila hiru eremuko eszena bat da. Ezkerrean taula dago, aparatuekin, eta azpian kontrolak. Eskuinean, goitik behera, egoera-panela, kablea barrutik erakusten duen eredua eta grafikoa (edo taula) daude. Goiburuan, «Ohm-en legea», «Seriean» eta «Paraleloan» moduen karrila, eta, berehala azpian, «Hartzailea» («Bonbillak» edo «Erresistentziak»), «Ikuspegia» («Muntaia» edo «Eskema»), moduaren ideia laburbiltzen duen esaldi bat, «Ikasgelarako esteka» eta «Berrabiarazi». Aldaketak berehala ikusten dira: ez da ezer sakatu behar zirkuituak «funtziona» dezan.

| Modua | Irakasleak zer kontrolatzen duen | Zer erakusten duen |
| --- | --- | --- |
| Ohm-en legea | «Iturriaren tentsioa», 0tik 12 V-ra, 0,5eko urratsetan (6,0 V-n hasten da). «Erresistentzia R», 5etik 100 Ω-ra, 5eko urratsetan (20 Ω-n hasten da). «Neurketa idatzi» eta «Neurketak ezabatu» | Elikadura-iturria, amperemetroa seriean, bonbilla bat (edo erresistentzia bat) bere bi aldeetara konektatutako voltmetroarekin, eta etengailua. Panelean, V, I, R, V / I eta P. Azpian, «Intentsitatea I (A)» grafikoa tentsioaren aurka V edo «Idatzitako neurketak» taula |
| Seriean | «Tentsioa» (0–12 V), «R₁», «R₂» eta «R₃» (5–100 Ω; 10, 20 eta 30 Ω-n hasten dira), «Hartzaileak» (2 edo 3; 3an hasten da) eta «Konektatuta» ataleko R₁, R₂ eta R₃ botoiak | Hartzaileak bata bestearen atzean, sarreran amperemetro batekin («A₁ · sartzen da») eta irteeran beste batekin («A₂ · irteten da»). Hartzaile bakoitzaren ondoan, haren V, I eta P. Azpian, «Tentsioak (V)» eta «Intentsitateak (A)» barrak edo «Hartzaileak» taula |
| Paraleloan | Seriean moduko kontrol berberak | Hartzaile bakoitza bere adarrean, goiko eta beheko kableen artean, bere balioak alboan dituela, eta amperemetro bakarra, «A · guztira», lerro nagusian. Barra berberak edo taula bera |
| Hiru moduetan | «Ireki etengailua» eta «Itxi etengailua». «Elektroiak» etengailua (hasieran aktibatuta). «Hartzailea»: «Bonbillak» edo «Erresistentziak». «Ikuspegia»: «Muntaia» edo «Eskema» | Bonbillek distira handiagoa dute zenbat eta potentzia handiagoa izan; erresistentziek koloretako bandak dituzte eta «berotu egiten da» errotulua, bere potentziarekin. «Eskema»-k zirkuitu bera marrazten du liburuko ikurrekin |

Etengailua bere botoiarekin, taulako labana sakatuta edo zuriune-barrarekin irekitzen eta ixten da. «Seriean» eta «Paraleloan», hartzaile bat kentzeko eta berriz jartzeko, «Konektatuta» ataleko R₁, R₂ eta R₃ botoiak erabiltzen dira, edo taulan sakatzen da, edo 1, 2 eta 3 teklak erabiltzen dira; haren lekuan bi borne huts geratzen dira, eta «R₂ kenduta · 0 A» errotulua. «Ohm-en legea» moduan, Sartu teklak neurketa bat idazten du. R teklak berrabiarazten du. Berrabiaraztean modua mantentzen da, baina hasierako balioak itzultzen dira, eta modua aldatzean tentsioa eta erresistentziak mantentzen dira.

### Bost elementuk eusten diote azalpenari

- **Taula.** Elikadura-iturriak tentsio-maneta bat eta bi borne ditu: gorria + poloa da eta beltza − poloa. Kable gorria eta beltza hitzarmen bat besterik ez dira, bornea ez nahasteko: barrutik berdinak dira. Elektroiak oso handituta dauden puntu urdinak dira, kableetatik −-tik +-ra doazenak (etengailua irekitzean geldirik geratzen dira, ez dira desagertzen). Gezi laranjek korrontearen noranzko konbentzionala adierazten dute, +-tik −-ra. Taularen behealdean bi noranzkoak azaltzen dituen legenda bat dago. Neurgailuek pantaila dute, irakurketarekin, eta errotulu bat («amperemetroa», «voltmetroa»).
- **Egoera-panela.** Errotulu batek zer gertatzen den esaten du, esaldi batek azaltzen du, eta azpian datuak doaz, bere ikurrarekin. «Ohm-en legea» moduan: «ZIRKUITU ITXIA» («bonbilak distira egiten du» edo «erresistentzia berotu egiten da»), «PIZTEN DA» ixten denetik hasi eta segundo batzuetan, «ZIRKUITU IREKIA», «TENTSIORIK GABE» (0 V-rekin) eta «ZUZEN BAT». «Seriean»: «BIDE BAKARRA», «PIZTEN DIRA», «GUZTIAK ITZALTZEN DIRA» eta «ZIRKUITU IREKIA». «Paraleloan»: «PARALELOAN», «PIZTEN DIRA», «BESTEAK JARRAITZEN DUTE», «BIDERIK GABE» (guztiak kenduta) eta «ZIRKUITU IREKIA». Datuak hauek dira: «tentsioa V», «intentsitatea I», «erresistentzia R», V / I, «potentzia P» eta «neurketak» kopurua (Ohm-en legea); seriean, «intentsitatea I», V₁ + V₂ + V₃ batura, «R baliokidea», «sartzen da (A₁)», «irteten da (A₂)» eta «potentzia osoa»; paraleloan, «V bakoitzean», I₁ + I₂ + I₃ batura, «R baliokidea», I bakoitza eta «potentzia osoa».
- **«Eredua: horrela irudikatzen dugu kablea barrutik».** «1» zenbakia duen zirkulu puntuzko batek taulan markatzen du hemen handitzen den kable-zatia: «bere lekuan dardaraka» dauden kobre-ioiak eta «oso poliki aurrera doaz» elektroi askeak. Azpian, 1 mm²-ko kobrezko kable batean elektroiek duten «benetako abiadura» eta zenbat pasatzen diren «segundo bakoitzean»: 0,300 A-rekin 0,02 mm/s inguru eta 1,9 · 10¹⁸ elektroi segundoko. Korronterik gabe «geldirik: ez dago korronterik» jartzen du.
- **Grafikoa eta taula.** «Grafikoa» · «Taula» karrilak datuak nola ikusi aukeratzen du, eta ⤢ botoiak grafiko bakoitza taularen gainean handitzen du (✕ edo Esc itzultzeko). «Ohm-en legea» moduan, idatzitako neurketa bakoitza grafikoko puntu bat da, eta erabilitako erresistentzia bakoitzaren I = V / R zuzena marrazturik geratzen da; zirkulu batek uneko funtzionamendu-puntua markatzen du. Intentsitatearen eskala tarteka aldatzen da (0,15, 0,3, 0,6, 1,2 edo 2,5 A arte) eta beti dago errotulatuta. «Idatzitako neurketak» taulak (Zk., R, V, I eta V / I) 12 errenkada arte gordetzen ditu, eta panel txikian azken lau bakarrik sartzen dira: guztiak ikusteko, ⤢-rekin handitu behar da. «Seriean» eta «Paraleloan», «Tentsioak (V)» eta «Intentsitateak (A)» barrek barra bat dute hartzaile bakoitzeko eta beste bat: «iturria» tentsioetan eta «guztira» intentsitateetan. Azkena besteen batura denean, pilatuta marrazten da. Kendutako hartzaile batek hutsune puntuzko bat uzten du. «Hartzaileak» taulak bakoitzaren R, V, I eta P ematen ditu, eta, azken errenkadan, «iturria», guztizkoekin.
- **Zigiluak eta erronkak.** Lau zigilu ateratzen dira taularen gainean segundo batzuetan: «ZUZEN BAT!» («Ohm-en legea» moduan, R berarekin eta bost tentsio desberdinekin bost neurketa idaztean), «GUZTIAK BATERA!» («Seriean» edo «Paraleloan», bi bonbilla edo gehiagorekin etengailua ixtean), «GUZTIAK ITZALTZEN DIRA!» (hartzaile bat seriean kentzean) eta «BESTEAK JARRAITZEN DUTE!» (bat paraleloan kentzean). Gainera, «★ Erronkak» aukerak bost erronka aukerako irekitzen ditu, nabigatzaile horretan bakarrik gordetzen direnak: «Zehazki 0,5 A» («Ohm-en legea» moduan, bi modu desberdinetan), «Bi zuzen» (bost neurketa R batekin eta beste bost beste batekin), «Atzekoak distira gehien egiten du» («Seriean», R₃ gehien distiratzen duena), «Alderantziz» («Paraleloan», R₃ gehien distiratzen duena) eta «10 Ω-eko R baliokidea» («Paraleloan», bi hartzailerekin). R₃ duten bi erronkek erresistentzien ordena aldatzera behartzen dute; 10, 20 eta 30 Ω seriean R₃-k jada distira gehien egiten du, beraz aldatu egin behar dira eta berriz ordenatu.

Laguntza-panel bat ere badu («?», «Zer ikusten da?» izenburuarekin), modu bakoitzaren ideiarekin, formulekin eta sarri nahasten diren zazpi ideiarekin, eta «Ikasgelarako esteka»: uneko egoeran simulazioa irekitzen duen esteka kopiatzen du (modua, tentsioa, erresistentziak, kendutako hartzaileak, etengailua eta ikuspegia), ikasgela birtualean edo fitxa batean itsasteko.

### Erreferentziako balioak

6,0 V-rekin eta «Bonbillak» hartzaileekin. Eszenak R baliokidea hamarren batekin erakusten du, eta intentsitateak hiru hamartarrekin.

| Egoera | R baliokidea | Intentsitate osoa | Potentzia osoa |
| --- | --- | --- | --- |
| «Ohm-en legea», 20 Ω | 20 Ω | 0,300 A | 1,80 W |
| «Seriean», 10, 20 eta 30 Ω | 60 Ω | 0,100 A | 0,60 W |
| «Seriean», 10, 20 eta 30 Ω, R₂ gabe | ∞ (moztuta) | 0,000 A | 0,00 W |
| «Paraleloan», 10, 20 eta 30 Ω | 5,5 Ω (5,45 Ω) | 1,100 A | 6,60 W |
| «Paraleloan», 10, 20 eta 30 Ω, R₂ gabe | 7,5 Ω | 0,800 A | 4,80 W |
| «Paraleloan», 10 eta 20 Ω-ko 2 hartzaile | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |
| «Seriean», 20 Ω-ko 3 bonbilla | 60 Ω | 0,100 A | 0,60 W |
| «Paraleloan», 20 Ω-ko 3 bonbilla | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |

## Maila bakoitzean nola erabili

DBHko 3. mailan, simulazioak zirkuitu elektrikoa, haren elementuak eta magnitude elektrikoak neurgailuekin aurkezteko balio du, eta gero Ohm-en legea eta erresistentzien elkarketa seriean eta paraleloan lantzeko. DBHko 4. mailan eta Batxilergoko 1. mailan noizbehinka erabiltzen da. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Euskadin zirkuitu elektrikoak DBHko 3. mailako jakintza dira; DBHko 1. eta 2. mailetako Natura Zientziek energia orokorrean lantzen dute, elektrizitatea aipatu gabe. Horregatik, bi sekuentziak 3. mailan daude, bi saiotan.

### DBHko 3. maila (Fisika eta Kimika): zirkuitua, magnitude elektrikoak eta Ohm-en legea

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa: «Materiaren izaera elektrikoa: gorputzen elektrizazioa, zirkuitu elektrikoak eta energia elektrikoa lortzeko bideak. Energia aurrezteko beharraren eta ingurumenaren kontserbazio jasangarriaren inguruko kontzientziazioa.*». A multzoa: «Hizkuntza zientifikoa: Nazioarteko Sistemaren unitateak eta hauen sinboloak. Oinarrizko tresna matematikoak hainbat zientzia- eta ikas-egoeratan.*» eta «Ikaskuntza zientifikorako hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak: materialak, substantziak eta tresna teknologikoak.*».

Curriculumak ez ditu Ohm-en legea, korronte zuzena edo erresistentzien elkarketa izenez aipatzen; 3. mailako «zirkuitu elektrikoen» ohiko edukia dira.

**Helburuak.** Zirkuitu baten elementuak eta haien ikurrak ezagutzea. Tentsioa, intentsitatea eta erresistentzia bereiztea, haien unitateekin. Amperemetroa eta voltmetroa nola konektatzen diren jakitea. Korronte zuzena noranzko bakarrean mugitzen diren elektroien mugimendu gisa azaltzea. Ohm-en legea esperimentalki egiaztatzea eta grafiko batean irudikatzea. Bi edo hiru erresistentziaren erresistentzia baliokidea kalkulatzea, seriean eta paraleloan.

**Azalpen-sekuentzia, 1. saioa: zirkuitua eta magnitudeak (15-20 min).**

1. «Ohm-en legea» modua, hasierako balioekin. Seinalatu elikadura-iturria (borne gorria +, borne beltza −), labana-etengailua, kableak eta bonbilla. Sakatu «Eskema» «Ikuspegia» atalean eta marraztu arbelean liburuko ikurrak; iturriaren ikurrean, plaka luzea + poloa da. Itzuli «Muntaia»ra.
2. Sakatu «Ireki etengailua». Bonbilla itzali egiten da, panelak «ZIRKUITU IREKIA» dio eta elektroiak geldirik geratzen dira, baina kableetan jarraitzen dute: ez dira iturritik ateratzen, lehendik zeuden han. Amperemetroak 0,000 A markatzen du. Sakatu «Itxi etengailua»: «PIZTEN DA» agertzen da eta elektroi guztiak batera abiatzen dira.
3. Irakurri aparatuak. Amperemetroak, seriean, intentsitatea neurtzen du: 0,300 A. Azaldu intentsitatea segundo bakoitzean pasatzen den karga dela (I = q / t): 0,3 C segundoko, 18 C minutu batean. Voltmetroak, bonbillaren bi aldeetara konektatuta, tentsioa neurtzen du: 6,00 V. Idatzi unitateak: volta (V), amperea (A) eta ohma (Ω).
4. Igo «Iturriaren tentsioa» 12 V-ra. Intentsitatea bikoiztu egiten da (0,600 A), elektroiak bi aldiz azkarrago doaz eta bonbillak gehiago distiratzen du. Jaitsi 0 V-ra: «TENTSIORIK GABE» agertzen da, iturriak ez ditu elektroiak bultzatzen eta ez dago korronterik.
5. Azaldu korronte zuzena: elektroiak beti noranzko berean mugitzen dira, −-tik +-ra. Hitzarmenez, korrontearen noranzkoa aurkakoa da, +-tik −-ra, gezi laranjek markatzen duten bezala. Begiratu kablea barrutik erakusten duen ereduari: elektroi askeak benetan 0,02 mm/s inguru aurreratzen dira, oso poliki, eta, hala ere, bonbilla berehala pizten da, denak batera abiatzen direlako.
6. Igaro «Seriean» modura eta gero «Paraleloan» modura, eta kendu bakoitzean R₂ bonbilla («Konektatuta» ataleko R₂ botoia edo bonbillan sakatuta). Seriean «GUZTIAK ITZALTZEN DIRA!» agertzen da eta guztiak itzaltzen dira; paraleloan, «BESTEAK JARRAITZEN DUTE!». Galdetu nola egongo diren konektatuta etxeko argiak.

**Azalpen-sekuentzia, 2. saioa: Ohm-en legea eta erresistentzien elkarketa (15-20 min).**

1. «Ohm-en legea» modua, R = 20 Ω-rekin. Planteatu galdera: nola aldatzen da intentsitatea tentsioa aldatzean? Eraman «Iturriaren tentsioa» 2, 4, 6, 8, 10 eta 12 V-ra, eta sakatu «Neurketa idatzi» bakoitzean. Bosgarren neurketa idaztean «ZUZEN BAT!» zigilua ateratzen da. Sakatu «Taula» eta handitu ⤢-rekin: 0,100, 0,200, 0,300, 0,400, 0,500 eta 0,600 A ematen ditu, eta V / I zutabeak beti 20 Ω balio du.
2. Itzuli «Grafikoa»ra: puntuek jatorritik igarotzen den zuzen bat osatzen dute. Tentsioa eta intentsitatea proportzionalak dira, eta konstantea erresistentzia da: V = I · R.
3. Aldatu «Erresistentzia R» 40 Ω-ra eta idatzi 4, 8 eta 12 V: 0,100, 0,200 eta 0,300 A. Zuzen berriak maldaren erdia du (0,025 A/V, 0,050 A/V-ren aldean): erresistentzia handiagoarekin, korronte gutxiago pasatzen da tentsio berarekin. 40 Ω-rekin bost neurketa desberdin eginez gero (adibidez, hiruez gain, 2 eta 6 V), «Bi zuzen» erronka betetzen da.
4. Planteatu problema bat: zer erresistentziak pasarazten ditu 0,240 A 12 V-ko iturri batekin? R = 12 / 0,24 = 50 Ω. Egiaztatu graduatzailearekin.
5. «Seriean» modua, hasierako balioekin (6,0 V; 10, 20 eta 30 Ω). Intentsitatea berdina da hiruretan, 0,100 A, eta tentsioek, 1,00, 2,00 eta 3,00 V, iturriaren 6,0 V-ak batzen dituzte: «iturria» barra pilatuta dago. R baliokidea = 10 + 20 + 30 = 60 Ω, eta I = 6 / 60 = 0,100 A. Kendu R₂: bide bakarra mozten da eta ez dabil korronterik bateetatik ere; panelak dio hutsunearen muturren artean 6,0 V daudela.
6. «Paraleloan» modua, balio berberekin. Guztiek 6,0 V dituzte, eta intentsitateek, 0,600, 0,300 eta 0,200 A, 1,100 A batzen dituzte. 1 / R baliokidea = 1/10 + 1/20 + 1/30; beraz, R baliokidea = 5,45 Ω (eszenak 5,5 Ω erakusten du), txikiena baino txikiagoa. Kendu R₂: beste adarrak ez dira aldatzen, eta intentsitate osoa 0,800 A-ra jaisten da (R baliokidea = 7,5 Ω).
7. Aukerakoa, «★ Erronkak» erabiliz: «10 Ω-eko R baliokidea» «Paraleloan» bi hartzailerekin (20 Ω-ko bi, edo 15 Ω-ko bat eta 30 Ω-ko bat) eta «Zehazki 0,5 A» «Ohm-en legea» moduan.

### DBHko 1. eta 2. mailak (Natura Zientziak): erabilera mugatua

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

C multzoak «Energiaren etxeko erabilerarekin eta erabilera industrialarekin zerikusia duten hipotesien diseinu eta egiaztapen esperimentala, energiaren forma guztiak eta horien arteko eraldaketak aintzat hartuta.*» jakintza du, elektrizitatea izenez aipatu gabe. Simulazioak, kalkulurik gabe, bonbillak energia elektrikoa argi eta bero bihurtzen duela erakusteko balio dezake (3. mailako lehen saioko 1., 2. eta 6. urratsak).

### DBHko 4. maila (Fisika eta Kimika): noizbehinkako erabilera

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

C multzoan agertzen da «Energia gure munduan: eguneroko bizitzan kontsumitutako energiaren balioespena, informazio egiaztatua bilatuz, esperimentatuz eta arrazoiketa zientifikoa eginez […].*». Simulazioak hartzaile bakoitzaren potentzia ematen du (P = V · I), eta kontsumitutako energia E = P · t formularekin balioesteko balio du. Adibidez, «Ohm-en legea» moduko bonbillak, 6 V-rekin eta 20 Ω-rekin, 1,80 W kontsumitzen ditu; ordubetean 1,80 W · 3600 s = 6480 J dira. 20 Ω-ko hiru bonbilla berdinekin 6 V-tan, paraleloan bakoitzak 1,80 W kontsumitzen ditu, eta seriean 0,20 W baino ez: bederatzi aldiz gutxiago; horregatik distiratzen dute askoz gutxiago seriean. Ez du energia kWh-tan lantzen, ezta fakturaren kostua ere.

### Batxilergoko 1. maila: noizbehinkako errepasoa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

G multzoak «Lan- eta potentzia-kontzeptuak: eguneroko ingurunearen sistema mekanikoen edo elektrikoen energia-kontsumoari eta errendimenduari buruzko hipotesiak egitea» jakintza du. «Hartzaileak» taulak potentzia osoa hartzaile bakoitzaren potentzien batura dela egiaztatzeko aukera ematen du, bai seriean bai paraleloan, eta P = V · I = I² · R = V² / R errepasatzeko.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere korrontea hartzaileetatik pasatzean «gastatzen» delako ideia du jomugan, baita iturriak beti korronte bera ematen duelako ideia ere. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Korrontea bonbilletan gastatzen da: azkenera gutxiago iristen da» | Seriean intentsitatea berdina da zirkuituko puntu guztietan; eraldatzen dena energia da | «Seriean» modua: A₁ eta A₂-k gauza bera markatzen dute, 0,100 A, eta intentsitatea 0,100 A da hiru bonbilletan |
| «Elektroiak iturritik ateratzen dira eta denbora behar dute bonbillara iristeko» | Elektroiak kable guztietan daude lehendik; etengailua itxitakoan denak batera jartzen dira mugimenduan | «Ireki etengailua» eta «Itxi etengailua»: elektroiak zirkuitu osoan batera gelditzen eta abiatzen dira; «GUZTIAK BATERA!» zigiluak gogorarazten du seriean eta paraleloan |
| «Elektroiak lasterka doaz kablean» | Oso poliki aurreratzen dute, milimetroaren ehunen batzuk segundoko; seinalea ez da bidaiatzen duen elektroi bat | Kablea barrutik erakusten duen ereduan, «benetako abiadura»: 0,02 mm/s 0,300 A-rekin |
| «Kablea kargatuta dago» | Kobreak karga positibo (ioiak) eta negatibo (elektroi askeak) adina ditu: neutroa da | Kablearen ereduan ioiak eta elektroiak ikusten dira; elektroiak martxan jartzen dira bakarrik |
| «Iturriak beti intentsitate bera ematen du» | Iturriak tentsioa mantentzen du; intentsitatea zirkuituaren erresistentziaren mende dago | 6 V-rekin: 0,300 A 20 Ω-ko hartzaile batekin, 0,100 A hiru seriean, eta 1,100 A hiru paraleloan |
| «Bonbilla gehiagorekin, erresistentzia handiagoa» | Seriean erresistentzia baliokidea handitu egiten da; paraleloan, txikitu | «Paraleloan» 2 hartzailerekin: 6,7 Ω eta 0,900 A; 3rekin: 5,5 Ω eta 1,100 A |
| «Bonbilla bat erretzen bada, denak itzaltzen dira» | Seriean bakarrik; paraleloan adar bakoitza independentea da | Kendu R₂ «Seriean» («GUZTIAK ITZALTZEN DIRA!») eta «Paraleloan» («BESTEAK JARRAITZEN DUTE!») |
| «Tentsioa eta intentsitatea gauza bera dira» | Tentsioa egon daiteke korronterik gabe | «Ohm-en legea» etengailua irekita: amperemetroak 0,000 A markatzen du, eta panelak dio iturriak 6,0 V adierazten dituela oraindik |
| «Erresistentzia handieneko bonbillak beti distiratzen du gutxiago» | Seriean erresistentzia handienekoak distiratzen du gehiago (P = I² · R); paraleloan, txikienekoak | Hasierako balioak: seriean R₃-k distiratzen du gehiago (0,30 W); paraleloan, R₁-ek (3,60 W). «Atzekoak distira gehien egiten du» eta «Alderantziz» erronkak dira |
| «Elektroiak +-tik −-ra doaz, korrontea bezala» | Noranzko konbentzionala +-tik −-ra da; elektroiak −-tik +-ra doaz | Gezi laranjak eta elektroi urdinak aurkako noranzkoetan doaz; taulako legendak hala dio |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak seriearen eta paraleloaren arauak ikustea lehenesten du, eta horretarako elementu guztiak idealtzat hartzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Iturri ideala.** Pila bezala jokatzen du eta ez du barne-erresistentziarik: beti ematen du bere tentsioa, korronte bat edo beste pasatu. 5 Ω-ko hiru hartzailerekin paraleloan 12 V-tan 7,2 A dabiltza, benetako iturri batek mantendu ezingo lukeen zerbait. Ez dira zirkuitulaburrak edo fusibleak simulatzen.
2. **Hartzaile ohmikoak.** Bonbillek erresistentzia konstantea dute («bonbila ideala»). Benetako harizpi-bonbilla batean erresistentzia asko handitzen da berotzean; beraz, haren I-V grafikoa ez da zuzen bat. Ohm-en legea ondo betetzen da tenperatura konstantean dauden erresistentzietan.
3. **Kable, etengailu eta aparatu idealak.** Kableek eta etengailuak ez dute erresistentziarik; amperemetroak ere ez, eta voltmetroak ez du korronterik pasatzen uzten. Kableen kolore gorriak eta beltzak ez dute ezer aldatzen.
4. **Marraztutako elektroiak.** Oso handituta dauden puntuak dira. Taulan duten abiadura intentsitatearekiko proportzionala da (100 px/s ampere bakoitzeko), muga batekin: zirkuituko intentsitate handienak hura gainditzen badu, guztiak berdin txikitzen dira, eta horrela korrontea korapiloetan ere kontserbatzen da. Benetako abiadura bereizita agertzen da, kablearen ereduan, 1 mm²-ko kobrezko kable baterako kalkulatuta. Kablearen ereduan elektroiak beti poliki aurreratzen dira, eskalarik gabe.
5. **Distira orientagarria.** Distira potentziarekin hazten da, baina saturatu egiten da (P / (P + 0,5 W)), 0,1 W eta 3 W bereizi ahal izateko. Ez da igorritako argiaren neurria. Erresistentzia orientagarri gisa bakarrik «berotu egiten da».
6. **Tentsioa hutsuneetan.** Seriean hutsune bakarra dagoenean (hartzaile bat kenduta edo etengailua irekita), haren muturren artean iturriaren tentsio osoa dago; panelak hitzez dio. Bi hutsune batera daudenean, tentsio hori ez dago definituta zirkuitu ideal batean, eta eszenak ez du ematen.
7. **Korronte zuzena bakarrik eta balio jauzikakoak.** Ez dago korronte alternorik, ez 230 V-ko etxeko sarerik, ez kWh-tako kontsumorik. Erresistentziak 5 Ω-ka doaz, tentsioa 0,5 V-ka, eta gehienez bi edo hiru hartzaile daude. «Ohm-en legea» moduan hartzaile bakarra dago.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/circuitos/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 3. maila | Fitxa osoa, Gehiago jakiteko izan ezik | Bi saio, edo bat ariketak etxeko lan gisa egiten badira |
| DBHko 4. maila | 4.etik 6.era bitarteko jarduerak eta Gehiago jakiteko, potentzia eta energiarekin errepasatzeko | Saio bat |
| Batxilergoko 1. maila | 4. eta 5. jarduerak eta Gehiago jakiteko | 20-25 minutu |

«Hasi aurretik» taulak korronte elektrikoari buruzko sei aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Simulazioaren balioak zehatzak dira; beraz, soluzioak ere bai; eszenak R baliokidea hamarren batera biribiltzen du.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Seriean intentsitatea berdina da bonbilla guztietan (4. jarduera). b) Elektroiak kable guztietan daude lehendik eta batera abiatzen dira (1. jarduera). c) Intentsitatea erresistentziaren mende dago (3. jarduera). d) Paraleloan erresistentzia baliokidea txikitu egiten da (5. jarduera). e) Seriean bakarrik; paraleloan besteak piztuta jarraitzen dute (4. eta 5. jarduerak). f) Etengailua irekita tentsioa dago, baina ez korronterik (1. jarduera) |
| 1. jarduera | Elikadura-iturria: elektroiak mugitzen dituen energia ematen du; 6,0 V markatzen ditu etengailua itxita eta irekita. Amperemetroa: intentsitatea neurtzen du, seriean; 0,300 A itxita eta 0,000 A irekita. Voltmetroa: bonbillaren tentsioa neurtzen du, bere bi aldeetara konektatuta, paraleloan; 6,00 V itxita eta 0,00 V irekita. Elektroiak gelditu egiten dira, baina kableetan jarraitzen dute. Amperemetroak korronte osoa pasatzen utzi behar du; voltmetroak zirkuituko bi puntu alderatzen ditu. Elektroiak −-tik +-ra doaz; hitzarmenez, korrontea +-tik −-ra doa. Kobre-ioiak bere lekuan dardaraka daude eta elektroi askeak oso poliki aurreratzen dira: 0,02 mm/s inguru, eta, hala ere, bonbilla berehala pizten da, denak batera abiatzen direlako |
| 2. jarduera | 0,100, 0,200, 0,300, 0,400, 0,500 eta 0,600 A; V / I = 20 Ω beti. Grafikoa jatorritik igarotzen den zuzen bat da: V eta I zuzenki proportzionalak dira. Konstantea erresistentzia da: V = I · R. Bosgarren neurketa idaztean «ZUZEN BAT!» zigilua ateratzen da |
| 3. jarduera | 10 Ω: 0,600 A eta 3,60 W. 20 Ω: 0,300 A eta 1,80 W. 30 Ω: 0,200 A eta 1,20 W. 60 Ω: 0,100 A eta 0,60 W. R handitzean, intentsitatea eta distira txikitu egiten dira. Iturriak tentsioa mantentzen du; intentsitatea erresistentziaren mende dago: I = V / R. «Zehazki 0,5 A» erronka: adibidez, 20 Ω 10 V-rekin eta 10 Ω 5 V-rekin (5 Ω 2,5 V-rekin eta 15 Ω 7,5 V-rekin ere balio dute) |
| 4. jarduera | R₁: 10 Ω, 1,00 V, 0,100 A, 0,10 W. R₂: 20 Ω, 2,00 V, 0,100 A, 0,20 W. R₃: 30 Ω, 3,00 V, 0,100 A, 0,30 W. Guztira («iturria»): 60 Ω, 6,00 V, 0,100 A, 0,60 W. R₂ kentzean guztiak itzaltzen dira («GUZTIAK ITZALTZEN DIRA!»): bide bakarra mozten da, eta panelak dio hutsunearen muturren artean 6,0 V daudela. Intentsitatea berdina da guztietan: korrontea ez da gastatzen, energia da eraldatzen dena. V = V₁ + V₂ + V₃ eta R baliokidea = R₁ + R₂ + R₃ |
| 5. jarduera | R₁: 10 Ω, 6,00 V, 0,600 A, 3,60 W. R₂: 20 Ω, 6,00 V, 0,300 A, 1,80 W. R₃: 30 Ω, 6,00 V, 0,200 A, 1,20 W. Guztira («iturria»): 5,5 Ω (5,45 Ω), 6,00 V, 1,100 A, 6,60 W. R₂ kentzean («BESTEAK JARRAITZEN DUTE!») besteak berdin jarraitzen dute, eta intentsitate osoa 0,800 A-ra jaisten da (7,5 Ω). Guztiek iturriaren tentsioa dute; I = I₁ + I₂ + I₃. R baliokidea txikiena baino txikiagoa da: adar berri bakoitza korrontearentzako bide bat gehiago da |
| 6. jarduera | Seriean: 2,00 V, 0,100 A eta 0,20 W bakoitza; guztira 0,100 A; bat kentzean guztiak itzaltzen dira. Paraleloan: 6,00 V, 0,300 A eta 1,80 W bakoitza; guztira 0,900 A; besteak piztuta jarraitzen dute. Etxeetan paraleloan konektatzen dira: aparatu bakoitzak sarearen tentsio osoa jasotzen du eta funtzionatzen du beste bat itzali edo hondatu arren |
| Aplikatu ikasitakoa | 1) I = 9 V / 30 Ω = 0,300 A. 2) R = 12 V / 0,240 A = 50 Ω. 3) R = 15 + 45 = 60 Ω; I = 12 / 60 = 0,200 A; V₁ = 0,2 · 15 = 3 V eta V₂ = 0,2 · 45 = 9 V (12 V batzen dituzte). 4) I₁ = 12 / 15 = 0,800 A; I₂ = 12 / 45 ≈ 0,267 A; I = 1,067 A; R = 12 / 1,067 ≈ 11,25 Ω (edo 1/R = 1/15 + 1/45); eszenak 11,3 Ω-ra biribiltzen du |
| Gehiago jakiteko | 1) E = 1,80 W · 3600 s = 6480 J. 2) Bederatzi aldiz: paraleloan bakoitzak seriean baino hiru aldiz tentsio eta intentsitate handiagoa du (1,80 W eta 0,20 W). 3) Seriean R₃-k distiratzen du gehiago (0,30 W), erresistentzia handienekoak, P = I² · R delako I berarekin; paraleloan R₁-ek distiratzen du gehiago (3,60 W), erresistentzia txikienekoak, P = V² / R delako V berarekin. Seriean ez da egia. 4) «10 Ω-eko R baliokidea» erronka: 20 Ω-ko bi, edo 15 Ω-ko bat eta 30 Ω-ko bat (1 / R = 1/15 + 1/30 = 1/10) |
