# Irakaslearen gida: Mugimenduaren grafikoak

## Laburpena

Mugimenduaren grafikoak simulazioak auto bat edo pertsona bat kale zuzen batean jartzen du, espaloian zinta metriko bat duela x ardatz gisa, eta aldi berean haren posizio-denbora (x‑t), abiadura-denbora (v‑t) eta azelerazio-denbora (a‑t) grafikoak marrazten ditu, beti ikusgai. Mugimendu zuzen uniformearen (MZU) eta uniformeki azeleratuaren (MZUA) grafikoak irakurtzen eta eraikitzen ikasteko balio du: zer esan nahi duen maldak, zer esan nahi duen azalerak eta zer adierazten duen zeinuak. Hiru modu ditu: «Arakatu», eguneroko adibideekin; «Kopiatu grafikoa», mugimendua zatika eraikiz errepikatu behar diren 10 grafikorekin, eta «Mugi ezazu zuk», mugikorra eskuz mugitzeko eta norberaren mugimenduaren grafikoa ikusteko. Erabilera nagusia DBHko 1. eta 2. mailetako Natura Zientzietan (MZUren grafikoak, posizioa, desplazamendua eta abiadura) eta DBHko 4. mailako Fisika eta Kimikan (MZU eta MZUA) du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-cinematica](https://jrgrijota.github.io/simulacion-cinematica/?lang=eu) |
| Mailak | DBHko 1. eta 2. mailak (Natura Zientziak) eta DBHko 4. maila (Fisika eta Kimika) |
| Irakasgaia | Natura Zientziak (DBHko 1. eta 2.) eta Fisika eta Kimika (DBHko 4.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta; «Kopiatu grafikoa», saio oso bat |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Azaltzeko, pantaila handi bat hobe da, kalea eta hiru grafikoak batera ikusten baitira. Pantaila estuetan dena zutabe bakarrera pasatzen da (eszena, kontrolak, egoera-panela eta grafikoak). «Mugi ezazu zuk» hobeto dabil hatzarekin tableta batean edo arbel digitalean |
| Aurretiko ezagutzak | Ardatz kartesiarretan puntu bat irakurtzea. DBHko 4. mailarako, abiadura desplazamendua zati denbora gisa |
| Irisgarritasuna | Lau itxura (SimulaCiencia, Iluna, Argia eta Kontraste handia) «Doikuntzak» botoian (engranajea) eta pantaila osoa. «Erritmoa» ¼, ½, 1 eta 2, eta ⏮ eta ⏭ botoiak urratsez urrats joateko, 0,1 s-ko jauzietan. Teklatuarekin erabil daiteke: zuriune-barra hasteko edo pausatzeko, «,» eta «.» urratsez urrats joateko, R berrabiarazteko, Esc handitutako grafiko bat edo panel bat ixteko eta ← → mugikorra mugitzeko «Mugi ezazu zuk» moduan. Aldaketa garrantzitsuak (gelditzen da, atzera egiten du, erronka baten emaitza) ozen irakurtzen dira pantaila-irakurgailuarekin |

## Nola dabil simulazioa

Pantaila eszena bat da, bi eremurekin. Ezkerrean, kale zuzen bat mugikorrarekin eta, azpian, aukeratutako moduaren kontrolak. Eskuinean, egoera-panel bat eta hiru grafikoak.

Kalean, espaloiko zinta metrikoa x ardatza da: −20tik 100 m-ra doa, «jatorria» 0-n eta «+ noranzkoa» eskuinerantz duela. Marra etengabe batek mugikorra zintarekin lotzen du eta errotulu batek «x = … m» esaten du. Segundo bakoitzean mugikorrak ▼ marka bat uzten du zintan, dagokion segundoarekin. Mugikorraren gainean gezi berde bat, abiadura, eta gezi arrosa bat, azelerazioa, doaz; haien luzera balioaren proportzionala da eta noranzkoa, bektorearena (a = 0 denean ez dago gezi arrosarik). Goian eskuinean kronometro bat dago eta, «Arakatu» eta «Mugi ezazu zuk» moduetan, abiadura-neurgailu bat (pantaila zabalean), lastertasuna markatzen duena, hau da, abiaduraren balioa zeinurik gabe, km/h-tan. Autoa eta pertsona eskala baino handiago marraztuta daude, eta atzealdea (semaforoa, gelditze-lerroa x = 32 m-tan, bankua, kioskoa) adibidearen edo erronkaren arabera aldatzen da.

Egoera-panelak etiketa bat du («PREST», «AURRERA DOA», «ITZULTZEN DA», «ABIATZEN DA», «AZELERATZEN DA», «BALAZTATZEN DU», «GELDIRIK», «GELDITZEN DA», «UNE BATEZ GELDITZEN DA», «AMAIERA» edo «ZINTAREN AMAIERA»), gertatzen dena azaltzen duten esaldi bat edo bi eta uneko datuak: t, x, v (ondoan lastertasuna km/h-tan), a, «distantzia» (ibilitako metro guztiak) eta Δx (desplazamendua).

Hiru grafikoek denbora partekatzen dute, 0tik 20 s-ra, eta uneko lerro bertikal bat, sagu edo hatzarekin arrastatzen dena edo «Unea» atalaren − eta + botoiekin mugitzen dena (1 s-ko jauzietan). Eskalak finkoak dira, mugimenduak konparatu ahal izateko: x −20tik 100 m-ra eta a −3tik 3 m/s²-ra; v-rena −10etik 10 m/s-ra doa eta bere kabuz handitzen da abiadura ateratzen bada. Grafiko bakoitza kalearen gainean handi daiteke ⤢ botoiarekin eta ✕ edo Esc bidez ixten da.

Goiko barran hiru moduak daude eta, haiekin batera, «?» («Zer ikusten da grafikoetan?» panela), «Ekuazioak eta taula», «★ Erronkak», «Doikuntzak» eta pantaila osoa. Azpian, lerro bat «Mugimendua» (edo «Maila»), «Mugikorra» («Autoa» edo «Pertsona»), gertatzen dena laburbiltzen duen esaldi bat, «Ikasgelarako esteka» eta «Berrabiarazi» atalekin.

| Modua | Zer egiten da |
| --- | --- |
| Arakatu | «MZU» edo «MZUA» aukeratu eta «Posizioa x₀» (−20tik 100 m-ra), «Abiadura v» edo «Abiadura v₀» (−10etik 10 m/s-ra, 0,5eko jauzietan) eta «Azelerazioa a» (−3tik 3 m/s²-ra, 0,1eko jauzietan) doitu, edo «Adibidea:» atalean adibide bat aukeratu. Hasieran «Semaforoan balaztatu» dago aukeratuta. MZUAn, «v = 0-n gelditzen da» etengailuak atzera egin gabe balaztatzea eragiten du. Kontrol bat mugitzean adibidea «aukeratu bat» egoeran geratzen da. Erreprodukzio-botoiak ⏮ «Hasi» ⏭ dira (botoia «Pausa», «Jarraitu» eta «Errepikatu» bihurtzen da) eta «Erritmoa» |
| Kopiatu grafikoa | Mugimendua zatika eraikiz errepikatu behar diren 10 grafiko. «Maila» erreiak «MZU · DBH 2» mailatik (1.etik 5.era bitarteko erronkak) «MZUA · DBH 4» mailara (6.etik 10.era bitartekoak) pasatzen da, eta erronka-zerrendak bat aukeratzen uzten du, edo «Librea: eraiki zure mugimendua», kopiatzeko grafikorik gabe. Erronka bakoitzak istorio txiki bat du, «Pista» bat eta, «▶ Egiaztatu» sakatzean, mezu bat, bat datorren ala ez, edo grafikoak non eta zergatik bereizten diren esaten duena. Hiru egiaztapen huts egin ondoren, «Pista» «Soluzioa» bihurtzen da, zatiak betetzen dituena |
| Mugi ezazu zuk | Ikasleak mugikorra kalean zehar arrastatzen du saguarekin edo hatzarekin, edo ← → teklekin (Maius sakatuta, azkarrago), 20 s-z, eta bere mugimenduaren x‑t eta v‑t grafikoak ikusten ditu. «Jarraitu beharreko grafikoa:» atalean «1. Itxaron, aurrera egin eta gelditu», «2. Joan-etorria» edo «3. Mantso, azkar eta itzuli» aukera ditzake eta mugikorra ±3 m-ko banda baten barruan mantentzen saiatu; panelak «bandan» igarotako denboraren ehunekoa ematen du. «Grabatu» («Grabatu berriro», gero) beste grabazio bat prestatzen du, mugikorra mugitu bezain laster berez hasten dena |

«Arakatu» moduko adibideak hauek dira, MZUn, «Paseatzen ari den pertsona (1,5 m/s)» eta «Korrika ari den pertsona (4 m/s)» (biak x = 0-tik abiatzen dira), «Autoa kale batean (8,5 m/s ≈ 30 km/h)» (x = −20 m-tik abiatzen da eta zintaren amaierara t = 14,1 s-tan iristen da), «Jatorrirantz itzultzen den pertsona» (x₀ = 60 m, v = −2 m/s) eta «Atzera egiten duen autoa (−2 m/s)» (x₀ = 50 m). MZUAn hauek dira: «Poliki abiatzen den autoa» (x₀ = −20 m, v₀ = 0, a = 0,5 m/s²), «Semaforoan balaztatu» (v₀ = 10 m/s, a = −2 m/s², «v = 0-n gelditzen da» aktibatuta) eta «Balaztatu eta itzuli» (v₀ = 3 m/s eta a = −0,5 m/s² dituen pertsona bat, «v = 0-n gelditzen da» gabe).

«Kopiatu grafikoa» moduan, lehenik «x₀ =» jartzen da (eta «v₀ =» MZUAn, MZU mailan ikusten ez dena). Gero, zati bakoitzak (lau arte, «+ Zatia» eta ✕ botoiekin, azkena kentzeko) iraupen bat du, 0,5etik 20 s-ra, eta balio bat: abiadura MZUn (−10etik 10 m/s-ra, zati batetik bestera bat-batean aldatzen da) eta azelerazioa MZUAn (−3tik 3 m/s²-ra, abiadura jarraitua da). Erronkak helburu-grafikoa marra etenarekin ematen du eta ikaslearena haren gainean marrazten da. 5., 6., 9. eta 10. erronketan helburu-grafikoa v‑t da eta enuntziatuak esaten du mugikorra nondik abiatzen den, v‑t grafikoak ez baitu adierazten. Bat badator, «ZEHATZ-ZEHATZA!» zigilua agertzen da, v‑t azpiko area itzaleztatzen da eta erronka ✓ ikurrez markatuta geratzen da zerrendan. Ikasleak «Soluzioa» erabiltzen badu, erronkak ez du balio.

Eszenan hiru zigilu daude: «ATZERA EGITEN DU!» («v = 0, baina a = −0,5 m/s²» azpititulua duela), mugikorra une batez gelditzen eta itzultzen denean; «ZUZEN-ZUZENEAN LERROAN!», autoa semaforoaren lerrotik (x = 32 m) 0,5 m edo gutxiagora gelditzen denean, eta «ZEHATZ-ZEHATZA!», grafiko bat ondo kopiatzean. Gainera, «simulaciencia.es» eranskailu bat doa eszenaren ertzean.

«Doikuntzak» atalean itxura aukeratzen da eta, «Ikuspegia» atalean, laguntza hauek:

- **«Abiaduraren eta azelerazioaren geziak».** Hasieran aktibatuta.
- **«Markak zintan segundo bakoitzean».** Aktibatuta. ▼ markak distantzia berean geratzen dira MZUn eta gero eta urrunago edo hurbilago MZUAn.
- **«x‑t grafikoaren malda (abiadura)».** Aktibatuta. x‑t grafikoaren ukitzaile zuzena marrazten du unean eta «malda: … m/s» idazten du. «Arakatu» moduan bakarrik ikusten da.
- **«v‑t grafikoaren azpiko area (desplazamendua)».** Desaktibatuta. v‑t grafikoaren eta ardatzaren arteko area itzaleztatzen du, unera arte, eta «area = Δx = … m» idazten du. «Arakatu» eta «Kopiatu grafikoa» moduetan dabil.
- **«Utzi aurreko mugimendua, grisez».** Aktibatuta. Aurreko ibilbidea gordetzen du, grisez, berriarekin konparatzeko. «Arakatu» moduan bakarrik.
- **«Pausatu une gakoetan (gelditzen denean edo atzera egiten duenean)».** Aktibatuta. Simulazioa gelditzen du mugikorra gelditzen denean edo noranzkoz aldatzen denean: panelak «GELDITZEN DA» edo «UNE BATEZ GELDITZEN DA» esaten du, «ATZERA EGITEN DU!» zigilua agertzen da eta, grafikoetan, «gailurra: v = 0» eta «a = −0,5 m/s² ≠ 0». «Jarraitu» sakatuta, aurrera doa.

Poliki joateko, «Erritmoa» ¼ edo ½ kamera geldoa da; animazioa pausan dagoela, ⏮ eta ⏭ (edo «,» eta «.» teklak) 0,1 s atzeratzen eta aurreratzen dute, eta «Unea» atalaren − eta + botoiek 1 s-ko jauzietan egiten dute.

«Ekuazioak eta taula» atalak mugimenduaren ekuazioak idazten ditu une horretako datuekin (adibidez, «Semaforoan balaztatu» adibidean: x = 10·t − 1·t², v = 10 − 2·t eta a = −2 m/s², t = 5,00 s arte balio dutela adierazten duen oharrarekin, gelditzen denean) eta t, x, v eta a balioen taula bat segundo bakoitzean, «Kopiatu taula» botoiarekin kalkulu-orri batean itsasteko. «Kopiatu grafikoa» moduan zati bakoitzeko ekuazio bat ematen du, eta «Mugi ezazu zuk» moduan, neurtutako balioen taula bakarrik. «?» botoiak «Zer ikusten da grafikoetan?» irekitzen du, maldak, areak eta zeinuak esaten dutenarekin eta «Nahastu ohi diren ideiak» bost ideiarekin. «Ikasgelarako esteka» atalak simulazioa unean dagoen bezala irekitzen duen esteka bat kopiatzen du (modua, adibidea edo erronka, balioak, mugikorra, erritmoa eta, 0 ez bada, unea), ikasgela birtualean edo fitxan itsasteko.

«★ Erronkak» atalak eszenako sei erronka eta haien aurrerapena dituen panel bat irekitzen du: «Zuzen-zuzenean lerroan» (autoa x = 32 m-tan gelditzea), «Atzera egiten du» (mugikorra une batez gelditu eta itzultzea, azelerazioa beti berdina izanik), «Negatiboa eta gero eta azkarrago» (lastertasuna handitzen doan abiadura negatibo bat), «Kopiatu MZUko bost grafikoak», «Kopiatu MZUAko bost grafikoak» eta «Esku sendoa» («Mugi ezazu zuk» moduan grafiko bat denboraren % 80 baino gehiagoan jarraitzea). Lortutakoa nabigatzaile horretan bakarrik gordetzen da, eta «↺ Ezabatu lortutakoa» botoiak ezabatu egiten du. «Zuzen-zuzenean lerroan», «Atzera egiten du», «Negatiboa eta gero eta azkarrago» eta «Esku sendoa» erronkek baliozkotzat jotzeko, norbaitek eszena sagu, hatz edo teklatuarekin ukitu behar du: animazioa bakarrik abiarazten duen esteka batek ez ditu gainditutzat ematen.

## Maila bakoitzean nola erabili

DBHko 1. eta 2. mailetako Natura Zientzietan, simulazioak MZUren x‑t eta v‑t grafikoak, posizioa, desplazamendua, egindako distantzia eta abiadura lantzen ditu, eta azelerazioa aurkezten du. DBHko 4. mailako Fisika eta Kimikan MZUren eta MZUAren magnitudeak, ekuazioak eta grafikoak lantzen ditu. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Euskadin zinematika DBHko 1. eta 2. mailetako Natura Zientzietan eta DBHko 4. mailako Fisika eta Kimikan dago; DBHko 3. mailak ez du lantzen. Curriculumak ez ditu MZU eta MZUA aipatzen: 1. eta 2. mailetan «mugimendu errazen iragarpena» aipatzen du eta 4. mailan, gorputz baten mugimendua deskribatzen duten «magnitude, ekuazio eta grafiko nagusiak».

### DBHko 1. eta 2. mailak (Natura Zientziak): MZUren grafikoak, posizioa eta abiadura

*12-14 urte · 7th-8th grade AEBn · Year 8-9 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa, Interakzioa: «Mugimendu errazen iragarpena zinematikaren kontzeptuetatik abiatuta, magnitude horien etorkizuneko balioei buruzko hipotesi egiaztagarriak formulatuz, zenbakizko kalkuluaren, grafikoen interpretazioaren edo lan esperimentalaren bidez baliozkotuz.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno natural garrantzitsuenak azaltzea eta printzipio, teoria eta lege zientifiko egokien arabera aztertzea), 1.3 (problemak ebaztea emandako datuak eta arrazoibide logikoa erabiliz), 3.1 (kontzeptuak definitzea eta fenomenoak deskribatzea, informazioa hainbat formatutan aztertuz, hala nola grafikoetan eta tauletan) eta 4.1 (galdera eta hipotesi egiaztagarriak planteatzea eta fenomenoei buruzko iragarpenak egitea).

**Helburuak.** Posizioa jatorri baten eta noranzko positibo baten arabera kokatzea. x‑t grafiko bat mugikorraren bidea ez dela ohartzea. MZU baten abiadura x‑t grafikoaren malda gisa eta v‑t grafiko horizontal baten balio gisa irakurtzea. Zati horizontalak (geldirik) eta beheranzkoak (itzultzen da, abiadura negatiboa) interpretatzea. Posizioa, desplazamendua eta egindako distantzia bereiztea. Batez besteko abiadura kalkulatzea eta berehalakoarekin konparatzea.

**Azalpen-sekuentzia, 1. saioa: MZUren grafikoak (15-20 min).**

1. «Arakatu» modua, «Paseatzen ari den pertsona (1,5 m/s)» adibidea. «Doikuntzak» atalean hasieratik aktibatuta daude «Markak zintan segundo bakoitzean», «x‑t grafikoaren malda (abiadura)», «Utzi aurreko mugimendua, grisez» eta «Pausatu une gakoetan». «Hasi» sakatu aurretik, galdetu x‑t grafikoak zer forma izango duen. Pertsonak ▼ markak distantzia berean uzten ditu, panelak «AURRERA DOA» esaten du eta x‑t grafikoa zuzen bat da: 1,5 m gehiago segundo bakoitzean. 20 s-tan x = 30 m-tan dago.
2. «Adibidea:» atalean «Korrika ari den pertsona (4 m/s)» aukeratu eta «Hasi» sakatu: paseoa grisez geratzen da. Bi zuzenak puntu beretik abiatzen dira: maldatsuena mugikor azkarrenarena da. 20 s-tan x = 80 m-tan dago. Animazioa pausan dagoela, mugitu uneko lerroa: ukitzaileak beti «malda: 4,0 m/s» markatzen du.
3. Begiratu bi mugimenduen v‑t grafikoa: zuzen horizontalak 1,5 eta 4 m/s-tan. MZUn abiadura ez da aldatzen; a‑t grafikoa 0 da denbora guztian eta ez dago gezi arrosarik.
4. «Jatorrirantz itzultzen den pertsona»: x = 60 m-tik abiatzen da v = −2 m/s-rekin eta panelak «ITZULTZEN DA» esaten du. x‑t grafikoa jaitsi egiten da eta v‑t grafikoa ardatzaren azpian dago. Azpimarratu: pertsona ez da «jaisten», ezkerrera doa; minus zeinuak noranzkoa adierazten du. 20 s-tan x = 20 m-tan dago.
5. «Kopiatu grafikoa» modua, 3. erronka «Kioskoko geldialdia». Irakurri grafikoa zatika: 0tik 30 m-ra 6 s-tan (5 m/s), 6 s geldirik, 30etik 50 m-ra 8 s-tan (2,5 m/s). Eraiki zatiak eta sakatu «▶ Egiaztatu». Geldirik dagoen zatia ahazten bada, mezuak seinalatzen du («t = 6,5 s inguruan, erronkako mugikorra geldirik dago eta zurea mugitzen ari da»); amaieran segundoak falta badira, galdetzen du: «Kontatu dituzu geldirik dagoen zatiak?».

**Azalpen-sekuentzia, 2. saioa: posizioa, desplazamendua eta abiadura (15-20 min).**

1. «Kopiatu grafikoa» modua, 2. erronka «Joan-etorria» (4 m/s 10 s-z eta −4 m/s 10 s-z), ikasleek ebatzia edo «Librea» aukeran eraikia. 20 s-tan, panelak x = 0 m, «distantzia» 80 m eta Δx = 0 m esaten ditu: azken posizioa 0 da, desplazamendua 0 m da eta egindako distantzia 80 m da. Ibilbidea zuzen bat da; x‑t grafikoa «teilatu» bat da, ez bidea.
2. 3. erronka «Kioskoko geldialdia»: batez besteko abiadura 20 s-tan = 50 m / 20 s = 2,5 m/s. «Unea» atalaren botoiekin (− eta +) ikusten da berehalako abiadurak 5, 0 eta 2,5 m/s balio duela zatiaren arabera. Batez bestekoa ez da «ia beti» duen abiadura.
3. Abiadura eta lastertasuna: «Arakatu» modua, «Atzera egiten duen autoa (−2 m/s)». Gezi berdeak ezkerrera seinalatzen du eta v = −2,0 m/s da; abiadura-neurgailuak 7 km/h markatzen du, lastertasuna neurtzen baitu, hau da, zeinurik gabeko balioa. Konparatu «Korrika ari den pertsona (4 m/s)» adibidearekin: v = +4 m/s eta lastertasuna 4 m/s (14 km/h).
4. Azelerazioa: «MZUA», «Poliki abiatzen den autoa» adibidea (geldirik abiatzen da x = −20 m-tik, a = 0,5 m/s²-rekin). v‑t grafikoa 0,5 m/s igotzen da segundo bakoitzean eta ▼ markak gero eta urrunago geratzen dira. Egiaztatzeko, erabili «Ekuazioak eta taula»: v = 0, 1, 2 eta 3 m/s t = 0, 2, 4 eta 6 s-tan.
5. Abiadura km/h-tan: «Autoa kale batean (8,5 m/s ≈ 30 km/h)» adibidearekin, unitate-aldaketa egin (8,5 · 3,6 = 30,6 km/h; panelak 31 km/h ematen du) eta abiadura-neurgailuarekin egiaztatu. Autoa zintaren amaierara t = 14,1 s-tan iristen da: «ZINTAREN AMAIERA».
6. «Kopiatu grafikoa» moduko 1.etik 5.era bitarteko erronkak ikasleentzat, binaka.

### DBHko 4. maila (Fisika eta Kimika): MZU eta MZUA

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa, Interakzioa: «Gorputz baten mugimendua deskribatzen duten magnitude, ekuazio eta grafiko nagusien aurreikuspena eta egiaztapena, esperimentazioa eta arrazoiketa matematikoa erabiliz, eta eguneroko egoerekin eta bizi-kalitatearen hobekuntzarekin lotuz.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimikoak ulertzea eta zorrotz azaltzea), 1.2 (planteatutako problema fisiko-kimikoak ebaztea, emaitzak zuzen eta zehatz adieraziz), 2.2 (modu esperimentalean edo deduktiboan egiazta daitezkeen erantzunak aurreikustea) eta 3.2 (unitate-sistemak eta tresna matematikoak behar bezala erabiltzea).

**Helburuak.** x = x₀ + v₀ · t + ½ · a · t² eta v = v₀ + a · t idaztea eta interpretatzea. MZUAren hiru grafikoak erlazionatzea: parabola x‑t grafikoan, zuzen makurtua v‑t grafikoan eta zuzen horizontala a‑t grafikoan. Azelerazioa v‑t grafikoaren malda gisa eta desplazamendua v‑t azpiko azalera gisa lortzea. Azeleratzea eta balaztatzea v-ren eta a-ren zeinuen bidez bereiztea, ez a-ren zeinuaren bidez.

**Azalpen-sekuentzia (15-20 min).**

1. MZUren errepaso azkarra «Korrika ari den pertsona (4 m/s)» adibidearekin: zuzena x‑t grafikoan, horizontala v‑t grafikoan. «Doikuntzak» atalean, aktibatu «v‑t grafikoaren azpiko area (desplazamendua)»: 10 s-tan area 4 · 10 = 40 m da («area = Δx = 40 m»), aurrera egindakoaren berdina.
2. «Semaforoan balaztatu» (v₀ = 10 m/s, a = −2 m/s², «v = 0-n gelditzen da» aktibatuta). Iragarri noiz gelditzen den: 10 / 2 = 5 s. Simulazioa bere kabuz pausatzen da t = 5 s-tan «GELDITZEN DA» adierazita. v‑t grafikoa lerro zuzenean jaisten da 0raino eta x‑t grafikoa kurbatu egiten da horizontal geratu arte. Triangeluaren area = ½ · 5 · 10 = 25 m: x = 25 m-tan gelditzen da, semaforoaren lerroa (x = 32 m) baino 7 m lehenago. Ireki «Ekuazioak eta taula»: x = 10·t − 1·t², t = 5 s arte balio dutela adierazten duen oharrarekin. Eskatu v₀ edo a aldatzeko lerroan bertan gelditzeko («Zuzen-zuzenean lerroan» erronka): adibidez, v₀ = 8 m/s eta a = −1 m/s², 8² / (2 · 1) = 32 m baita. «ZUZEN-ZUZENEAN LERROAN!» agertzen da.
3. Aukeratu «Balaztatu eta itzuli» (v₀ = 3 m/s eta a = −0,5 m/s² dituen pertsona bat; «v = 0-n gelditzen da» etengailua itzalita geratzen da). «Pausatu une gakoetan» aktibatuta dagoela, t = 6 s-tan gelditzen da: «UNE BATEZ GELDITZEN DA», «ATZERA EGITEN DU!» zigilua eta «v = 0, baina a = −0,5 m/s²». Abiadura 0 da une batez, baina azelerazioa ez. Parabolaren gailurra x = 9 m-tan dago.
4. Zeinuak: pausaren ondoren, pertsona v negatiboarekin eta a negatiboarekin itzultzen da: panelak «AZELERATZEN DA» esaten du eta gogorarazten du azelerazio negatiboa ez dela beti balaztatzea. x = 0-tik t = 12 s-tan igarotzen da eta zintaren amaierara t = 16,8 s-tan iristen da. v-k eta a-k aurkako zeinuak dituztenean balaztatzen du. Egiaztatu «Kopiatu grafikoa» moduko 10. erronkarekin, «Atzera», azelerazio positiboarekin balaztatzen baitu, edo «Arakatu» moduan (MZUA, «v = 0-n gelditzen da» aktibatuta) x₀ = 60 m, v₀ = −6 m/s eta a = 1 m/s²-rekin («BALAZTATZEN DU»: t = 6 s-tan gelditzen da, x = 42 m-tan).
5. «Kopiatu grafikoa» moduko 6.etik 9.era bitarteko erronkak ikasleentzat, binaka. 6.ak, «Autoa abiatzen da», v‑t grafikoa ematen du: lehen zatiaren malda azelerazioa da (1 m/s²). 8.ak, «Mendia», grafikoa aldapa bat dela dioen ideia desegiten du.
6. «Mugi ezazu zuk» modua amaitzeko: ikasle batek mugikorra arbel digitalean mugitzen du «2. Joan-etorria» grafikoa jarraitu nahian, eta gainerakoek zati bakoitzean zer egin behar duen komentatzen dute. Lehenago amaitzen dutenentzat, «★ Erronkak» panelak «Negatiboa eta gero eta azkarrago» eta «Esku sendoa» proposatzen ditu.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere grafikoa eta mugikorraren bidea nahasteari, abiadura negatiboak balaztatzea esan nahi duela dioen ideiari eta v = 0 bada a = 0 dela dioen ideiari egiten die aurre. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Grafikoa mugikorrak egiten duen bidea da» | Grafikoak magnitude bat denboran nola aldatzen den esaten du; mugikorra beti lerro zuzenean doa | 8. erronka, «Mendia»: x‑t grafikoa igo eta jaitsi egiten da, baina pertsonak aurrera egiten du, gelditu eta kale beretik itzultzen da |
| «x‑t grafikoa jaisten bada, mugikorra aldapan behera doa edo balaztatzen ari da» | x‑t grafikoa jaisten bada, mugikorra noranzko negatiborantz mugitzen da | «Jatorrirantz itzultzen den pertsona»: x‑t beheranzkoa eta pertsona ezkerrerantz oinez |
| «Abiadura negatiboak balaztatzen ari dela esan nahi du» | v-ren zeinuak noranzkoa ematen du; v-k eta a-k aurkako zeinuak dituztenean balaztatzen du | 10. erronka, «Atzera»: v negatiboa denbora guztian eta, hirugarren zatian, a positiboarekin balaztatzen du. «Arakatu» moduan, x₀ = 60 m, v₀ = −6 m/s eta a = 1 m/s²: «BALAZTATZEN DU» |
| «Azelerazio negatiboak balaztatzea esan nahi du» | v negatiboa denean, a negatibo batek gero eta azkarrago joatea eragiten du | «Balaztatu eta itzuli», t = 6 s-tik aurrera: v eta a negatiboak, markak urruntzen dira eta panelak «AZELERATZEN DA» esaten du |
| «Abiadura 0 bada, azelerazioa ere 0 da» | Noranzkoz aldatzen den unean v = 0 da, baina a-k balio bera du | «Pausatu une gakoetan» «Balaztatu eta itzuli» adibidean: «v = 0, baina a = −0,5 m/s²» |
| «x‑t grafikoko zati horizontal bat abiadura konstantea da, v‑t grafikoan bezala» | x‑t grafikoan horizontala geldirik egotea da; v‑t grafikoan horizontala abiadura konstantea da | 3. erronka: geldirik dagoen zatia horizontala da x‑t grafikoan eta v = 0-n dago v‑t grafikoan |
| «Egindako distantzia eta desplazamendua gauza bera dira» | Mugikorra noranzkoz aldatzen ez bada bakarrik datoz bat | 2. erronka, «Joan-etorria»: «distantzia» 80 m eta Δx = 0 m panelean |
| «Abiadura eta lastertasuna gauza bera dira» | Abiadurak zeinua eta noranzkoa ditu; lastertasuna zeinurik gabeko balioa da | «Atzera egiten duen autoa (−2 m/s)»: v = −2,0 m/s panelean eta 7 km/h «lastertasuna» abiadura-neurgailuan |
| «Mugimendu baten bi grafikoek forma bera izan behar dute» | v‑t grafikoa x‑t grafikoaren malda da: x‑t zuzen bat horizontala da v‑t grafikoan; parabola bat, zuzen makurtu bat | Ikusi hiru grafikoak batera MZUAren edozein adibidetan, adibidez «Semaforoan balaztatu» |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak lehentasuna ematen dio grafikoak argi irakurtzeari eta konparatu ahal izateari. Horretarako sinplifikazio hauek egiten ditu; komeni da ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Dimentsio bakarreko mugimendua eta mugikor puntuala.** Posizioa mugikorraren puntu batena da (autoaren erdigunea edo pertsonaren oinak). Ez dago bihurgunerik ezta planoko ibilbiderik ere. Autoa eta pertsona eskala baino handiago marrazten dira, eta eszenak abisatzen du.
2. **Abiadura-aldaketa berehalakoak zatikako MZUn.** «Kopiatu grafikoa» moduan, zati bat baino gehiagoko MZUn, abiadurak balio batetik bestera jauzi egiten du trantsizio-denborarik gabe, eta hori ezinezkoa da errealitatean (azelerazio erraldoia beharko litzateke). Horregatik, kasu horietan ez da a‑t grafikoa marrazten, eta simulazioak haren lekuan azaltzen du zergatik.
3. **Zatikako azelerazio konstantea.** «Arakatu» moduan, MZUAk azelerazio bakarra du 20 s-etan, eta MZUAko erronketan azelerazioa bat-batean aldatzen da zati batetik bestera. Benetako auto batek leunago azeleratzen eta balaztatzen du.
4. **Ez dago mugimenduaren kausarik.** Ez da indarrik, marruskadurarik ezta masarik agertzen: simulazioa zinematikakoa baino ez da. Indarretarako, webguneko beste simulazio batzuk erabil daitezke.
5. **Klaseko eskalak eta balioak.** Balioak (10 m/s eta 3 m/s² arte) mugimendua 120 m-tan eta 20 s-tan sartzeko aukeratu dira. Auto bat hirian 8-14 m/s inguruan doa eta 3-8 m/s² inguruko azelerazioarekin balaztatzen du. v‑t grafikoaren eskala bere kabuz handitzen da abiadurak ±10 m/s gainditzen baditu.
6. **Kalea amaitu egiten da.** Mugikorra −20 m-ra edo 100 m-ra iristen bada, ibilbidea han amaitzen da («ZINTAREN AMAIERA»). «Autoa kale batean (8,5 m/s ≈ 30 km/h)» adibidean gertatzen da, t = 14,1 s-tan, eta «Balaztatu eta itzuli» adibidean, t = 16,8 s-tan. Simulaziotik kanpo mugimenduak jarraituko luke.
7. **«Mugi ezazu zuk» moduak ez du azelerazioa ematen.** Abiadura azken segundo-laurdeneko batez besteko malda gisa kalkulatzen da, mugimendu-sentsoreek egiten duten bezala, eta erakuslearen mugimendua pixka bat leuntzen da. Eskuz egindako mugimendu baten azelerazioa hain azkar aldatzen da ezen haren grafikoa ezin izango bailitzateke irakurri, eta ez da marrazten. Arrastatzean, mugikorrak ez du 10 m/s gainditzen; geziekin 3 m/s-an doa (6 m/s Maius sakatuta).
8. **Abiadura-neurgailuak lastertasuna neurtzen du.** Abiaduraren zeinurik gabeko balioa markatzen du, km/h-tan, eta horregatik ez ditu bereizten eskuinerantz joatea eta ezkerrerantz joatea; zeinua panelean eta grafikoetan irakurtzen da.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/cinematica/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 1. eta 2. mailak | 1.etik 5.era bitarteko jarduerak, 1.etik 5.era bitarteko erronkak eta Aplikatu ikasitakoa ataleko 1.etik 3.era bitarteko problemak | Bat edo bi saio, 50-55 minutukoak |
| DBHko 4. maila | Fitxa osoa, 6.etik 10.era bitarteko erronkekin, ★ erronkekin eta Gehiago jakiteko atalarekin | Bi saio |

«Hasi aurretik» taulak mugimenduaren grafikoei buruzko bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. «Kopiatu grafikoa» moduko erronkek nabigatzailean gordetzen dute zein gainditu diren (erronka-zerrendan ✓ ikurrarekin agertzen dira) eta «★ Erronkak» panelak eszenakoak gordetzen ditu; horri esker, irakasleak ikasle bakoitzaren aurrerapena haren ordenagailuan egiazta dezake.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Guztiak gezurrak. a) Grafikoa ez da bidea: mugikorra lerro zuzenean doa (1. jarduera eta 8. erronka). b) x‑t grafikoa jaisten bada, mugikorra noranzko negatiborantz doa (3. jarduera). c) x‑t grafikoan horizontala geldirik egotea da (2. jarduera). d) Abiadura negatiboa noranzko negatiboa da; v-k eta a-k aurkako zeinuak badituzte balaztatzen du (6. jarduera). e) Noranzkoz aldatzen denean v = 0 da, baina a ez (7. jarduera) |
| 1. jarduera | x‑t grafikoa gorantz doan zuzen bat da; pertsona lerro zuzenean doa eta distantzia berean uzten ditu markak. 20 s-tan x = 30 m-ra iristen da: 1,5 m segundo bakoitzean. Korrika doanaren zuzena maldatsuagoa da eta 80 m-ra iristen da. Zenbat eta maldatsuagoa x‑t grafikoa, orduan eta azkarrago. Grafikoa ez da bidea |
| 2. jarduera | Zatiak: 0-6 s, 0tik 30 m-ra (v = 5 m/s); 6-12 s, 30 m-tan (v = 0, geldirik); 12-20 s, 30etik 50 m-ra (v = 2,5 m/s). v‑t grafikoan: hiru maila, 5, 0 eta 2,5 m/s-tan. x‑t grafikoko zati horizontal bat v = 0 da |
| 3. jarduera | x‑t grafikoa 60tik 20 m-ra jaisten da 20 s-tan; v‑t grafikoa −2 m/s-tan dago, ardatzaren azpian; gezi berdeak ezkerrera seinalatzen du. Abiadura negatiboak ardatzaren noranzko negatiboan mugitzea esan nahi du, jatorrirantz. x = 60 − 2 · t |
| 4. jarduera | Joan-etorria: azken posizioa 0 m, desplazamendua Δx = 0 m, egindako distantzia («distantzia») 80 m. Batez besteko abiadura (desplazamendua / denbora) = 0 m/s; batez besteko lastertasuna (distantzia / denbora) = 4 m/s. Mugikorra noranzkoz aldatzen ez bada bakarrik datoz bat |
| 5. jarduera | Abiatzen den autoa: a = 0,5 m/s². Taula: t = 0, 2, 4, 6 s → v = 0; 1; 2; 3 m/s. v 0,5 m/s handitzen da segundo bakoitzean; markak gero eta urrunago daude. v‑t grafikoa zuzen makurtu bat da eta x‑t grafikoa, kurba bat (parabola): x = −20 + 0,25 · t². a‑t grafikoa horizontala da 0,5 m/s²-tan |
| 6. jarduera | Semaforoa: t = 10 / 2 = 5 s-tan gelditzen da. Triangeluaren area = ½ · 5 · 10 = 25 m, eta autoa x = 25 m-tan gelditzen da, lerrotik (x = 32 m) 7 m-ra. v-k eta a-k aurkako zeinuak dituzte: balaztatzen ari da. Gelditu ondoren, x‑t grafikoa horizontala da eta v = 0. Urrats bat gehiago: adibidez v₀ = 8 m/s eta a = −1 m/s² (8² / (2 · 1) = 32 m) eta «ZUZEN-ZUZENEAN LERROAN!» ateratzen da; beste bikote batzuek ere balio dute, balaztatze-distantzia, v₀² / (2 · a) (a zeinurik gabe), 32 m-tik 0,5 m edo gutxiagora geratzen bada |
| 7. jarduera | Balaztatu eta itzuli: une batez gelditzen da t = 6 s-tan, x = 9 m-tan, v = 0 eta a = −0,5 m/s² direla. Gero v negatiboarekin itzultzen da eta gero eta azkarrago, v-k eta a-k zeinu bera dutelako. x = 0-ra itzultzen da t = 12 s-tan. x‑t grafikoak mendi baten itxura du, baina mugimendua zuzena da |
| Erronkak (zatiak) | 1: 20 s 2 m/s-tan. 2: 10 s 4 m/s-tan eta 10 s −4 m/s-tan. 3: 6 s 5 m/s-tan, 6 s 0-n, 8 s 2,5 m/s-tan. 4 (x₀ = 80 m): 6 s −10 m/s-tan, 4 s 0-n, 10 s −3 m/s-tan. 5 (x₀ = 10 m): 5 s 6 m/s-tan, 5 s 0-n, 10 s −3 m/s-tan. 6 (v₀ = 0): 8 s 1 m/s²-tan, 8 s 0-n. 7 (v₀ = 10 m/s): 5 s −2 m/s²-tan, 15 s 0-n. 8 (v₀ = 4 m/s): 16 s −0,5 m/s²-tan. 9 (v₀ = 0): 4 s 2 m/s²-tan, 6 s 0-n, 4 s −2 m/s²-tan, 6 s 0-n. 10 (x₀ = 60 m, v₀ = 0): 4 s −1 m/s²-tan, 4 s 0-n, 4 s 1 m/s²-tan, 8 s 0-n |
| ★ Erronkak | «Zuzen-zuzenean lerroan»: v₀ = 8 m/s eta a = −1 m/s² «v = 0-n gelditzen da» aktibatuta. «Atzera egiten du»: «Balaztatu eta itzuli» (edo v₀ eta a zeinu kontrakoak dituen eta «v = 0-n gelditzen da» gabeko edozein MZUA). «Negatiboa eta gero eta azkarrago»: v₀ negatiboa eta a negatiboa, adibidez v₀ = −2 m/s eta a = −0,5 m/s²; «Balaztatu eta itzuli» adibideak ere lortzen du v negatibo bihurtzen denean. «Esku sendoa»: mugikorra bandaren barruan mantentzea denboraren % 80 baino gehiagoan |
| Aplikatu ikasitakoa | 1) v = (35 − 5) / 10 = 3 m/s; x = 5 + 3 · t; t = 20 s denean, x = 65 m. 2) 72 km/h = 20 m/s; t = 500 / 20 = 25 s. 3) A zatia: v = 2 m/s; B: geldirik; C: v = −4 m/s, jatorrirantz itzultzen da. 4) a = (0 − 20) / 4 = −5 m/s²; Δx = ½ · 4 · 20 = 40 m. 5) v = 0 + 3 · 6 = 18 m/s; x = ½ · 3 · 36 = 54 m |
| Gehiago jakiteko | 1) v₀ = 4 m/s eta a = −0,5 m/s² direnean (8. erronka), x‑t grafikoaren malda 4 m/s da t = 0 denean, 0 t = 8 s denean eta −2 m/s t = 12 s denean (gailurra, jatorritik 16 m-ra, v = 0 den unea da). 2) 9. erronkaren v‑t azpiko area: 16 + 48 + 16 = 80 m, autoaren azken posizioa. 3) 10. erronka: 8 eta 12 s artean, v < 0 eta a > 0: balaztatu egiten du, azelerazioa positiboa izan arren |
