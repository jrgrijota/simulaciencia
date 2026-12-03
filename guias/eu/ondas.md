# Irakaslearen gida: uhinen simulazioa

## Laburpena

Uhinen simulazioa eszena bat da: bibragailu batek zinta bat lotuta duen soka bat edo altzairuzko malguki bat bibrarazten du, eta uhina eskuinera doa, kronometro bat duen 4 m-ko erregla baten gainean. Zeharkako uhinak eta luzetarakoak bereizten ditu, marrazkian bertan neurtzen ditu anplitudea eta uhin-luzera, eta periodoa, maiztasuna eta hedapen-abiadura erlazionatzen ditu. P zintak (edo P espirak) erakusten du uhinak energia garraiatzen duela, baina ez materia. Euskadin DBHko 4. mailako Fisika eta Kimikan erabiltzen da batez ere; «Batxilergoa» botoiarekin, Batxilergoko 2. mailako Fisikako uhin-higidurarako ere balio du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-ondas](https://jrgrijota.github.io/simulacion-ondas/) |
| Mailak | DBHko 4. maila eta Batxilergoko 2. maila (Fisika) |
| Irakasgaia | Fisika eta Kimika (DBHko 4.) eta Fisika (Batxilergoko 2.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Pantaila estuetan eszena goian geratzen da eta, behean, zutabe bakarrean, kontrolak, egoera-panela eta energia (edo grafikoak); azaltzeko, hobe da pantaila handi bat |
| Aurretiko ezagutzak | DBHko 4. mailarako, abiadura espazioa zati denbora gisa eta energia zinetikoa. Batxilergoko 2. mailarako, higidura harmoniko sinplea eta sinu funtzioa |
| Irisgarritasuna | Lau gai «Ezarpenak» atalean (SimulaCiencia, Iluna, Argia eta Kontraste handia), «Erritmoa» «normala», «erdia» eta «laurdena», pantaila osoa eta R tekla berrabiarazteko. Modu-aldaketak eta egoera-panelak dioena pantaila-irakurgailuek irakurtzen dituzte |

## Nola dabil simulazioa

Pantaila lau eremuko eszena bat da. Goian, goiburua: modu-erreta («Zeharkakoa · soka», «Luzetarakoa · malgukia» eta «Konparatu»), maila-erreta («DBH» eta «Batxilergoa»), «?» botoia «Zer da uhin bat?» laguntzarekin, «★ Erronkak» eta «Ezarpenak» engranajea. Azpian, fokuaren errenkada: «Fokua» «Uhin jarraitua» eta «Pultsu bat» aukerekin, «Igorri pultsua» botoia, gida-esaldi bat, «Pausa» eta «Berrabiarazi». Gero, eszena erreglarekin eta kronometroarekin eta, behean, hiru zutabe: kontrolak, egoera-panela eta «Energia, bai; materia, ez» (DBH) edo bi grafikoak (Batxilergoa).

| Modua | Zer ikusten da |
| --- | --- |
| Zeharkakoa · soka | Soka luze eta tenkatu bat, zinta gorri bat lotuta duela (P zinta). Ezkerrean, bibragailuak muturra igotzen eta jaisten du; soka benetako eskalan marrazten da, 0tik 4 m-ra doan erregla baten gainean. Puntu bakoitzak gora eta behera egiten du, uhina eskuinera doan bitartean |
| Luzetarakoa · malgukia | Malguki luze eta bigun bat, espirekin marraztua, eta gorriz markatutako espira bat (P espira). Bibragailuak bultzatu eta tiratu egiten du. Espirek joan-etorria egiten dute hedapen-norabidean, eta elkarrengandik hurbilago dauden eremuak («konpresioa», koloretako estalki urdina) eta urrunago daudenak («enrarezimendua», estalki laranja) sortzen dituzte |
| Konparatu | Biak batera, foku bera eta ingurune bera dituztela: soka goian eta malgukia behean, P bakarra dutela (zinta eta espira bibragailutik distantzia berera daude) |

| Kontrola | Tartea eta hasierako balioa | Zer egiten du |
| --- | --- | --- |
| «Fokua»: «Uhin jarraitua» / «Pultsu bat» | Hasieran: «Uhin jarraitua» | «Pultsu bat» aukeratuta bakarrik aktibatzen da «Igorri pultsua». «Pultsu bat» aukeratzean, edo «Berrabiarazi» sakatzean, pultsu bat ateratzen da dagoeneko. Pultsu bat ziklo oso bat da: gandor bat eta sakonune bat (malgukian, konpresio bat eta enrarezimendu bat) |
| «Anplitudea A» | 0,05etik 0,30 m-ra; hasieran 0,20 m | Bibragailuak finkatzen du. Aldatzean, aldaketa fokutik ateratzen da eta aurrera doa: segundo batzuetan uhin zaharra eta berria batera daude |
| «Maiztasuna f» | 0,25etik 2,00 Hz-ra; hasieran 1,00 Hz | Anplitudea bezala. λ aldatzen du, ez abiadura |
| «Abiadura v» | 0,5etik 3,0 m/s-ra; hasieran 1,50 m/s. Muturrak: «soka solteta» eta «oso tenkatua» (malgukian, «malguki bigun» eta «malguki gogor») | Inguruneak finkatzen du. Aldatzea soka (edo malguki) aldatzea da: panelaren etiketak «BESTE SOKA BAT» edo «BESTE MALGUKI BAT» dio, eta uhina bibragailutik hasten da berriro |
| P puntua | 0tik 4 m-ra, 0,1 m-ko saltoetan; hasieran 0,5 m | P zinta (edo P espira) eszenan zehar arrastatzen da. Teklatuarekin ere bai: «P puntuaren posizioa» kontrolak fokua Tab teklarekin hartzen du eta geziekin mugitzen da |
| «P-tik Q-ra distantzia · Δx» (Batxilergoan bakarrik) | 0tik 3 m-ra, 0,05 m-ko saltoetan; hasieran 0,75 m | Bigarren puntua, Q, P-tik bereizten du. «λ / 4», «λ / 2» eta «λ» botoiek Δx uhin-luzeraren zatiki horretan jartzen dute. Q ere eszenan zehar arrastatzen da |
| «Pausa» / «Jarraitu» eta «Berrabiarazi» | — | «Berrabiarazi»-k ingurunea atseden-egoeran uzten du eta uhina fokutik berriro jaurtitzen du: frontea («frontea» etiketa duen marra etena) erreglaren amaierara arte nola aurreratzen den ikusten da. R teklak gauza bera egiten du |
| «Ezarpenak» (engranajea) | «Erritmoa»: «normala» (hasierakoa), «erdia» edo «laurdena». «Erakutsi λ, A, gandorrak eta sakonuneak» aktibatuta | «Erritmoa»-k eszena astiroago mugiarazten du; kronometroak uhinaren denbora markatzen du beti, ez benetakoa («laurdena» aukeran, kronometroaren 1 s 4 s errealak dira). Laukiak kotak eta etiketak ezkutatzen edo erakusten ditu. Gainera: «Pantaila osoa» eta «Gai bisuala» |

Azalpena sostengatzen duten eszenako eta panelaren elementuak:

- **Kotak.** Uhin-luzera elkarren segidako bi gandorren (edo bi konpresioren) artean neurtzen da eta bere balioarekin etiketatzen da, adibidez «λ = 1,50 m». Gezi gorri batek A anplitudea markatzen du, oreka-lerrotik gandor batera. Uhin-luzera 2 m inguru baino handiagoa bada, batzuetan ez dira bi gandor sartzen erreglan eta kota ez da ikusten; balioak panelean jarraitzen du.
- **P zinta (edo P espira).** Gorria da, bere ibilbidea (−Atik +Ara) markatzen duen marra eten batekin. Beti itzultzen da bere lekura. Pultsu bat P-tik igaro berritan, «ENERGIA BAI, MATERIA EZ» zigilua agertzen da.
- **Egoera-panela.** Koloretako etiketa batek («UHINA AURRERA DOA», «UHINA P-RA IRISTEN DA», «SOKA OSOAK BIBRATZEN DU», «PULTSU BAT», «PULTSUA AURRERA DOA», «PULTSUA P-TIK IGARO DA», «FOKU BERA, INGURUNE BERA», «ENERGIA GEHIAGO», «λ LABURTZEN DA», «BESTE SOKA BAT»…) zer gertatzen ari den esaten du, eta azpian bi edo hiru esalditan azaltzen du. Azkenekoz ukitutako kontrolari erantzuten dio.
- **DBH: panelaren azpialdea.** A, λ, T, f eta v, unitateekin, eta azpian v = λ · f kontua uneko balioekin («1,50 m · 1,00 Hz = 1,50 m/s»). Pultsu batekin, kontuaren ordez «pultsuak 1,50 m ditu eta 1,00 s irauten du» jartzen du.
- **DBH: «Energia, bai; materia, ez».** «Uhinak aurrera egin du» (edo «Pultsuak aurrera egin du») eta «P zinta eskuinera mugitu da» (beti 0 m markatzen du) errenkadak, eta «Uhinak garraiatzen duen energia» (E ∝ A² · f²), barra lineal batean, E₀, 4 E₀ eta 9 E₀ markekin. E₀ da A = 0,20 m eta f = 1,00 Hz dituenaren energia, eta 9 E₀ da gehienezkoa (A = 0,30 m eta f = 2,00 Hz).
- **Batxilergoa: panela.** «Ekuazioa (SI)», zenbakiekin (adibidez, «y(x, t) = 0,20 · sin(6,28 · t − 4,19 · x)»; malgukian, y-ren ordez ξ), ω pultsazioa eta k uhin-zenbakia, eta «P–Q desfasea: Δφ = k · Δx = 4,19 · 0,75 = 3,14 rad = π». Koloretako etiketak P eta Q «FASEAN», «FASE-OPOSIZIOAN» edo «Q ATZERATUTA DOA» ote dauden esaten du, eta uhinak zenbat denbora behar duen P-tik Q-ra joateko.
- **Batxilergoa: grafikoak.** «Elongazioa – posizioa (argazkia t = … s-n)», uhin osoaren argazkia P, Q eta λ kotarekin, eta «Elongazioa – denbora», P eta Q-ren azken 8 s T kotarekin eta P-ren elongazioa eta bibrazio-abiadura une horretan, bere maximoarekin, ematen dituen koadro batekin («gehien. A · ω = 1,26»). Grafiko bakoitzaren ⤢ botoiak eszenaren gainean handitzen du; ✕ edo Esc teklak bere lekura itzultzen du. «Luzetarakoa · malgukia» moduan «Desplazamendua – posizioa…» eta «Desplazamendua – denbora» deitzen dira eta ξ marrazten dute; «Konparatu» moduan, «Posizioa: argazkia t = … s-n» eta «Denboraren arabera».
- **«?» laguntza.** «Zer da uhin bat?» panelak lau ideia nagusi biltzen ditu («Energia, bai; materia, ez.», zeharkakoa eta luzetarakoa, «Fokuak A eta f finkatzen ditu; ingurunea v.» eta soinua), mailako formulak (T = 1 / f, v = λ · f, E ∝ A² · f²; Batxilergoko mailan, ekuazioa, ω, k, bibrazio-abiadura eta Δφ = k · Δx) eta zeharkako eta luzetarako uhinen adibideak.
- **Erronkak.** «★ Erronkak» aukerakoak diren bost erronka irekitzen ditu: «Lortu λ = 0,50 m-ko uhin bat.», «Lau doitu energia maiztasuna ukitu gabe.», «Lortu uhina erreglaren amaierara 2 s baino gutxiagoan iristea.» («Abiadura v» ukitu behar da), «Bidali pultsu bat eta utzi P-tik igaro dadin.» («Igorri pultsua» botoiarekin) eta «(Batxilergoa) Jarri P eta Q fase-oposizioan malgukian.». Lortutakoa nabigatzaile horretan bakarrik gordetzen da. Ez dago zigilu-albumik.

## Maila bakoitzean nola erabili

DBHko 4. mailan, simulazioak uhinak energia-garraio gisa, bi uhin motak eta haiek deskribatzen dituzten magnitudeak lantzen ditu. Batxilergoko 2. mailan, oszilazio-grafikoak posizioaren eta denboraren arabera, uhin-ekuazioa, hedapen-abiaduraren eta bibrazio-abiaduraren arteko aldea eta fase-diferentzia lantzen ditu. Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Euskadin uhinak DBHko 4. mailan baino ez dira agertzen, energia-transferentzien barruan; DBHko 1.-3. mailek ez dituzte lantzen. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 4. maila (Fisika eta Kimika): uhinek energia garraiatzen dute

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa: «Energia-transferentziak: lana eta beroa, indarrekin edo tenperatura-diferentziarekin lotutako sistemen arteko energia-transferentziarako modu gisa. Argia eta soinua, energia transferitzen duten uhin gisa.*». A multzoa: «Hizkuntza zientifikoa: unitateen sistemen eta horien sinboloen erabilera egokia. Hainbat zientzia- eta ikas-egoeratarako egokiak diren tresna matematikoak.*» eta «Ikaskuntza zientifikoko hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak […].*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimikoak ulertzea eta printzipio, teoria eta lege egokien arabera zorrotz azaltzea), 1.2 (problemak lege egokiekin ebaztea, emaitzak zuzen eta zehatz adieraziz), 2.2 (modu esperimentalean edo deduktiboan egiazta daitezkeen erantzunak aurreikustea) eta 3.2 (unitate-sistemak eta tresna matematikoak behar bezala erabiltzea).

Curriculumak ez ditu izenez aipatzen anplitudea, uhin-luzera edo uhin motak; «argia eta soinua, energia transferitzen duten uhin gisa» azaltzean sartzen dira.

**Helburuak.** Uhina materia garraiatu gabe energia garraiatzen duen perturbazio bat dela azaltzea. Zeharkako uhinak eta luzetarakoak bereiztea eta adibideak ematea. Marrazki batean anplitudea, uhin-luzera, gailurrak eta haranak identifikatzea. Periodoa, maiztasuna, uhin-luzera eta abiadura erlazionatzea, T = 1 / f eta v = λ · f erabiliz.

**Azalpen-sekuentzia (15-20 min).**

1. «Zeharkakoa · soka» modua, «Fokua»: «Pultsu bat». Aukeratzean pultsu bat ateratzen da dagoeneko; «Igorri pultsua»-k beste bat jaurtitzen du. Arrastatu P zinta sokaren erdira (erreglaren 2 marka) eta galdetu aurretik: zintak pultsuarekin batera bidaiatuko du? Pultsua igarotzen da eta zinta igo, jaitsi eta bere lekura itzultzen da; «ENERGIA BAI, MATERIA EZ» zigilua agertzen da. Bidaiatzen duena perturbazioa da, eta harekin batera energia. «Energia, bai; materia, ez» koadroan, «Pultsuak aurrera egin du» 4 m baino gehiagora iristen da eta «P zinta eskuinera mugitu da» 0 m-an geratzen da.
2. Aldatu «Uhin jarraitua» aukerara eta sakatu «Berrabiarazi». Frontea 1,50 m/s-ko abiaduran doa eta 4 m egiteko 2,7 s inguru behar ditu (kronometroak markatzen du). Panelaren etiketa «UHINA P-RA IRISTEN DA» eta «SOKA OSOAK BIBRATZEN DU» etiketetatik igarotzen da; «Uhinak aurrera egin du» 4,00 m-ra iristen da eta zinta 0 m-an geratzen da.
3. Irakurri kotak: anplitudea 0,20 m eta uhin-luzera 1,50 m, bi gandorren artean. Periodoa neurtzeko, aukeratu «laurdena» «Erritmoa» atalean eta begiratu kronometroa: P zintak 1,00 s behar du (uhinarenak; 4 s errealak) oszilazio oso bat egiteko. f = 1,00 Hz-rekin, oszilazio bat segundoko.
4. Igo «Maiztasuna f» 2,00 Hz-ra. Aldaketa fokutik ateratzen da: uhin berria, estuagoa, aurrera doa eta zaharra bultzatzen du. Etiketak «λ LABURTZEN DA» dio eta kota λ = 0,75 m-ra pasatzen da: maiztasun bikoitzarekin, uhin-luzera erdia. Egiaztatu panelean: 0,75 m · 2,00 Hz = 1,50 m/s. Abiadura ez da aldatu, ingurunea bera delako.
5. Itzuli 1,00 Hz-ra eta igo «Abiadura v» 3,0 m/s-ra. Etiketak «BESTE SOKA BAT» dio eta uhina berriro hasten da: λ = 3,00 m. Azaldu abiadura ingurunearen mende dagoela (soka tenkatuago bat, soinua airean edo uretan) eta maiztasuna, fokuaren mende.
6. Energia: A = 0,10 m-rekin barrak «0,25 E₀» markatzen du; A = 0,20 m-rekin, «1,00 E₀». Anplitude bikoitzarekin, lau aldiz energia gehiago. Lotu lurrikara batekin edo bozgorailu baten bolumenarekin. f = 2,00 Hz eta A = 0,20 m-rekin, «4,00 E₀».
7. «Luzetarakoa · malgukia» modua eta, ondoren, «Konparatu». Malgukiaren espirek uhina doan norabide berean bibratzen dute. Sokaren gandorrak eta sakonuneak malgukiaren konpresioei eta enrarezimenduei dagozkie, eta uhin-luzera berdin neurtzen da, bi konpresioren artean. Ireki «?» eta errepasatu adibideak: argia zeharkakoa da; soinua, luzetarakoa. Amaitzeko, proposatu zerrendako erronkak.

### Batxilergoko 2. maila (Fisika): uhin-higidura

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa, «Bibrazioak eta uhinak»: «Oszilazio-higidura: gorputz oszilatzaile baten aldagai zinematikoak eta energia-kontserbazioa sistema horietan.», «Uhin-higidura: oszilazio-grafikoak posizioaren eta denboraren arabera, hori deskribatzen duen uhin-ekuazioa eta mugimendu harmoniko sinplearekin duen erlazioa. Uhin-higidura mota desberdinak naturan.» eta «Uhin-fenomenoak: […] Soinu-uhinak eta horien ezaugarriak. […]».

**Ebaluazio-irizpideak.** 1.2 (problemak modu esperimentalean eta analitikoan ebaztea, fisikaren printzipioak, legeak eta teoriak erabiliz), 2.1 (sistema naturalen eboluzioa aztertzea eta ulertzea, fisikaren ereduak, legeak eta teoriak erabiliz), 3.2 (unitateak zorrotz erabiltzea eta aldagai fisikoak erlazionatzen dituzten grafikoak lantzea eta interpretatzea) eta 5.2 (prozesu fisikoak laborategi erreal edo birtualetan erreproduzitzea, haiek baldintzatzen dituzten aldagaiak aldatuz).

Curriculumak ez ditu izenez aipatzen bibrazio-abiadura eta fase-diferentzia; «uhin-ekuazioan» eta «mugimendu harmoniko sinplearekin duen erlazioan» sartzen dira.

**Helburuak.** Uhin harmoniko baten ekuazioa A, f eta v-tik abiatuta idaztea. y(x) grafikoa uhinaren argazki gisa eta y(t) grafikoa puntu baten higidura harmoniko sinple gisa interpretatzea. Hedapen-abiadura bibrazio-abiaduratik bereiztea. Bi punturen arteko fase-diferentzia kalkulatzea eta noiz bibratzen duten fasean edo aurkako fasean ezagutzea.

**Azalpen-sekuentzia (15-20 min).**

1. Sakatu «Batxilergoa» hasierako balioekin (A = 0,20 m, f = 1,00 Hz, v = 1,50 m/s). Kalkulatu arbelean ω = 2π f = 6,28 rad/s, λ = v / f = 1,50 m eta k = 2π / λ = 4,19 rad/m, eta egiaztatu «Ekuazioa (SI)» atalean: y(x, t) = 0,20 · sin(6,28 · t − 4,19 · x).
2. Konparatu bi grafikoak. «Elongazioa – posizioa» grafikoan bi gandorren arteko distantzia λ da; «Elongazioa – denbora» grafikoan P-ren bi maximoren arteko distantzia T da. ⤢ botoiarekin bakoitza handitzen da. Inguruneko puntu bakoitzak higidura harmoniko sinplea egiten du; uhina higidura hori atzerapenarekin errepikatua da.
3. Bibrazio-abiadura: A ω = 1,26 m/s, v = 1,50 m/s-ren desberdina. Gelditu eta begiratu «Elongazioa – denbora» grafikoko koadroa: P oreka-posiziotik igarotzen denean bere bibrazio-abiadura maximoa da («gehien. A · ω = 1,26»); gandor batean zero da. Igo anplitudea 0,30 m-ra: v ez da aldatzen, bibrazio-abiadura maximoa 1,88 m/s-ra pasatzen da.
4. Fase-diferentzia. Δx = 0,75 m-rekin (λ / 2), «P–Q desfasea»-k 3,14 rad = π ematen du, etiketak «FASE-OPOSIZIOAN» dio eta bi grafikoetan P eta Q beti kontrakoan doaz. Sakatu «λ»: Δφ = 6,28 rad = 2π, «FASEAN», eta kurbak gainjartzen dira. «λ / 4» aukerarekin, Q periodoaren laurdena (0,25 s) P-ren atzetik doa eta Δφ = 1,57 rad (kontrolak Δx = 0,38 m erakusten du, hau da, 0,375 m biribilduta).
5. Problema: zein da distantzia minimoa oposizioan dauden bi punturen artean, f = 2,00 Hz eta v = 3,0 m/s bada? λ = 1,50 m eta Δx = 0,75 m. Jarri balio horiek (v aldatzean uhina berriro hasten da) eta egiaztatu «λ / 2» botoiarekin.
6. «Luzetarakoa · malgukia» modua: grafikoari «Desplazamendua – posizioa» deitzen zaio eta ξ irudikatzen du, hedapen-norabidean zeharreko desplazamendua. Konpresioak ξ(x) kurbak zerotik behera pasatzen den lekuan daude. Ekuazio berak bi uhin motak deskribatzen ditu; aldatzen dena bibrazioaren norabidea da. «(Batxilergoa) Jarri P eta Q fase-oposizioan malgukian.» erronka «λ / 2» botoiarekin ebazten da.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere materia uhinarekin batera bidaiatzen dela dioen ideiari eta uhinaren abiadura eta partikulena nahasteari egiten die aurre. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Partikulek uhinarekin bidaiatzen dute» | Partikula bakoitzak bere posizioaren inguruan oszilatzen du; perturbazioak eta energiak bidaiatzen dute | Arrastatu P erdira eta igorri pultsu bat: zinta igo, jaitsi eta bere lekura itzultzen da. «P zinta eskuinera mugitu da» errenkadak beti 0 m markatzen du |
| «Fokua azkarrago mugitzen badut, uhina azkarrago doa» | Abiadura ingurunearen mende dago; maiztasunak uhin-luzera aldatzen du | Pasatu 1etik 2 Hz-ra: v-k 1,50 m/s-an jarraitzen du eta λ 1,50etik 0,75 m-ra jaisten da |
| «Uhin altuago bat azkarrago doa edo luzeagoa da» | Anplitudeak ez ditu v eta λ aldatzen; energia aldatzen du | Igo A 0,10etik 0,30 m-ra: λ eta v berdinak, eta energia 0,25 E₀-tik 2,25 E₀-ra pasatzen da |
| «Uhinaren abiadura eta partikulena berdinak dira» | Desberdinak dira: v = λ · f; bibrazioaren abiadura maximoa A ω da | Batxilergoa: 1,50 m/s 1,26 m/s-ren aldean; bigarrena A-rekin aldatzen da eta lehena ez |
| «Luzetarako uhin batean ez dago uhin-luzerarik ez anplituderik» | Magnitude berberak ditu: λ bi konpresioren artean eta A hedapenaren norabidean | «Konparatu» modua: λ kota bera sokan eta malgukian |
| «y(x) grafikoa partikula batek egiten duen bidea da» | y(x) ingurune osoaren argazki bat da; puntu baten higidura y(t) da | Konparatu Batxilergoko bi grafikoak eta begiratu P nola mugitzen den eszenan |
| «Fokuko aldaketa batek uhin osoa aldatzen du batera» | Aldaketak denbora behar du puntu bakoitzera iristeko, v abiaduran bidaiatzen duelako | Aldatu maiztasuna uhina martxan dagoela: segundo batzuetan λ zaharra eta berria batera daude |
| «Uhin azkarrago bat maiztasun handiagoko uhina da» | Maiztasuna fokuak finkatzen du eta abiadura, ingurunea | Igo «Abiadura v» f finkoarekin: λ handitzen da eta f ez da aldatzen |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak lehentasuna ematen dio uhinaren magnitudeak argi ikusteari. Horretarako, ingurunea ideal gisa tratatzen du eta begiz jarrai daitezkeen eskalak aukeratzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Moteltzerik eta islapenik gabe.** Uhinak ez du energiarik galtzen aurrera egitean, eta soka («soka aurrera doa →») erreglatik harago jarraitzen du uhina itzuli gabe: ez dago uhin islaturik ezta geldikorrik ere. Benetako soka batean uhina ahuldu egiten da eta muturrean errebotatzen du.
2. **Laborategi motelaren eskalak.** Maiztasunak (0,25–2 Hz) eta abiadurak (0,5–3 m/s) uhina begiz jarraitzeko aukeratu dira. Arrazoizkoak dira soka edo malguki luze batentzat, baina soinuak airean 340 m/s inguru egiten ditu eta entzun daitezkeen maiztasunak 20 eta 20 000 Hz artekoak dira.
3. **Malgukiaren desplazamendu murriztuak.** Malgukian, A · k handia denean, desplazamenduak eskala murriztuan marrazten dira espirak gurutza ez daitezen, eta eszenak adierazten du («Desplazamenduak % 72 eskalan, espirak gurutzatu gabe»; A = 0,30 m eta f = 1,00 Hz-rekin, % 48). λ-ren kotek zehatzak izaten jarraitzen dute. Soka benetako eskalan marrazten da: A eta λ erregla berarekin neurtzen dira.
4. **Energia erlatiboa da.** Barrak E ∝ A² · f² erabiltzen du eta ez du joulerik ematen, benetako energiak ingurunearen masaren eta abiaduraren mende ere dagoelako. Eskala linealean dago: anplitude bikoitzarekin, barra laukoitza; gehienezkoa 9 E₀ da (A = 0,30 m eta f = 2,00 Hz).
5. **Abiadura aldatzea ingurunea aldatzea da.** Eszenak ez du jada bidaiatzen ari zen uhina luzatzen: soka (edo malgukia) aldatzen du eta uhina bibragailutik hasten da berriro. Errealitatean, beste ingurune batera pasatzen den uhinak abiadura eta uhin-luzera mugatik aurrera bakarrik aldatzen ditu, eta maiztasuna mantentzen da.
6. **Pultsu bat ziklo oso bat da.** Beti sinu-ziklo bakar baten itxura du, gandor bat eta sakonune bat (konpresio bat eta enrarezimendu bat), λ = v / f luzerarekin eta T = 1 / f iraupenarekin. Benetako pultsu batek edozein forma izan dezake.
7. **Ekuazioak uhin jarraitua bakarrik deskribatzen du.** Uhin zahar bat eta berri bat batera dauden bitartean, panelak abisatzen du noraino balio duen («Ekuazioa (SI): x = … m-ra arte balio du, azken aldaketa iritsi den lekuraino»); pultsu batekin, igarotzen den bitartean bakarrik balio du.
8. **Malgukiak eta sokak uhin bera partekatzen dute.** Higidura bera marrazten da, y(x, t) elongazioarekin sokan eta ξ(x, t) desplazamenduarekin malgukian. Konpresioen eta enrarezimenduen itzala uhin horretatik bertatik ateratzen da (malgukiaren deformazioa bibrazio-abiadura zati v-rekiko proportzionala da); ez da presiorik kalkulatzen.
9. **Ez du argiaren natura lantzen.** Uhin elektromagnetikoak zeharkako uhinaren adibide gisa baino ez dira agertzen. Fotoiaren energia (E = h f = h c / λ), uhin-korpuskulu dualtasuna eta efektu fotoelektrikoa Batxilergoko 2. mailako Fisikakoak dira, eta espektro atomikoen simulazioarekin lantzen dira.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/ondas/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko. 4. eta 5. jarduerek eszenako erronka aukerako bat proposatzen dute.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 4. maila | Fitxa osoa, Gehiago jakiteko izan ezik | 50-55 minutuko saio bat, edo bi problemak klasean egiten badira |
| Batxilergoko 2. maila (Fisika) | 3. eta 5. jarduerak errepaso gisa eta Gehiago jakiteko | Saio bat |

«Hasi aurretik» taulak uhinei buruzko bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Maiztasuna aldatzean, uhin berriak segundo batzuk behar ditu soka betetzeko: komeni da amaierara iritsi arte itxarotea marrazkian λ irakurri aurretik. λ = 3,00 m-rekin (0,50 Hz, edo 3,0 m/s 1,00 Hz-rekin) kota batzuetan ez da erreglan sartzen: balioa panelean irakurtzen da.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Guztiak faltsuak. a) Soka zati bakoitzak oszilatu egiten du eta bere lekura itzultzen da (1. jarduera). b) Abiadura ingurunearen mende dago; fokua azkarrago mugitzean uhin-luzera jaisten da (3. jarduera). c) Anplitudeak ez du abiadura aldatzen; energia aldatzen du (5. jarduera). d) λ bi konpresioren artean du eta anplitudea hedapen-norabidean (6. jarduera). e) Ura igo eta jaitsi egiten da; hondartzara iristen dena energia da (1. jarduera eta 4. problema) |
| 1. jarduera | P zinta igo, jaitsi eta bere lekura itzultzen da; «P zinta eskuinera mugitu da»-k 0 m markatzen du. Pultsua sokaren amaierara iristen da («Pultsuak aurrera egin du» 4 m baino gehiagora pasatzen da) eta «ENERGIA BAI, MATERIA EZ» zigilua ateratzen da. Perturbazioa bidaiatzen du eta, harekin batera, energia. Uhin bat ingurune batean hedatzen den perturbazio bat da, materiarik garraiatu gabe energia garraiatzen duena |
| 2. jarduera | A = 0,20 m (oreka-lerrotik gandor batera); λ = 1,50 m (bi gandorren artean); T = 1,00 s (P-ren oszilazio bat; «laurdena» aukeran 4 s errealetan ikusten da); f = 1,00 Hz; v = 1,50 m/s (frontea 2,7 s inguru behar ditu 4 m egiteko). T = 1 / 1,00 = 1,00 s eta v = 1,50 · 1,00 = 1,50 m/s. 1 Hz segundoko oszilazio bat da |
| 3. jarduera | 0,50 Hz: T = 2,00 s, λ = 3,00 m. 1,00 Hz: T = 1,00 s, λ = 1,50 m. 2,00 Hz: T = 0,50 s, λ = 0,75 m. v = 1,50 m/s eta λ · f = 1,50 m/s hiru kasuetan. Abiadura ez da aldatzen; zenbat eta maiztasun handiagoa, orduan eta uhin-luzera txikiagoa. Aldaketa fokutik ateratzen da eta uhinaren abiaduran aurrera doa; beraz, segundo batzuetan uhin zaharra eta berria batera daude |
| 4. jarduera | λ = 1,00 m 1,0 m/s-rekin, 1,50 m 1,5 m/s-rekin eta 3,00 m 3,0 m/s-rekin. Maiztasuna (eta periodoa) fokuak finkatzen du; abiadura, ingurunea; uhin-luzera biren mende dago. Adibideak: soinua airetik uretara pasatzean azkarrago doa; argia airetik beirara pasatzean astiroago doa; ur gutxiko eremu batera iristen den olatu bat. Erronka: λ = v / f = 0,50 m, adibidez f = 2,00 Hz eta v = 1,0 m/s-rekin, edo f = 1,00 Hz eta v = 0,5 m/s-rekin |
| 5. jarduera | v = 1,50 m/s kasu guztietan. λ = 1,50 m 1,00 Hz-rekin eta 0,75 m 2,00 Hz-rekin. Energia: 0,25 E₀ 0,10 m-rekin, 1,00 E₀ 0,20 m-rekin, 2,25 E₀ 0,30 m-rekin eta 4,00 E₀ 2,00 Hz-rekin. Anplitudeak ez ditu v eta λ aldatzen: energia aldatzen du, A² · f²-rekiko proportzionala dena. Anplitudea bikoizten bada, energia lau aldiz biderkatzen da: bozgorailu indartsuago batek aire gehiago mugitzen du; anplitude handiagoko lurrikara batek askoz gehiago suntsitzen du. Erronka: anplitudeak 0,10etik 0,20 m-ra (bikoitza) pasatu behar du f = 1,00 Hz-rekin |
| 6. jarduera | Soka: partikulek gora eta behera bibratzen dute, uhinaren aurrerapenarekiko perpendikularki. Malgukia: aurrera eta atzera bibratzen dute, uhina doan norabide berean. Gandorrak konpresioei dagozkie (partikulak elkarrekin) eta sakonuneak enrarezimenduei (bananduta). λ = 1,50 m bietan. Soinua: luzetarakoa. Argia: zeharkakoa. Sokasaltoko soka: zeharkakoa. Luzatu eta konprimitzen den malgukia: luzetarakoa |
| Aplikatu ikasitakoa | 1) T = 1 / 5 = 0,20 s; v = 0,40 · 5 = 2,0 m/s. 2) λ = 340 / 440 ≈ 0,77 m. 3) f = 10 / 20 s = 0,5 Hz; T = 2 s; v = 3 · 0,5 = 1,5 m/s. 4) Olatua energia garraiatzen duen perturbazio bat da, ez ura: untziak, ur-partikula bakoitzak bezala, gora eta behera egiten du bere posizioaren inguruan |
| Gehiago jakiteko | 1) ω = 2π · 1 = 6,28 rad/s; λ = 1,50 m; k = 2π / 1,50 = 4,19 rad/m; y(x, t) = 0,20 · sin(6,28 · t − 4,19 · x) (SI). 2) A · ω = 0,20 · 6,28 = 1,26 m/s, v = 1,50 m/s-ren desberdina. A = 0,30 m-rekin, A · ω = 1,88 m/s eta v ez da aldatzen. 3) «λ / 2»: Δφ = π rad = 3,14 rad, fase-oposizioan, kurba kontrakoak. «λ»: Δφ = 2π rad = 6,28 rad (0ren baliokidea), fasean, kurbak gainjarrita |
