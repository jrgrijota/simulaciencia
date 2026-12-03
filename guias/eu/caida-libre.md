# Irakaslearen gida: erorketa askearen eta jaurtiketa parabolikoaren simulazioa

## Laburpena

Erorketa askearen eta jaurtiketa parabolikoaren simulazioak objektu bat jaurtitzen du lurretik gertu, Lurrean, Ilargian, Martetan edo Jupiterren, eta denbora-tarte berdinetan puntuz osatutako arrasto bat uzten du. Abiadura- eta azelerazio-bektoreak, altuera eta distantziaren markak dituzten bi metro-zinta eta, beti ikusgai, posizio-denbora eta abiadura-denbora grafikoak erakusten ditu. Erakusten du erorketa askea, jaurtiketa bertikala, jaurtiketa horizontala eta jaurtiketa zeiharra mugimendu bera direla, grabitatearen azelerazioa beti beherantz duela, eta hasierako altuera eta abiadura baino ez direla aldatzen. Etengailu batek airea kendu edo jartzen du, luma bat eta altzairuzko bola bat gelan desberdin baina Ilargian batera zergatik erortzen diren ikusteko. Euskadin DBHko 4. mailako Fisika eta Kimikan eta Batxilergoko 1. mailan erabiltzen da batez ere.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-caida-libre](https://jrgrijota.github.io/simulacion-caida-libre/?lang=eu) |
| Mailak | DBHko 4. maila eta Batxilergoko 1. maila |
| Irakasgaia | Fisika eta Kimika |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta; «Kalkulatu eta egiaztatu» moduak beste problema-saio baterako ematen du |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Pantaila estuetan dena zutabe batean pilatzen da (eszena, kontrolak, egoera-panela eta grafikoak); azaltzeko, hobe da pantaila handi bat |
| Aurretiko ezagutzak | DBHko 4. mailarako, mugimendu zuzen uniformea eta azelerazioaren ideia. Batxilergoko 1. mailarako, MZUA, bektore bat osagaietan deskonposatzea eta arrazoi trigonometrikoak |
| Irisgarritasuna | Lau itxura «Doikuntzak» engranajean (SimulaCiencia, Iluna, Argia eta Kontraste handia), pantaila osoa eta «Erritmoa» ×1, ×0,5 eta ×0,25, mugimendu geldoan ikusteko. «Unea» atala − eta + botoiekin, pausoz pauso aurrera egiteko. Jaurtiketak, lurrera iristea eta punturik altuena pantaila-irakurgailuarekin iragartzen dira. Teklak: zuriunea jaurti edo gelditzeko, eta R berrabiarazteko |

## Nola dabil simulazioa

Pantaila hiru eremuko eszena bat da. Ezkerrean, marrazki-mundua (eraikin bat, lurra eta bi metro-zinta), jaurtiketaren kontrolak azpian dituela. Eskuinean, goian, egoera-panela, zer gertatzen den esaten duena eta uneko datuak ematen dituena; azpian, bi grafikoak, beti ikusgai. Goiburuan daude izenburua, moduen aukeratzailea eta «?» (Zer dute komunean?), «Ekuazioak» eta «Erronkak» botoiak, eta «Doikuntzak» engranajea. Goiburuaren azpian, testuinguru-errenkada batek «Lekua», «Objektua», «Airea» etengailua, g-ren balioa eta «Jaurti» eta «Berrabiarazi» botoiak biltzen ditu. Marrazkiaren eskala berez egokitzen da ibilbide osoa sar dadin.

Simulazioak bereizten ditu abiadura eta lastertasuna. v abiadurak (eta vₓ, vᵧ Parabolikoa moduan) zeinua du: gorantz positiboa da eta, erortzean, vᵧ eta a negatiboak ateratzen dira. |v| lastertasuna zeinurik gabeko balioa da. Bertikala moduko kontrolari «Hasierako abiadura» deitzen zaio, eta Parabolikoa modukoari, «Hasierako lastertasuna», han norabidea angeluak ematen baitu.

| Modua | Kontrolak eta hasierako balioak | Zer ikusten den |
| --- | --- | --- |
| Bertikala | «Hasierako altuera h₀» 0tik 100 m-ra (hasieran 45 m). «Hasierako abiadura v₀» 30 m/s beherantz eta 30 m/s gorantz artean, 0,5 m/s-ko pausoetan; erdian, 0 m/s («askatu»; hasierakoa). Adibideak: «Erorketa askea» (45 m, 0 m/s), «Gorantz jaurti» (0 m, 20 m/s) eta «Beherantz jaurti» (30 m, 10 m/s). «Beste objektu batekin alderatu» etengailua, «Bigarren objektua» hautatzailearekin (hasieran, luma) | Erorketa askea eta jaurtiketa bertikala. Arrastoa bertikal bakar batean geratzen da. Panelak t, y, v eta a ematen ditu. «Alderatu» aktibatuta, bigarren objektua eskuinean erortzen da, altuera berdinetik, eta panelak esaten du bakoitzak zenbat behar duen iristeko |
| Parabolikoa | «Hasierako altuera h₀» 0tik 50 m-ra (hasieran 20 m), «Hasierako lastertasuna v₀» 0tik 30 m/s-ra (hasieran 15 m/s) eta «α angelua» −30° (beherantz) eta 90° (bertikala) artean (hasieran 30°). Adibideak: «Jaurtiketa horizontala» (20 m, 10 m/s, 0°), «Lurretik» (0 m, 20 m/s, 45°) eta «Teilatu-terraza batetik» (20 m, 15 m/s, 30°). «Beste bola bat aldi berean askatu» etengailua | Jaurtiketa horizontala eta zeiharra. Zinta bertikalaz gain, zinta horizontal bat dago lurrean. Panelak t, x, y, vₓ, vᵧ eta lastertasuna (v-ren modulua) ematen ditu. «Beste bola bat aldi berean askatu» aktibatuta (altuera 0 baino handiagoa bada soilik), bola bat erortzen da jaurtiketa-puntutik une berean, eta puntu-lerroek bi bolak altuera berean lotzen dituzte |
| Kalkulatu eta egiaztatu | Ausazko datuak dituzten lau problema: «Balkoiraino» eta «Zenbat behar du?» (DBHko 4. maila) eta «Itura» eta «Bi angelu» (Batxilergoa). Beti Lurrean eta airerik gabe. Erantzuna idazten da, «Egiaztatu» sakatzen da eta simulazioak balio horrekin jaurtitzen du. «Beste problema bat» botoiak datu berriak ematen ditu | Eszenak enuntziatua erakusten du egoera-panelean. Erantzuna egiaztatu arte, grafikoek «Zure erantzuna egiaztatzean agertuko da.» diote |

Testuinguru-errenkada:

- **«Lekua».** «Lurra» (g = 9,8 m/s²), «Ilargia» (1,6 m/s²), «Marte» (3,7 m/s²) edo «Jupiter» (24,8 m/s²).
- **«Objektua».** Tenis-pilota (hasierakoa, 58 g), altzairuzko bola (1 kg), saskibaloiko baloia (620 g), ping-pong pilota (2,7 g), paperezko bola (5 g) edo luma (0,1 g). Airerik gabe, objektuak ez du ezer aldatzen; airearekin, bakoitza modu desberdinean moteltzen da.
- **«Airea».** Lurrean soilik; beste lekuetan etengailua itzalita agertzen da eta ezin da aktibatu, airea Lurrean soilik hartzen baita kontuan. Etengailua aktibatuta, panelak ohartarazten du mugimendua ez dela jada erorketa askea edo ibilbidea ez dela jada parabola, eta Parabolikoa moduan jaurtiketa bera airerik gabe grisez eta etenka marrazten da.

«Doikuntzak» engranajea:

- **«Erritmoa».** ×1 (hasierakoa), ×0,5 eta ×0,25: jaurtiketa bera mugimendu geldoan.
- **«Arrastoa: puntu bat»** 0,1 s, 0,2 s (hasierakoa) edo 0,5 s-ro.
- **«Ikuspegia».** «Abiadura- eta azelerazio-bektoreak» (aktibatuta): abiadura, ibilbidearen tangente, eta azelerazioa, beti beherantz; bi geziak eskala desberdinetan daude. «vₓ eta vᵧ osagaiak» (Parabolikoa moduan soilik, aktibatuta). «Mantendu aurreko ibilbideak» (Parabolikoa moduan soilik): bost ibilbide arte uzten ditu grisez, bere angelu eta hasierako lastertasunarekin, irismenak alderatzeko. «Gelditu punturik altuenean»: animazioa goian gelditzen da bektoreak komentatzeko. «Ezkutatu emaitzak (aurreikusteko)»: lurrera iristean, kronometroa, posizioak, abiadurak eta zigilua «?» ikurrarekin ordezkatzen dira marka kendu arte; grafikoek egindakoa baino ez dute erakusten. «Pantaila osoa».
- **«Itxura».** SimulaCiencia, Iluna (hasierakoa), Argia eta Kontraste handia.

Azalpena sostengatzen duten elementuak:

- **Marrazki-mundua.** Metro-zinta bertikal batek altuera neurtzen du eta, Parabolikoa moduan, horizontal batek distantzia. Arrastoko puntu bakoitzak marka bat uzten du zintetan, eta objektuaren «y = …» eta «x = …» ikusten dira. Zinta horizontaleko markak berdin bereizita daude (MZU) eta bertikalekoak, gero eta bereizitago erortzean (MZUA). Punturik altuenean eraztun bat agertzen da, «altuera maximoa … · v = 0» adierazita (jaurtiketa zeiharrean, «vᵧ = 0»). Kronometro batek denbora zenbatzen du. Goiko zerrenda batek lekua, g, airea dagoen ala ez, arrastoa eta objektuak eskalan baino handiago marrazten direla adierazten du.
- **Egoera-panela.** Etiketa batek zer gertatzen den esaten du («PRIEST», «IGOTZEN», «ERORTZEN», «JAISTEN», «PUNTURIK ALTUENA», «LURRERA!», «ALDI BEREAN!») mugimendu motaren ondoan («erorketa askea», «gorako jaurtiketa bertikala», «jaurtiketa horizontala», «jaurtiketa zeiharra»…) eta, azpian, esaldi bateko edo biko azalpena. Lurrera iristean, kartel itxurako zigilu batek «LURRERA!» adierazten du (hegaldi-denborarekin eta, Parabolikoa moduan, irismenarekin) edo «ALDI BEREAN!» bi objektu batera iristen direnean.
- **Grafikoak.** «Altuera denboraren arabera» eta «Abiadura denboraren arabera» Bertikala moduan; «Posizioa denboraren arabera» (x eta y) eta «Abiadura denboraren arabera» (vₓ eta vᵧ) Parabolikoa moduan; «Alderatu» aktibatuta, kurba bat objektuko. Grafiko bakoitzeko ⤢ botoiak eszenaren gainean handitzen du, laukizula finagoarekin eta une bakoitzeko balioaren irakurketarekin; ✕ edo Esc teklarekin itzultzen da. Lerro bertikalak uneko unea markatzen du eta edozein grafikotan arrastatu daiteke.
- **«Unea».** Grafikoen gainean dago: uneko denbora, − eta + botoiekin, arrastoko puntu bat atzera edo aurrera egiten dutenak.
- **«Ekuazioak».** Jaurtiketaren ekuazioak dituen panel bat irekitzen du, balioak ordezkatuta; adibidez, «Teilatu-terraza batetik» aukeran: x = 12,99·t; y = 20 + 7,5·t − 4,9·t²; vᵧ = 7,5 − 9,8·t, eta ibilbidearen ekuazioa y = 20 + 0,58·x − 0,029·x².
- **«Zer dute komunean?» («?»).** Mugimendua laburbiltzen du (MZU horizontalean eta MZUA bertikalean) eta bost ideia: airerik gabe objektu guztiak berdin erortzen dira, azelerazioa beti g da beherantz, punturik altuenean abiadura bertikala baino ez da deuseztatzen, bi mugimenduak independenteak dira eta aireak parabola hausten du.
- **«Erronkak».** Nabigatzaile horretan soilik gordetzen diren bost erronkako panela: luma eta altzairuzko bola aldi berean askatzea Ilargian, Apollo 15ean bezala, irismen handieneko angelua aurkitzea, irismen bera bi angelu desberdinekin lortzea, horizontalean jaurti eta beste bola bat aldi berean askatzea, eta «Kalkulatu eta egiaztatu» ataleko lau problemak asmatzea. «↺ Ezabatu lortutakoa» botoiak hustu egiten du.

Airerik gabe, simulazioak ekuazio zehatzak erabiltzen ditu, eta, beraz, bere zenbakiak koadernoan g = 9,8 m/s²-rekin ebatzitako problema batenekin bat datoz.

## Maila bakoitzean nola erabili

DBHko 4. mailan, simulazioak erorketa askea eta jaurtiketa bertikala MZUA gisa lantzen ditu, mugimenduak haien ekuazio eta grafikoetatik abiatuta aurreikustea, eta airerik ez dagoenean gorputz guztiak berdin erortzen direla. Batxilergoko 1. mailan, mugimenduen konposizioa lantzen du: jaurtiketa horizontala eta zeiharra, MZU baten eta MZUA independente baten batura gisa. DBHko 1. eta 2. mailetako Natura Zientzietan modu kualitatiboan erabil daiteke (fitxako 1. eta 2. jarduerak) «Mugimendu errazen iragarpena zinematikaren kontzeptuetatik abiatuta» jakintzarako. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 4. maila (Fisika eta Kimika): erorketa askea eta jaurtiketa bertikala

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa, «Interakzioa»: «Gorputz baten mugimendua deskribatzen duten magnitude, ekuazio eta grafiko nagusien aurreikuspena eta egiaztapena, esperimentazioa eta arrazoiketa matematikoa erabiliz, eta eguneroko egoerekin eta bizi-kalitatearen hobekuntzarekin lotuz.*» eta «Grabitazio unibertsalaren legea: unibertsoa osatzen duten gorputzen arteko erakarpena. Pisua, kontzeptu fisiko gisa.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimikoak ulertzea eta printzipio, teoria eta lege egokien arabera zorrotz azaltzea), 1.2 (problemak lege eta teoria egokiekin ebaztea eta emaitzak zuzen adieraztea), 2.2 (modu esperimentalean edo deduktiboan egiazta daitezkeen erantzunak aurreikustea) eta 3.2 (unitateak eta tresna matematikoak behar bezala erabiltzea).

**Helburuak.** Erorketa askea eta jaurtiketa bertikala a = g beherantz duten mugimendu zuzen uniformeki azeleratu gisa ezagutzea. Airerik gabe gorputz guztiak azelerazio berarekin erortzen direla azaltzea, haien masa edozein dela ere. Erorketa-denbora, altuera maximoa eta lurrera iristean duen lastertasuna kalkulatzea. Jaurtiketa bertikal baten posizio-denbora eta abiadura-denbora grafikoak interpretatzea.

**Azalpen-sekuentzia (15-20 min).**

1. «Bertikala» modua, «Erorketa askea» adibidea (45 m, 0 m/s), arrastoa 0,2 s-ro. Aurretik galdetu: beti lastertasun berean erortzen da? Sakatu «Jaurti». Arrastoko puntuak eta zintako markak gero eta bereizitago daude: 0,2 s bakoitzean aurrekoan baino distantzia handiagoa egiten du. Panelak «ERORTZEN» dio eta, iristean, «LURRERA!»: 3,03 s, 29,7 m/s-ko lastertasunarekin (v = −29,7 m/s: minus zeinuak jaisten ari dela adierazten du).
2. Aukeratu altzairuzko bola «Objektua» gisa, markatu «Beste objektu batekin alderatu» (bigarrena luma da) eta «Airea». Bola 3,05 s-tan iristen da; luma, 56,31 s-tan. Galdetu: zergatik? Kendu airea: «ALDI BEREAN!», biak 3,03 s-tan. Bereizten zituena airea zen, ez masa. Aldatu lekua «Ilargia»ra, airerik ez duena: batera erortzen dira 7,50 s-tan, Apollo 15eko luma eta mailua bezala. «Erronkak» paneleko lehen erronka da.
3. Itzuli «Lurra»ra, airerik gabe, eta ireki «Ekuazioak». Egiaztatu arbelean 45 = 4,9 · t²-k t = 3,03 s ematen duela eta v = −9,8 · 3,03 = −29,7 m/s dela.
4. «Gorantz jaurti» adibidea (0 m, 20 m/s), «Gelditu punturik altuenean» markatuta («Doikuntzak» engranajean). Jaurti aurretik, galdetu zenbat balio duten abiadurak eta azelerazioak goian-goian. Pausan, etiketak «PUNTURIK ALTUENA» dio, eraztun batek «altuera maximoa 20,4 m · v = 0» adierazten du, abiadura-gezia desagertu da (v = 0) eta azelerazioarena berdin jarraitzen du, beherantz. 2,04 s igaro dira.
5. Sakatu «Jarraitu». Jaitsiera igoeraren simetrikoa da: beste 2,04 s behar ditu eta lurrera iristen da, 4,08 s-tan, 20,0 m/s-ko lastertasunarekin, atera zen berberarekin. Igotzen ari den bitartean, abiadurak gorantz egiten du eta azelerazioak beherantz: horregatik moteltzen da.
6. Begiratu grafikoei, beti ikusgai. «Altuera denboraren arabera» parabola bat da, maximoa 2,04 s-tan duena; «Abiadura denboraren arabera» −9,8 m/s²-ko malda duen zuzen bat da, +20tik −20 m/s-ra pasatzen dena eta ardatza une berean mozten duena. ⤢ botoiarekin bat handitzen da, eta uneko lerroa arrastatuz v-ren balioa irakurtzen da edozein unetan. Malda bera da igotzean eta jaistean: azelerazioak ez du aldatzen.
7. «Kalkulatu eta egiaztatu» modua, «Balkoiraino» eta «Zenbat behar du?». Ikasleek koadernoan kalkulatzen dute, emaitza idazten dute eta «Egiaztatu» sakatzen dute. Balio du % 3 arteko errorea duen erantzunak edo bi zifra esanguratsutara biribildutakoak.

### Batxilergoko 1. maila: mugimenduen konposizioa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** E multzoa, «Zinematika»: «Objektu batek, kanpoko indarrarekin edo gabe, izan ditzakeen mugimendu ezberdinen denboraren araberako aldagai zinematikoak: fisikarekin eta eguneroko ingurunearekin lotutako benetako egoeren ebazpena» eta «Mugimendu konposatu baten ibilbidearen eta hori deskribatzeko magnitudeen arteko lotura.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko gertakarien analisian lege eta teoria zientifikoak aplikatzea), 1.2 (eguneroko egoeretatik abiatutako problemak ebaztea eta emaitzak behar bezala azaltzea), 2.1 (hipotesiak formulatzea eta egiaztatzea, lan esperimentala eta arrazoitze logiko-matematikoa erabiliz) eta 3.3 (prozesu baten informazioa hainbat formatutan interpretatzea eta adieraztea).

**Helburuak.** Hasierako abiadura osagaietan deskonposatzea. Jaurtiketa horizontala eta zeiharra deskribatzea, MZU horizontal baten eta MZUA bertikal baten konposizio gisa, elkarren artean independenteak. x(t) eta y(t) ekuazioak idaztea eta haietatik hegaldi-denbora, altuera maximoa eta irismena ateratzea. Arrazoitzea zergatik bi angelu osagarrik irismen bera ematen duten lurretik, eta zergatik aireak irismena eta angelu optimoa txikiagotzen dituen.

**Azalpen-sekuentzia (15-20 min).**

1. «Parabolikoa» modua, «Jaurtiketa horizontala» adibidea (20 m, 10 m/s, 0°). Begiratu bi metro-zintei: lurreko zintaren markak berdin bereizita geratzen dira (MZU, 10 m/s, hau da, 2 m 0,2 s-ro) eta zinta bertikalekoak, gero eta bereizitago (MZUA), erorketa aske batean bezala.
2. Markatu «Beste bola bat aldi berean askatu». Aurretik galdetu zeinek iritsiko den lehenago. Batera iristen dira, 2,02 s-tan («ALDI BEREAN!»), erorketa-denbora altueraren mende baino ez dagoelako; puntu-lerroek bi bolak altuera berean lotzen dituzte une bakoitzean. Jaurtitako bola eraikinaren oinetik 20,2 m-ra erortzen da.
3. Bektoreekin eta osagaiekin: vₓ ez da aldatzen hegaldi osoan; vᵧ beherantz hazten da 9,8 m/s segundo bakoitzean. Iristean, vₓ = 10,0 m/s eta vᵧ = −19,8 m/s (beherantz), eta lastertasuna |v| = √(10² + 19,8²) = 22,2 m/s da.
4. «Lurretik» adibidea (0 m, 20 m/s, 45°), «Gelditu punturik altuenean» markatuta. Gailurrean abiadura ez da zero: vₓ = 14,1 m/s geratzen da, horizontala. Jaurtiketa bertikalean soilik gelditzen da erabat. Altuera maximoa 10,2 m, irismena 40,8 m, hegaldi-denbora 2,89 s.
5. Markatu «Mantendu aurreko ibilbideak» eta jaurti 30°, 45° eta 60°-tan 20 m/s-rekin. 30°-k eta 60°-k puntu berean jotzen dute lurra, 35,3 m-ra: angelu osagarriak dira eta sin(2α) berdina da biendako. 45°-k urrunago iristen da. Egiaztatu x = v₀² · sin(2α) / g formularekin. «Erronkak» paneleko «Angelu bikiak» erronka da.
6. Markatu «Airea» tenis-pilotarekin. 45°-ko irismena 40,8 m-tik 25,7 m-ra jaisten da, ibilbidea asimetriko bihurtzen da (igo baino malkartsuago jaisten da) eta lerro etenak airerik gabeko parabola gogorarazten du. Airearekin, urrutien iristen den angelua 40° ingurura jaisten da.
7. «Teilatu-terraza batetik» adibidea (20 m, 15 m/s, 30°), «Ezkutatu emaitzak (aurreikusteko)» markatuta. Planteatu problema: hegaldi-denbora, altuera maximoa eta irismena. Ebatzi, kendu marka eta egiaztatu: 2,93 s, 22,9 m eta 38,0 m. Amaitzeko, «Kalkulatu eta egiaztatu» ataleko «Itura» eta «Bi angelu» problemak.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere gorputz astunak lehenago erortzen direlako ideiari eta punturik altuenean abiadura eta azelerazioa nahasteari egiten die aurre. Errenkada bakoitzak ohiko aurretiazko ideia eta simulazioarekin hura desegiteko modua adierazten ditu.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Objektu astunak azkarrago erortzen dira» | Airerik gabe, guztiak g azelerazio berarekin erortzen dira; bereizten dituena airearekiko marruskadura da | Luma eta altzairuzko bola alderatu 45 m-tik: airearekin, 56 s eta 3 s; airerik gabe, batera 3,03 s-tan («ALDI BEREAN!»). Ilargian, batera 7,50 s-tan |
| «Punturik altuenean azelerazioa zero da, objektua geldi dagoelako» | Azelerazioa g da beherantz hegaldi osoan, goian ere bai; zero bihurtzen dena abiadura bertikala da | «Gelditu punturik altuenean» bektoreekin: azelerazioaren gezia ez da aldatzen, eta «Abiadura denboraren arabera» grafikoan zuzenak malda bera du lehenago eta gero |
| «Igotzen ari den bitartean, jaurtiketaren indarrak gorantz bultzatzen du» | Askatu ondoren, indar bakarra (airerik gabe) pisua da; abiadura daramalako igotzen da, eta azelerazioa kontrako noranzkoan doalako balaztatzen da | Bektoreak «Gorantz jaurti» adibidean: gero eta laburragoa den gorako abiadura eta beti beherantz doan azelerazioa |
| «Jaurtiketa parabolikoan, punturik altuenean abiadura zero da» | vᵧ bakarrik bihurtzen da zero; vₓ berdin mantentzen da | «Lurretik» adibidea gailurrean pausatuta: gezi horizontala geratzen da eta panelak vₓ = 14,1 m/s eta «Abiadura ez da zero» erakusten ditu |
| «Horizontalki jaurtitako bala batek askatzen den batek baino denbora gehiago behar du erortzeko» | Bi mugimenduak independenteak dira: erorketa-denbora altueraren araberakoa baino ez da | «Beste bola bat aldi berean askatu»: biak batera iristen dira, eta puntu-lerroek altuera berean lotzen dituzte une bakoitzean |
| «Objektua zuzen doa eta gero bat-batean erortzen da» | Ibilbidea parabola bat da lehen unetik, g hasieratik ari delako | Arrastoa 0,1 s-ro jaurtiketa horizontalean eta zintetako markak: zinta bertikala jaurtiketaren unetik hasten da erorketa markatzen |
| «45°-ra beti urrunago iristen da» | Lurretik eta airerik gabe bakarrik; hasierako altuerarekin edo airearekin, angelu optimoa txikiagoa da | «Mantendu aurreko ibilbideak»: airearekin, 40°-k 45°-k baino apur bat urrunago iristen da; teilatu-terrazatik, 30°-k 45° gainditzen du |
| «Abiadura eta lastertasuna gauza bera dira» | Abiadurak norabidea eta zeinua du; lastertasuna zeinurik gabeko balioa da | Erorketa batean, v negatiboa ateratzen da (−29,7 m/s) eta panelak «29,7 m/s-ko lastertasunarekin» dio; Parabolikoa moduan, panelak lastertasuna v-ren modulu gisa ematen du |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak lehentasuna ematen dio zenbakiak klaseko problema batenekin bat etortzeari eta mugimenduen konposizioa argi ikusteari. Komeni da lizentzia hauek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **g konstantea eta Lur laua.** g = 9,8 m/s² hartzen da ibilbide osoan eta lurra laua da. Ehunka metroko altueretarako, errealitatearekiko aldea ez da nabaritzen.
2. **Objektua puntu bat da, eta handi marrazten da.** Ez du biraka egiten eta ez du errebotatzen: lurra ukitzean gelditzen da. Ez dago Magnus efekturik (efektua duen pilota bat okertzen duena). Objektuak eskalan baino handiago marrazten dira, eszenako zerrendak adierazten duen bezala, ikus daitezen.
3. **Aire-eredu sinple bat.** Airearekin, marruskadura abiaduraren karratuarekiko proportzionala da eta objektu bakoitza bere muga-abiaduraz definitzen da: altzairua 105 m/s, saskibaloia 20 m/s, tenisa 22 m/s, ping-ponga 9 m/s, papera 5 m/s eta luma 0,8 m/s. Balio orientagarriak dira; benetako luma batek, gainera, irristatu eta kulunkatu egiten da, eta panelak ohartarazten du. Airearekin, simulazioak mugimendua pausoz pauso kalkulatzen du, eta «Ekuazioak» paneleko ekuazioak airerik gabeko jaurtiketa beraren ekuazioak dira.
4. **Aireak Lurrean soilik dago.** Ilargiak ez du atmosferarik, baina Martek bai, oso hauskorra, eta simulazioak ez du kontuan hartzen. Jupiterrek ez du azalera solidorik: eszenak plataforma bat imajinatzen du eta airea kentzen du, g-ren balioa soilik alderatzeko.
5. **Geziak eskala desberdinetan.** Abiadura eta azelerazioa ez dira unitate berdinetan neurtzen; beraz, haien luzera erlatiboak ez du ezer esan nahi. Garrantzitsua norabidea da eta bakoitza nola aldatzen den.
6. **Zintetako markak eraikuntza bat dira.** Jaurtiketa osatzen duten bi mugimenduak bereizten dituzte, baina ez dira errealitatean existitzen.
7. **«Kalkulatu eta egiaztatu» ataleko tolerantzia.** «Balkoiraino» eta «Zenbat behar du?» problemetan, % 3 arteko errorea duen erantzuna ontzat ematen da. «Itura» eta «Bi angelu» problemetan, ituaren zentrotik 0,5 m baino gutxiagora erortzea (ituak 1 m-ko diametroa du). Guztietan, bi zifra esanguratsutara biribildutako erantzuna ere balio du.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/caida-libre/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 1. edo 2. maila (Natura Zientziak) | Hasi aurretik, 1. eta 2. jarduerak (kalkulurik gabe), Berrikusi zure ideiak | Saio erdia |
| DBHko 4. maila | 1.etik 4.era arteko jarduerak, Aplikatu ikasitakoa (1.etik 3.era) eta «Balkoiraino» eta «Zenbat behar du?» erronkak | 50-55 minutuko saio bat, edo bi ariketak klasean egiten badira |
| Batxilergoko 1. maila | 1. jarduera errepaso gisa, 5.etik 7.era arteko jarduerak, Aplikatu ikasitakoa (4. eta 5.) eta Gehiago jakiteko | Saio bat edo bi |

«Hasi aurretik» taulak gorputzen erorketari buruzko bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Airearekin, lumak ia minutu bat behar du 45 m-tik erortzeko: bola askoz lehenago iristen dela ikusi ondoren, grafikoan klik egin daiteke, denbora-ardatzaren amaieran, amaierara saltatzeko, edo «Berrabiarazi» sakatu.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | a) Faltsua: airerik gabe batera erortzen dira (1. jarduera). b) Faltsua: azelerazioa g da beherantz punturik altuenean ere (3. jarduera). c) Egia: igo eta jaisten da lastertasun berarekin maila berean (3. jarduera). d) Faltsua: aldi berean iristen dira (5. jarduera). e) Faltsua: gailurrean abiadura bertikala baino ez da deuseztatzen (6. jarduera) |
| 1. jarduera | Airearekin: altzairuzko bolak 3,05 s behar ditu eta lumak 56,31 s (ia minutu bat). Airerik gabe: biak 3,03 s. Ilargian: biak 7,50 s. Lumari desberdin erortzea eragiten diona airea da, ez bere masa: airerik gabe, objektu guztiak azelerazio berarekin erortzen dira |
| 2. jarduera | Arrastoko puntuak gero eta bereizitago daude: tarte bakoitzean distantzia handiagoa egiten du; beraz, lastertasuna handitzen da. Abiadurak: 0, −9,8, −19,6 eta −29,4 m/s 0, 1, 2 eta 3 s-tan (minus zeinuak jaisten ari dela adierazten du). t = 3,03 s eta lastertasuna 29,7 m/s. 45 = ½ · 9,8 · t², t = √(90 / 9,8) = 3,03 s; lastertasuna = 9,8 · 3,03 = 29,7 m/s. Lastertasuna 9,8 m/s handitzen da segundo bakoitzean: hori da g |
| 3. jarduera | Altuera maximoa 20,4 m 2,04 s-tan; lurrera itzultzen da 4,08 s-tan, 20,0 m/s-ko lastertasunarekin. Punturik altuenean v = 0 da eta azelerazioak 9,8 m/s² izaten jarraitzen du, beherantz. Igotzen ari den bitartean, abiadurak gorantz egiten du eta azelerazioak beherantz; horregatik moteltzen da. h = v₀² / (2g) = 400 / 19,6 = 20,4 m; t = v₀ / g = 2,04 s |
| 4. jarduera | «Altuera denboraren arabera» parabola bat da (kurba), maximoa 2,04 s-tan duena. «Abiadura denboraren arabera» jaisten ari den zuzen bat da: +20tik −20 m/s-ra pasatzen da eta ardatza 2,04 s-tan mozten du. Malda −9,8 m/s² da, azelerazioa, eta bera da igotzean eta jaistean |
| 5. jarduera | Batera iristen dira, 2,02 s-tan. Zinta horizontaleko markak berdin bereizita daude (MZU) eta zinta bertikalekoak, gero eta bereizitago (MZUA). Jaurtitako bola 20,2 m-ra erortzen da. Mugimendu horizontalak ez dio eragiten bertikalari: erorketa-denbora altueraren mende baino ez dago |
| 6. jarduera | Gailurrean, vᵧ = 0 eta vₓ = 14,1 m/s: abiadura ez da zero, horizontala da. vₓ berdina da hegaldi osoan. Azelerazioak g izaten jarraitzen du, beherantz. Altuera maximoa 10,2 m, hegaldi-denbora 2,89 s eta irismena 40,8 m |
| 7. jarduera | Airerik gabe: 15°, 30° eta 45°-k 20,4 m, 35,3 m eta 40,8 m ematen dituzte; 60° eta 75°-k, 35,3 m eta 20,4 m. Angelu osagarriek irismen bera ematen dute sin(2α) = sin(180° − 2α) delako. Maximoa, 45°-tan. Airearekin eta tenis-pilotarekin: 35°, 25,4 m; 40°, 25,9 m; 45°, 25,7 m. Irismenak asko jaisten dira eta angelurik onena txikiagoa da, 40° ingurukoa |
| Aplikatu ikasitakoa | 1) t = √(2 · 80 / 9,8) = 4,04 s; lastertasuna 9,8 · 4,04 = 39,6 m/s (v = −39,6 m/s). 2) h = 15² / 19,6 = 11,5 m; igoera-denbora = 15 / 9,8 = 1,53 s; hegaldia 3,06 s. 3) Ilargian, t = √(2 · 45 / 1,6) = 7,5 s, Lurrean 3,03 s ziren bitartean: g sei aldiz txikiagoa da gutxi gorabehera. 4) t = √(2 · 1,25 / 9,8) = 0,505 s; v₀ = 6 / 0,505 = 11,9 m/s. 5) vₓ = 25 · 0,80 = 20 m/s; vᵧ = 25 · 0,60 = 15 m/s; h = 15² / 19,6 = 11,5 m; t = 2 · 15 / 9,8 = 3,06 s; x = 20 · 3,06 = 61,2 m (simulazioak, 37°-ko angelu zehatzarekin, 61,3 m ematen ditu) |
| Gehiago jakiteko | 1) x = 15 · cos 30° · t = 13,0 · t; y = 20 + 7,5 · t − 4,9 · t². 2) y = 0 → 4,9 t² − 7,5 t − 20 = 0, t = 2,93 s; x = 38,0 m; altuera maximoa 20 + 7,5² / 19,6 = 22,9 m. 3) Iristean, vₓ = 13,0 m/s eta vᵧ = 7,5 − 9,8 · 2,93 = −21,2 m/s; lastertasuna 24,8 m/s, energiaren kontserbazioak ematen duen berbera: √(15² + 2 · 9,8 · 20) = 24,8 m/s. 4) 20 m-tik, 45°-tan irismena 35,8 m da, 30°-tan baino gutxiago: hasierako altuerarekin angelu optimoa 45° baino txikiagoa da |
