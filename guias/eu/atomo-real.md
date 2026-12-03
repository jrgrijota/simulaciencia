# Irakaslearen gida: Atomoa barrutik simulazioa

## Laburpena

«Atomoa barrutik» simulazioak protoiekin, neutroiekin eta elektroiekin atomoak eraikitzeko aukera ematen du, eta partikula bakoitzak zer erabakitzen duen ikusteko: elementua, isotopoa edo ioia. Gainera, nukleo erradioaktibo bat nola eraldatzen den erakusten du, eta nukleoa benetako eskalan zein txikia den. Euskadin DBHko 3. mailako Fisika eta Kimikan erabiltzen da batez ere; DBHko 4. mailan eta Batxilergoko Fisikan ere badu aplikaziorik.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-atomo-real](https://jrgrijota.github.io/simulacion-atomo-real/) |
| Mailak | DBHko 3. maila (erabilera nagusia), DBHko 4. maila; Batxilergoko 1. mailan, taula periodikoaren propietateen errepaso gisa, eta Batxilergoko 2. mailako Fisikan, erradioaktibitatea lantzeko |
| Irakasgaia | Fisika eta Kimika; Kimika eta Fisika Batxilergoan |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Protoiak, neutroiak eta elektroiak; benetako eskalarako, 10en berreturak eta luzera-unitateak (m, pm, fm) |
| Irisgarritasuna | «Ezarpenak» engranajean lau gai («SimulaCiencia», «Iluna», «Argia» eta «Kontraste handia»), «Pantaila osoa», teklatua (Tab botoietara joateko, geziak taulan mugitzeko, ← eta → zoom-a aldatzeko, R berrabiarazteko, Esc ixteko, zuriune-barra «Itxaron» eteteko) eta pantaila-irakurgailuek irakurtzen dituzten mezuak |

## Nola dabil simulazioa

Pantaila hiru zatiko eszena bat da. Ezkerrean daude elementuaren «Taula periodikoko laukia», «Horrela idazten da» (goian A masa-zenbakia, behean Z zenbaki atomikoa eta karga) eta «Protoiak», «Neutroiak» eta «Elektroiak» kontagailuak, bakoitza bere «−» eta «+» botoiekin (sakatuta mantenduz gero, errepikatu egiten dute). Erdian atomoaren eredua dago, eta azpian «Ereduaren ikuspegia» hautatzailea. Eskuinean, panel batek zer gertatzen den azaltzen du, «Karga elektrikoa» ematen du eta «Nukleoen mapa» eta isotopoaren lerroa erakusten ditu. Behean taula periodiko bat dago, Z = 1etik 36ra bitarteko elementuekin, urrearekin eta uranioarekin. Goiburuan «?» («Zer dago atomo baten barruan?» laguntza), «★ Erronkak» eta «Ezarpenak» engranajea («Pantaila osoa» eta «Gai bisuala») daude, eta azpian «Ikasgelarako esteka» eta «Berrabiarazi».

Irekitzean karbono-12 neutroa (6 protoi, 6 neutroi eta 6 elektroi) erakusten du, «Orbitak» ikuspegian. «Berrabiarazi» (edo R tekla) egoera horretara itzultzen da.

| Kontrola | Irakasleak zer kontrolatzen duen | Zer erakusten duen |
| --- | --- | --- |
| «Protoiak» («−» eta «+») | 1etik 92ra (hasierakoa 6) | Elementua aldatzen dute. «BESTE ELEMENTU BAT» etiketa eta, elementu batera lehen aldiz iristean, «BESTE ELEMENTU BAT!» zigilua, «6 → 7 protoi: nitrogeno» testuarekin |
| «Neutroiak» («−» eta «+») | 0tik Z-ren araberako gehienera (18ra arte Z = 6 denean; 160ra arte uranioan); hasierakoa 6 | Isotopoa aldatzen dute. «ISOTOPOA» etiketa (egonkorra edo erradioaktiboa) edo «EZ DA EXISTITZEN» nukleoa elkartuta ez bada mantentzen |
| «Elektroiak» («−» eta «+») | 0tik Z + 4ra (hasierakoa 6) | Karga aldatzen dute. «IOI POSITIBOA», «IOI NEGATIBOA» etiketak eta, elektroirik gabe, «NUKLEOA BAKARRIK». Geruzak birbanatzen dira |
| Taula periodikoa | Laukia sakatu (Z = 1etik 36ra, Au eta U) | Haren isotopo ugarienaren atomo neutroa eraikitzen du. Ez du izarrik uzten albumean |
| «Ereduaren ikuspegia»: «Orbitak» (hasierakoa) | Hautatzaileko botoi bat | Bohr-en eredua: elektroi bakoitza bere orbitan biratzen da. Azpititulua: «Bohr-en eredua · nukleoa eta orbitak eskalan gabe» |
| «Ereduaren ikuspegia»: «Hodeia» | Hautatzaileko botoi bat | Elektroiak bere geruzako toki batean agertzen dira eta segundo bat edo bi pasatzean tokiz aldatzen dira, ibilbiderik gabe. Azpititulua: «Nukleo handiegia eta geruzak eskalan gabe» |
| «Ereduaren ikuspegia»: «Eskala errealean» | Hautatzaileko botoi bat; «Zoom» hautatzailea agertzen da (1, 10, 100, 1000 eta 10 000; hasierakoa 1) | Atomoaren benetako tamaina, neurri-barra batekin. 1 zoomarekin nukleoa ez da ikusten («EZ DA IKUSTEN!»); 1000rekin «ageri hasten da»; 10 000rekin nukleoiak ikusten dira. Panelak «Atomoa», «Nukleoa» eta «Masa nukleoan» ematen ditu |
| «▶ Itxaron» | «Orbitak» eta «Hodeia» ikuspegietan soilik, eta daturik duen nukleo erradioaktibo batekin. Ondoren «⏸ Pausa» eta «▶ Jarraitu» agertzen dira | Erlojua azeleratuta doa, nukleoa desintegratu arte (etiketak: «BETA DESINTEGRAZIOA», «BETA + DESINTEGRAZIOA», «ELEKTROI-HARRAPAKETA» edo «ALFA DESINTEGRAZIOA») |
| «⤢» («Handitu nukleoen mapa») | Mapa txikiaren gaineko botoi bat; «✕» edo Esc itzultzeko | Neutroiak protoien aurka erakusten dituen mapa handia, nukleo egonkorren bandarekin |
| «Ikasgelarako esteka» | Botoi bat | Simulazioa orain dagoen bezala irekitzen duen esteka kopiatzen du (ikus «Esteka batetik prestatzea») |

«Zoom» hautatzailea da beste hizkuntzetako «Aumento» (handipena) hautatzailea; euskarazko interfazean «Zoom» izena du.

Sei elementuk eusten diote azalpenari:

- **«Horrela idazten da».** Sinboloa marrazten du, A goian ezkerrean, Z behean ezkerrean eta karga goian eskuinean, eta azpian isotopoaren izena («karbono-12»). ¹²₆C idazkera da. Partikula bakoitzarekin zuzenean aldatzen da.
- **Eskuineko panela.** Kolore bateko etiketa («ATOMO NEUTROA», «IOI POSITIBOA», «ISOTOPOA»…) eta azken aldaketari buruzko bi edo hiru esaldiko azalpena. «Karga elektrikoak», adibidez, «6 − 6 = 0» erakusten du, protoi bakoitzeko + fitxa bat eta elektroi bakoitzeko − fitxa bat dituela; soberan edo faltan daudenak nabarmentzen dira.
- **Isotopoaren lerroa.** Maparen azpian: izena («Karbono-12»), «A = 6 + 6 = 12» eta egonkorra den («egonkorra · karbono naturalean: 98,9 %») edo erradioaktiboa den («erradioaktiboa · erdibizitza 5730 urte · naturala»). Isotopoak aplikazio ezagunen bat badu, hori esaten du («Karbono-14 izaki bizidunen aztarnak datatzeko balio du»).
- **Nukleoen mapa.** Lauki bakoitza protoi eta neutroi kopuru horiek dituen nukleo bat da (protoiak horizontalean, neutroiak bertikalean): berdea egonkorra, laranja erradioaktiboa, zuria existitzen ez dena, eta eraztun bat «zure nukleoan». «⤢»-rekin handituta, lau ohar gehitzen ditu: egonkorrek banda bat osatzen dute; gainetik neutroi gehiegi daude (β⁻); azpitik neutroi gutxiegi (β⁺ edo harrapaketa); oso astunek α partikulak botatzen dituzte. Diagonala N = Z da.
- **«Eskala errealean» ikuspegia.** Zirkulua atomoaren erdiko eremua da. Neurri-barrak luzera borobil bat ematen du pm edo fm-tan eta metrotan idazkera zientifikoan (adibidez, «50 pm = 5 · 10⁻¹¹ m»). Banda berde batek atomoa futbol-zelai batekin konparatzen du («nukleoa: 1 cm-ko kanika»).
- **«Itxaron» erlojua.** Nukleo bakar bat ausazko une batean desintegratzen da. Urteak itxaron behar ez izateko, denbora azeleratuta doa eta erlojuak simulatutako denbora markatzen du («azeleratua»; «mugimendu geldoa» erdibizitza 2,5 s baino txikiagoa bada). Panelak abisatzen du: «Inork ez daki noiz desintegratuko den nukleo hau. 5730 urte igarotakoan, karbono-14 lagin handi baten erdia desintegratuta egongo da.»

Gainera, «?» paneleko laguntzak Z, A eta kargaren formulak eta nahasteko joera dagoen zortzi ideia biltzen ditu, eta «★ Erronkak» atalak sei erronka eta album bat irekitzen ditu, «Zure taula periodikoa», 38 laukirekin (izar bat taulako elementu bakoitzeko, atomo neutro gisa eraikitzen bada protoiak «+» eta «−» botoiekin aldatuz edo desintegrazio baten bidez). Lortutakoa nabigatzaile honetan soilik gordetzen da. Ez erronkak ez izarrak ez dira lortzen parametroak dituen esteka bat irekita: ekintza eskuz egin behar da.

### Erreferentziako balioak

«Eskala errealean» ikuspegiaren tamainak, panelak ematen dituen bezala (atomoa, bi zifra esanguratsutara biribilduta; «aldiz» atomoa nukleoa baino zenbat aldiz zabalagoa den da).

| Isotopoa | Isotopoaren lerroa | Geruzak (neutroa) | Atomoa | Nukleoa | Aldiz |
| --- | --- | --- | --- | --- | --- |
| Hidrogeno-1 | egonkorra · 100 % | K 1 | 110 pm | 1,7 fm | 63 000 |
| Helio-4 | egonkorra · 100 % | K 2 | 62 pm | 3,8 fm | 16 000 |
| Karbono-12 | egonkorra · 98,9 % | K 2 · L 4 | 130 pm | 5,5 fm | 24 000 |
| Oxigeno-16 | egonkorra · 99,8 % | K 2 · L 6 | 96 pm | 6,0 fm | 16 000 |
| Sodio-23 | egonkorra · 100 % | K 2 · L 8 · M 1 | 380 pm | 6,8 fm | 56 000 |
| Burdina-56 | egonkorra · 91,8 % | K 2 · L 8 · M 14 · N 2 | 310 pm | 9,2 fm | 34 000 |
| Urre-197 | egonkorra · 100 % | K 2 · L 8 · M 18 · N 32 · O 18 · P 1 | 350 pm | 14 fm | 25 000 |
| Uranio-238 | erradioaktiboa · erdibizitza 4470 milioi urte · 99,3 % | K 2 · L 8 · M 18 · N 32 · O 21 · P 9 · Q 2 | 390 pm | 14,9 fm | 26 000 |

Guztietan masa nukleoan % 99,97 da (% 99,94 hidrogeno-1ean). «Eskala errealean» ikuspegiarekin eta karbono-12 atomoarekin, neurri-barrak «50 pm», «5 pm», «500 fm», «50 fm» eta «5 fm» ematen ditu 1, 10, 100, 1000 eta 10 000 zoomekin (pantaila estu batean barraren tamaina aldatzen da, eta horrekin balio horiek).

### Zer gertatzen da itxaroten

«▶ Itxaron» eskuragarri dago nukleoa erradioaktiboa bada eta eszenak haren erdibizitza eta desintegrazio-modua baditu (230 nukleo inguru). Desintegrazioa gertatu arte pasatzen den denbora ausazkoa da eta naturan bezala banatzen da: aldi erdietan 2,5 s errealetik beherakoa da, eta batzuetan hamar segundo edo gehiago behar ditu. Nukleoak bide bat baino gehiago badu, simulazioak bat aukeratzen du, bere probabilitatearekin.

| Modua | Nukleoan zer aldatzen den | Eszenako adibideak |
| --- | --- | --- |
| Beta minus (β⁻) | Neutroi bat protoi bihurtzen da: Z + 1, A berdin | Hidrogeno-3 → helio-3 (12 urte); karbono-14 → nitrogeno-14 (5730 urte); kobalto-60 → nikel-60 (5,3 urte); iodo-131 → xenon-131 (8,0 egun) |
| Beta plus (β⁺) | Protoi bat neutroi bihurtzen da: Z − 1, A berdin | Karbono-11 → boro-11 (20 min); fluor-18 → oxigeno-18 (1,8 h) |
| Elektroi-harrapaketa | Protoi batek hurbilen dagoen geruzako elektroi bat harrapatzen du: Z − 1, A berdin eta elektroi bat gutxiago | Berilio-7 → litio-7 (53 egun); argon-37 → kloro-37 (35 egun) |
| Alfa (α) | 2 protoi eta 2 neutroiko zati bat irteten da: Z − 2, A − 4 | Polonio-210 → berun-206 (138 egun); radio-226 → radon-222 (1600 urte); uranio-238 → torio-234 |
| Bi bide | Bat ausaz aukeratzen du | Potasio-40: β⁻ (% 89,3) kaltzio-40ra edo harrapaketa (% 10,7) argon-40ra |

Uranio-238ren seriea osorik egin daiteke nukleo bakoitzean «▶ Itxaron» sakatuz: uranio-238, torio-234, protaktinio-234, uranio-234, torio-230, radio-226, radon-222, polonio-218, berun-214, bismuto-214, polonio-214, berun-210, bismuto-210, polonio-210 eta berun-206 (egonkorra). 8 desintegrazio α eta 6 β⁻ dira.

### Esteka batetik prestatzea

Parametroak dituen esteka batek simulazioa nahi den egoeran irekitzen du. Parametro bakoitza kontrola eskuz sakatu balitz bezala aplikatzen da. Txertaketa batean edo ikasgela birtualeko esteka batean jar daitezke, eta «Ikasgelarako esteka» botoiak berak idazten ditu.

| Parametroa | Balioak | Eragina |
| --- | --- | --- |
| `p` (edo `z`) | 1etik 92ra | Protoiak. `n` gabe, isotopo ugarienaren neutroiak jartzen ditu |
| `n` | 0tik 160ra | Neutroiak (elementuaren gehienera mugatzen da) |
| `e` | 0tik Z + 4ra | Elektroiak (`e` gabe, atomoa neutroa da) |
| `a` | Masa-zenbakia | `n`-ren alternatiba: neutroiak = A − Z |
| `escala` | `1` | «Eskala errealean» ikuspegia |
| `aumento` | 1, 10, 100, 1000 edo 10000 | Zoom-a (eta «Eskala errealean» ikuspegia) |
| `electrones` edo `vista` | `nube`, `orbitas` (`vista`-k `escala` ere) | Elektroien eredua |
| `tema` | `simulaciencia`, `claro`, `oscuro`, `contraste` | Gai bisuala |
| `retos` | `1` | Erronken panela irekitzen du |
| `lang` | `en`, `ca`, `eu`, `gl` | Hizkuntza |

Adibidea: `?p=11&n=12&e=10` sodio-23 irekitzen du 10 elektroirekin, hau da, Na⁺ ioia. Ulertzen ez den balioa alde batera uzten da.

**Esteka eta txertaketa zaharrak.** Aurreko bertsioko parametroek funtzionatzen jarraitzen dute: `elemento` (izenarekin edo sinboloarekin, azentuarekin edo gabe: `elemento=oro`, `elemento=Na`) haren isotopo ugarienaren atomo neutroa jartzen du, eta `zoom=1`etik `zoom=4`ra «Eskala errealean» ikuspegia irekitzen du 10, 100, 1000 eta 10 000 zoomekin. Bi desberdintasun daude: `zoom=0` eta `elemento` bakarrik duten estekak ez dira jada eskala naturalean irekitzen, «Orbitak» ikuspegian baizik (atomoa benetako eskalan ikusteko `escala=1` gehitu behar da), eta `intermedias` alde batera uzten da, tarteko zoom-lerroak ez direlako existitzen.

## Maila bakoitzean nola erabili

DBHko 3. mailan, simulazioak Rutherforden eredua aurkezteko eta zenbaki atomikoa eta elementua erlazionatzeko balio du, eta egitura atomikoa, isotopoak, ioiak eta tamainak idazkera zientifikoarekin lantzeko. DBHko 4. mailan, ereduen konparazioari eta geruza elektronikoei laguntzen die. Batxilergoan, propietate periodikoen errepaso gisa erabil daiteke (Kimika, 1. maila) eta erradioaktibitatea azaltzeko (Fisika, 2. maila). Aipatutako oinarrizko jakintzak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala.

Euskadin egitura atomikoa eta eredu atomikoak DBHko 3. mailan agertzen dira lehen aldiz; DBHko 1. eta 2. mailetako Natura Zientziek materiaren eredu zinetikoa eta sistema materialak lantzen dituzte. Horregatik, Rutherforden ereduaren aurkezpena eta isotopoekin, ioiekin eta eskalekin egiten den lana DBHko 3. mailan doaz batera, saio batean edo bitan egin daitezkeen bi zatitan. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 3. maila (Fisika eta Kimika): Rutherforden atomoa, isotopoak eta ioiak

*14-15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa: «Egitura atomikoa: eredu atomikoen garapen historikoa, isotopoen existentzia, eraketa eta propietateak, eta elementuen antolamendua taula periodikoan.*». A multzoa: «Hizkuntza zientifikoa: Nazioarteko Sistemaren unitateak eta hauen sinboloak. Oinarrizko tresna matematikoak hainbat zientzia- eta ikas-egoeratan.*» eta «Ikaskuntza zientifikorako hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak […].*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimiko garrantzitsuenak identifikatzea, ulertzea eta azaltzea), 1.2 (problema fisiko-kimikoak lege eta teoria egokiekin ebaztea, emaitzak behar bezala adieraziz) eta 3.2 (fisikaren eta kimikaren oinarrizko arauak behar bezala erabiltzea, neurketa-unitateak eta tresna matematikoak barne).

Curriculumak ez ditu izenez aipatzen idazkera zientifikoa eta ioiak; «oinarrizko tresna matematikoetan» eta «egitura atomikoan» sartzen dira.

**Helburuak.** Atomoak nukleo zentral bat eta inguruan elektroiak dituela ohartzea. Nukleoa atomoaren aldean oso txikia dela ulertzea. Zenbaki atomikoa protoi kopuruarekin eta elementuarekin erlazionatzea. Z, A eta karga ᴬ_Z X idazkerarekin interpretatzea. Elementua, isotopoa eta ioia bereiztea eta protoiak, neutroiak eta elektroiak kalkulatzea. Tamaina atomikoak eta nuklearrak idazkera zientifikoan adieraztea eta atomoa nukleoa baino zenbat aldiz handiagoa den kalkulatzea.

**Azalpen-sekuentzia, lehen zatia: Rutherforden atomoa eta zenbaki atomikoa (15-20 min).**

1. Karbono-12 «Orbitak» ikuspegian (hasierako konfigurazioa). Irakurri «Protoiak», «Neutroiak» eta «Elektroiak» (6, 6 eta 6). Galdetu zergatik den neutroa: «Karga elektrikoa: 6 − 6 = 0».
2. Gogoratu Thomsonen eredua: karga positiboa atomo osoan banatuta. Kontrajarri Rutherfordena: karga positiboa nukleo txiki-txiki batean bilduta. Sakatu «Eskala errealean» eta igo «Zoom» 1etik 10 000ra: 1ekin panelak «Eskala honetan nukleoa ez da ikusten» dio eta «EZ DA IKUSTEN!» agertzen da; 1000rekin «ageri hasten da»; 10 000rekin ikusten da.
3. Irakurri atomoa zenbat aldiz den zabalagoa: 24 000 inguru. Itzuli hori: nukleoa 1 cm-ko kanika bat balitz, atomoak 240 m neurtuko luke.
4. Itzuli «Orbitak» ikuspegira eta sakatu «Protoiak» atalaren «+» bi aldiz: karbonoa, nitrogenoa, oxigenoa. «Taula periodikoko laukia» atalean izena eta Z aldatzen dira. Ondorioztatu Z-k, protoi kopuruak, elementua identifikatzen duela.
5. Sakatu taulako laukiak (H, He, Li…) eta ikusi nola hazten den Z eta nola agertzen diren K, L, M geruzak. Gogoratu marraztutako nukleoa handiegia dela: azpitituluak hala dio.

**Azalpen-sekuentzia, bigarren zatia: isotopoak, ioiak eta eskala idazkera zientifikoan (20-25 min).**

1. Karbono-12 (hasiera). Irakurri «Horrela idazten da»: 12 goian, 6 behean. Idatzi ¹²₆C arbelean eta A = Z + N: 12 = 6 + 6.
2. Sakatu «Neutroiak» atalaren «+». «ISOTOPOA» etiketa: «Oraindik karbono da: neutroiek ez dute elementua aldatzen, masa baino ez. karbono-13 da, isotopo bat (egonkorra).» Beste behin: karbono-14, erradioaktiboa. Z bera, A desberdina.
3. Sakatu «Na» taulan: 11 protoi, 12 neutroi, 11 elektroi eta K · 2, L · 8, M · 1 geruzak. Sakatu «Elektroiak» atalaren «−»: «IOI POSITIBOA», «11 protoi ditu, baina 10 elektroi bakarrik: elektroi bat falta zaio, beraz Na⁺ ioia da.» Galdetu sodioak protoiak galdu dituen. M geruza desagertzen da.
4. Sakatu «Cl» eta «Elektroiak» atalaren «+»: Cl⁻ ioia, 2 · 8 · 8 geruzekin. Idatzi ²³₁₁Na⁺ eta ³⁵₁₇Cl⁻.
5. Pasa «Eskala errealean» ikuspegira karbono-12rekin. Panelean, «Atomoa: 130 pm = 1,3 · 10⁻¹⁰ m» eta «Nukleoa: 5,5 fm = 5,5 · 10⁻¹⁵ m». Zatitu arbelean: 1,3 · 10⁻¹⁰ / 5,5 · 10⁻¹⁵ ≈ 2,4 · 10⁴ eta egiaztatu panelarekin: «24 000 aldiz inguru». Aurkeztu femtometroa, 10⁻¹⁵ m.
6. Amaitu neurri-barraren erregelarekin: 10 aldiz handiagoko zoom bakoitzak barrak adierazten duen luzera 10 zatitzen du (50 pm, 5 pm, 500 fm…).

### DBHko 4. maila (Fisika eta Kimika): eredu atomikoak eta geruza elektronikoak

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa: «Eredu atomikoak: eredu atomiko klasiko eta kuantiko nagusien garapen historikoa eta partikula subatomikoen deskribapena, fisikaren eta kimikaren aurrerapenekin duten erlazioa ezarriz.*» eta «Atomoen egitura elektronikoa: atomo baten konfigurazio elektronikoa eta horrek taula periodikoan duen posizioarekin eta bere propietate fisiko-kimikoekin duen erlazioa.*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimikoak ulertzea eta printzipio, teoria eta lege egokien arabera zorrotz azaltzea) eta 6.1 (zientzia etengabe eraikitzen ari den prozesua dela onartzea, aurrerapen zientifikoen analisi historikoaren bidez).

**Helburuak.** Rutherforden eredua eta Bohrena garapen historikoan kokatzea eta egungo ereduarekin kontrastatzea. Protoiak, neutroiak eta elektroiak beren kokapenaren arabera deskribatzea. Geruza kopurua periodoarekin erlazionatzea eta balentzia-geruza ezagutzea. Orbiten marrazkiaren mugak ezagutzea.

**Azalpen-sekuentzia (15-20 min).**

1. Burdina-56 («Fe» laukia), «Orbitak» ikuspegian. Irakurri geruzen etiketa: «K 2 · L 8 · M 14 · N 2». Erlazionatu lau geruzak 4. periodoarekin. Seinalatu M geruzak ez dituela 8 elektroi: betetzen jarraitzen du (3d azpigeruza) N hasi ondoren.
2. Sakatu «Hodeia». Elektroiak ez dira jada biratzen: bere geruzako toki batean agertzen dira eta segundo bat edo bi pasatzean tokiz aldatzen dira. Irakurri laguntzan («?»): «Orbitak Bohr-en eredua (1913) dira: elektroiak geruzaka zenbatzen laguntzen dute, baina elektroiak ez dira planetak bezala biratzen.» Kontrastatu Bohr-en eredua eta eredu kuantikoa: zer gordetzen den (geruzak eta haien elektroi kopurua) eta zer ez (ibilbideak).
3. Konparatu neona eta Na⁺ ioia (sakatu «Ne», gero «Na» eta «Elektroiak» atalaren «−»): biek 10 elektroi eta K 2 · L 8 geruzak dituzte, baina nukleo desberdina. Aurkeztu balentzia-geruza: Na-ren M geruza desagertzen da ioia sortzean.
4. Karbono-12rekin eta «Eskala errealean» ikuspegiarekin, gogoratu Rutherforden esperimentua urrezko xaflarekin («Au» laukia): atomoa nukleoa baino 25 000 aldiz zabalagoa da gutxi gorabehera, eta horregatik alfa partikula ia guztiek zeharkatzen dute xafla.
5. Seinalatu marrazkiaren mugak: «Nukleo handiegia eta geruzak eskalan gabe» eta elektroiak puntu gisa «zein geruzatan dauden ikus dezazun, ez haien benetako tamaina adierazteko».

### Batxilergoko 1. maila (Kimika): propietate periodikoen errepasoa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

Ez dago nukleoaren tamainari buruzko jakintza espezifikorik. Simulazioak errepaso gisa balio dezake «Taula periodikoaren garapena: gaur egungo osaerari egindako ekarpen historikoak eta elementuen propietateak aurreikusteko tresna gisa duen garrantzia» lantzean (A multzoa). «Eskala errealean» ikuspegian, panelak atomo neutroaren diametroa ematen du: litiotik neonera 330etik 76 pm-ra jaisten da (330, 220, 170, 130, 110, 96, 84 eta 76 pm), eta litiotik sodiora eta potasiora 330etik 380 eta 490 pm-ra igotzen da. Tamaina periodo batean zehar txikitzen da eta taldean behera egitean handitzen da. Erradio guztiak taula beretik ateratzen dira; beraz, elkarren artean konpara daitezke (ikus sinplifikazioak). Panelak atomo neutroaren tamaina erakusten du: ez da aldatzen ioi bat sortzean, beraz ez du balio erradio ionikoa eta atomikoa konparatzeko.

### Batxilergoko 2. maila (Fisika): erradioaktibitatea eta egonkortasun nuklearra

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

E multzoan, «Fisika erlatibista, kuantikoa, nuklearra eta partikulena», simulazioak honako hau irudikatzen du: «Nukleo atomikoak eta isotopoen egonkortasuna. Erradioaktibitate naturala eta beste prozesu nuklear batzuk. Aplikazioak ingeniaritzaren, teknologiaren eta osasunaren arloetan.» Curriculumak ez du izenez aipatzen Soddy eta Fajansen legeak; erradioaktibitate naturalaren barruan sartzen dira. 30-40 minutuko sekuentzia:

1. Ireki nukleoen mapa handitua «⤢»-rekin: egonkorrek banda bat osatzen dute, Z handitzean N > Z aldera kurbatzen dena.
2. Jarri karbono-11 eta karbono-15 eta sakatu «▶ Itxaron» bakoitzean. Lehena bandaren azpian dago (neutroiak falta zaizkio) eta β⁺ igortzen du; bigarrena, gainean (soberan ditu), eta β⁻ igortzen du. Idatzi erreakzioak: ¹¹₆C → ¹¹₅B + e⁺ + ν (simulazioak ez du neutrinoa marrazten) eta ¹⁵₆C → ¹⁵₇N + e⁻ + ν̄.
3. Egiaztatu Soddy eta Fajansen legeak: α, Z − 2 eta A − 4; β⁻, Z + 1 eta A berdin; β⁺ eta harrapaketa, Z − 1 eta A berdin.
4. Egin uranio-238ren seriea berun-206 arte: 8 desintegrazio α eta 6 β⁻. Egiaztatu balantzea: 238 − 206 = 32 = 8 · 4 eta 92 − 82 = 10 = 8 · 2 − 6.
5. Hitz egin izaera estatistikoaz. Eskatu ikasle bakoitzari karbono-15ean «▶ Itxaron» sakatzeko (erdibizitza 2,5 s, erlojuak ia denbora errealean markatzen duena) eta denbora idazteko. Denbora-multzoak 2,5 s inguruko mediana eta 3,5 s inguruko batezbestekoa ditu (τ = T½ / ln 2), baina ikasle batek ere ezin du berea aurreikusi.
6. Datazioa: karbono-14, erdibizitza 5730 urtekoa («Karbono-14 izaki bizidunen aztarnak datatzeko balio du»). Simulazioak ez du laginaren kopurua neurtzen: N = N₀ · e^(−λt) legea bereizita lantzen da.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere elementu, isotopo eta ioiaren arteko nahasketari egiten dio aurre, elektroiak planetak bezala biratzen direlako ideiari eta nukleo handiaren ideiari. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Elementua elektroien edo neutroien araberakoa da» | Protoi kopuruak bakarrik zehazten du elementua | Karbono-12, «Protoiak» atalaren «+»-rekin: karbonoa, nitrogenoa, oxigenoa. «Neutroiak» atalaren «+»-rekin karbono izaten jarraitzen du («ISOTOPOA») |
| «Isotopo bat beste elementu bat da» | Elementu bera da, beste masa batekin | Hidrogeno-1, 2 eta 3: H sinbolo bera eta Z = 1 bera, A desberdina |
| «Ioi positibo batek protoiak irabazi ditu» | Elektroiak falta zaizkio; protoiak ez dira aldatzen | Sodioa, «Elektroiak» atalaren «−»-rekin: «11 protoi ditu, baina 10 elektroi bakarrik» |
| «Sodio-atomoak kanpoko geruza galtzen du eta beste elementu bat bihurtzen da» | Sodio izaten jarraitzen du: karga baino ez da aldatzen | Na⁺: M geruza desagertzen da, baina Z 11 izaten jarraitzen du |
| «Elektroiak nukleoaren inguruan biratzen dira planetak bezala» | Bohr-en eredua laguntza bat da; gaur egun hodei bat deskribatzen da, ibilbiderik gabe | Sakatu «Orbitak» eta «Hodeia» atomo berarekin |
| «Nukleoak atomoaren zati handi bat hartzen du, marrazkietan bezala» | Atomoa baino 12 000 eta 73 000 aldiz artean estuagoa da | «Eskala errealean»: 1 zoomarekin, «EZ DA IKUSTEN!»; panelak «24 000 aldiz inguru» ematen du |
| «Zertxobait handitzen duen lupa batekin nukleoa ikusiko litzateke» | Lau magnitude-ordena inguruko handipena behar da | Igo «Zoom» 1etik 10 000ra: azkenean bakarrik ikusten da |
| «A atomoaren masa da, gramotan» | A zenbaki osoa da, protoiak eta neutroiak kontatzen dituena | Isotopoaren lerroak «A = 6 + 6 = 12» ematen du |
| «Protoi gehiago dituzten atomoak askoz handiagoak dira» | Tamaina atomikoa ez da orokorrean Z-rekin handitzen | «Eskala errealean»: Li-tik (330 pm) Ne-ra (76 pm) jaisten da; urrea (Z = 79) 350 pm da eta sodioa (Z = 11), 380 pm |
| «Protoi eta neutroien edozein nahasketa nukleo bat da» | Nukleo jakin batzuk baino ez dira elkartuta mantentzen | Karbonoa 2 neutroirekin: «EZ DA EXISTITZEN» |
| «Atomo erradioaktibo batek distira egiten du edo poliki-poliki agortzen da» | Bat-batean eraldatzen da, aurreikusi ezin den une batean | «▶ Itxaron»: nukleoa bera da bat-batean desintegratu arte |
| «Erdibizitza nukleo batek bizi duen denbora da» | Lagin handi baten erdia desintegratzeko behar den denbora da; nukleo jakin bat lehenago edo geroago desintegra daiteke | Karbono-14: panelak 5730 urte dio eta, hala ere, segundo gutxitan desintegratzen da |
| «Beta erradiazioa elektroi-azaleko elektroiak dira» | Nukleotik ateratzen da: neutroi bat protoi bihurtzen da | «BETA DESINTEGRAZIOA» etiketa eta «β⁻: nukleotik ateratzen den elektroi bat» azpititulua |
| «Irradiatzen dena erradioaktibo bihurtzen da» | Erradiazioa jasotzeak ez du objektua erradioaktibo bihurtzen | Laguntzako ideia («?»): gamma izpiekin esterilizatutako frutak ez du ezer igortzen ondoren |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak lehentasuna ematen die partikulen, elementuaren, isotopoaren eta ioiaren arteko erlazioari eta nukleoa txiki-txikia dela dioen ideiari. Horretarako, marrazkia eta datuak sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Elementuak eta mugak.** Botoiekin Z = 1etik 92ra bitarteko atomoak eraikitzen dira; neptunioa eta plutonioa (Z = 93 eta 94) uranio bat desintegratzean baino ez dira agertzen. Neutroiak 1,7 · Z + 8raino iristen dira (gehienez 160) eta elektroiak Z + 4raino. +5 edo karga handiagoko ioiak (elektroiren bat badu) edo −4 edo karga txikiagokoak «Hainbeste karga duen ioirik ez da sortzen naturan.» abisua jasotzen du.
2. **Datuak dituzten nukleoak.** Z = 1etik 10era nukleo ezagunak banan-banan daude; Z = 11tik 94ra, arinenaren eta astunenaren mugak baino ez dira ematen (NUBASE2020ren arabera). Hidrogenotik uraniora arteko elementu guztiek dituzte isotopo egonkorrak haien ugaritasunarekin (IUPAC) eta hainbat erradioaktibo. Neptunioa (Z = 93) eta plutonioa (Z = 94) ez daude taulan, eta ezin da haietara iritsi «+» botoiarekin, baina uranio baten desintegrazioa itxarotean agertzen dira. Z = 84tik aurrera, ez dago isotopo egonkorrik.
3. **Datuak dituzten erradioaktiboak.** 400 nukleo inguruk dute erdibizitza, modua eta, batzuetan, aplikazioa (NUBASE2020ko erdibizitzak, biribilduak). Gainerako erradioaktiboek «neutroi gehiegi» edo «neutroi gutxiegi» baino ez dute esaten eta ezin dira itxaron. 10¹⁸ urte baino gehiagoko erdibizitzak «egonkorra, praktikan» gisa erakusten dira (kaltzio-48, bismuto-209…).
4. **Zer desintegrazio.** «Itxaron» erdibizitza duten erradioaktibo guztietan dago eskuragarri: bide bakoitzak datuak dituen beste nukleo batera eramaten du eta, azkenean, egonkor batera. Adibidez, uranio-239 neptunio-239 bihurtzen da eta gero plutonio-239, erreaktore nuklear batean bezala. Ez dago gamma desintegraziorik, fisiorik, protoi- edo neutroi-igorpenik, eta ez dira neutrinoa edo antineutrinoa marrazten. Isomero nuklearrak (teknezio-99m, adibidez) ez daude: teknezio-99ak aipatzen du.
5. **Elektroiak ez dira birkokatzen desintegratzean.** β⁻ baten ondoren atomoak elektroiak mantentzen ditu eta ioi positibo gisa geratzen da (7 protoirekin 6 elektroi, karbono-14aren ondoren); α edo β⁺ baten ondoren, ioi negatibo gisa. Elektroi-harrapaketak bakarrik kentzen du elektroi bat. Panelak balio hori mantentzen du «Karga elektrikoa» atalean. Desintegrazioaren ondoren berehala gertatzen dena da, atomoak elektroiak harrapatu edo galdu aurretik.
6. **Denbora azeleratua.** Erlojua ez da benetako erdibizitza: erdibizitza simulazioko 2,5 s-ren baliokidea da. Desintegrazio batek batez beste 3,5 s inguru behar ditu, 1 s edo 10 s-ko kasu askorekin. Erlojuak simulatutako denbora erakusten du (urteak, egunak…) eta eten egiten da fitxa aldatzen bada.
7. **Geruzak, ez orbitalak.** Geruzak (K, L, M…) zenbaki kuantiko nagusiari dagozkio, atomo neutroaren oinarrizko egoeraren banaketarekin (Madelungen ordena eta haren salbuespenak: Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa eta U). Ez dira s, p, d edo f azpigeruzak bereizten. Ioietan kanpoko geruzako elektroiak kentzen dira, eta geruza horretan (gehienez 8, K-n 2) edo hurrengoan gehitzen dira.
8. **Bi eredu atomo berarentzat.** «Orbitak» Bohr-en eredua da: zirkunferentziak, elektroiak berdin banatuta eta zentzu fisikorik ez duen abiaduraz biraka. «Hodeia»-k elektroi bakoitza bere geruzako ausazko puntu batean jartzen du eta 1-3 s-ro aldatzen du: ibilbiderik ez dagoela irudikatzen du, baina ez ditu probabilitate-dentsitateak edo orbitalak marrazten.
9. **Nukleo handiegia marraztuta.** «Orbitak» eta «Hodeia» ikuspegietan nukleoa errealitatean baino milaka aldiz handiagoa marrazten da, partikulak ikus daitezen. Protoiak (gorriak) eta neutroiak (grisak) ausaz astintzen dira zirkulu lau baten barruan. Errealitatean nukleoa hiru dimentsiokoa da, ertza lausoa du eta nukleoiak ez dira koloreen arabera bereizten. Elektroiak tamaina finkoko puntuak dira.
10. **Tamainak.** Atomoaren tamaina kalkulatutako atomo-erradioen taula batetik ateratzen da (Clementi, Raimondi eta Reinhardt, 1967), elementu guztientzat berdina, gas noble guztiak barne; Fr-tik U-ra, Cordero et al.-en erradio kobalenteetatik (2008). Diametroa haren bikoitza da eta bi zifra esanguratsutara biribiltzen da. Atomo neutroarena da: ez da elektroiekin aldatzen. Beste taula batzuek balio desberdinak ematen dituzte: atomo baten «tamaina» nola neurtzen den araberakoa da. Nukleoaren diametroa 2 · 1,2 fm · A^(1/3)-tik ateratzen da, protoi bakarra izan ezik (hidrogeno-1: 0,84 fm-ko erradioa).
11. **Masa nukleoan.** A / (A + elektroien masa) gisa kalkulatzen da, A masa atomikoaren unitatetan. Ez du masa-akatsa kontuan hartzen.
12. **Geruzen posizioa eskala errealean.** Eskala errealeko geruzak hurbilketa sinple batetik (Slater motakoa) ateratzen dira, hodei baten sentsazioa emateko soilik. Ez dira neurtzeko erabili behar.
13. **Taula.** Laukia sakatzeak isotopo ugariena eraikitzen du (torio, protaktinio, uranio, radio eta aktinioan, bizitza luzeko bat). Ez da eraikuntza bat eta ez du izarrik ematen.
14. **«Ikasgelarako esteka».** Estekak uneko egoera jasotzen du (protoiak, neutroiak, elektroiak, eredua eta zoom-a), baina ez gai bisuala ezta «Erronkak» panela ere.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/atomo-real/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko. Fitxak ez du erronketan oinarritzen, baina jarduera batzuek erronkak lortzen dituzte eskuz egiten direnean (oxigenoa, ioiak, hidrogenoaren isotopoak eta datazioa).

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 3. maila | Hasi aurretik, 1.etik 5.era bitarteko jarduerak (6. eta 7.a zabalkuntza gisa), Aplikatu ikasitakoa, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat, edo bi azalpenaren lehen zatia aurretik egiten bada |
| DBHko 4. maila | 3., 4. eta 5. jarduerak eta Gehiago jakiteko 1 eta 4 | 30 minutu |
| Batxilergoko 1. maila (Kimika) | 3. jarduera eta Gehiago jakiteko 4, errepaso gisa | 20 minutu |
| Batxilergoko 2. maila (Fisika) | 6. eta 7. jarduerak eta Gehiago jakiteko 3 | 30-40 minutu |

«Hasi aurretik» taulak sei aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. Desintegrazio-denborak ausazkoak dira; beraz, ikasle bakoitzak balio desberdin bat idatziko du. Estekek abiapuntua baino ez dute prestatzen: jarduera botoiekin egiten da.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | a) G: beste protoi kopuru bat beste elementu bat da (1. jarduera). b) E (2. jarduera). c) G: elektroiak falta zaizkio (3. jarduera). d) G: eredu bat da; gaur egun hodei bat deskribatzen da (4. jarduera). e) G: atomoa nukleoa baino 24 000 aldiz zabalagoa da (5. jarduera). f) G: erdibizitza estatistikoa da, ez ordu finko bat (6. jarduera) |
| 1. jarduera | Hasiera: 6, 6, 6, karbonoa, karga 0, «ATOMO NEUTROA». Protoi bat: 7, 6, 6, nitrogenoa, +1, «BESTE ELEMENTU BAT». Bi protoi: 8, 6, 6, oxigenoa, +2. Bi elektroi gehiago: 8, 6, 8, oxigenoa, 0 (oxigeno-14, erradioaktiboa). Bi neutroi gehiago: 8, 8, 8, oxigeno-16, «ISOTOPOA», egonkorra. Protoiek zehazten dute elementua; elektroiek karga aldatzen dute (ioia); neutroiek masa aldatzen dute (isotopoa). Elektroi berdinekin protoiak gehitzean karga positiboa da (N⁺, O²⁺ ioiak) |
| 2. jarduera | Hidrogeno-1: A = 1, ¹₁H, egonkorra, % 100. Hidrogeno-2: A = 2, ²₁H, egonkorra, % 0,02. Hidrogeno-3: A = 3, ³₁H, erradioaktiboa, erdibizitza 12 urte. Protoia (Z = 1) partekatzen dute eta, beraz, elementua; neutroi kopurua eta masa aldatzen dira. Hidrogeno-3k (tritioa) erlojuak eta irteera-seinaleak argitzen ditu bateriarik gabe |
| 3. jarduera | Na: 11, 12, 11, 0, «ATOMO NEUTROA», K 2 · L 8 · M 1. Na⁺: 11, 12, 10, +1, «IOI POSITIBOA», K 2 · L 8. Cl: 17, 18, 17, 0, K 2 · L 8 · M 7. Cl⁻: 17, 18, 18, −1, «IOI NEGATIBOA», K 2 · L 8 · M 8. Ioi positibo batek elektroiak galdu ditu, ez ditu protoiak irabazi. Na⁺ eta neonak 10 elektroi dituzte, K 2 · L 8 geruzekin |
| 4. jarduera | Burdina: K 2 · L 8 · M 14 · N 2 (batura 26). «Orbitak» ikuspegian elektroiak zirkunferentzietan biratzen dira; «Hodeia» ikuspegian agertu eta segundo bat edo bi pasatzean tokiz aldatzen dira. Orbitak Bohr-en eredua dira (1913); gaur egun ibilbiderik gabeko hodei bat deskribatzen da. Geruzak eta haien elektroi kopurua gordetzen dira. Puntuek geruza adierazten dute, ez tamaina |
| 5. jarduera | Barra: 50 pm = 5 · 10⁻¹¹ m (zoom 1), 5 pm = 5 · 10⁻¹² m (zoom 10), 500 fm = 5 · 10⁻¹³ m (zoom 100), 50 fm = 5 · 10⁻¹⁴ m (zoom 1000), 5 fm = 5 · 10⁻¹⁵ m (zoom 10 000). Nukleoa 10 000 zoomekin ikusten da eta 1000rekin ia-ia «ageri hasten da». Panela: atomoa 130 pm = 1,3 · 10⁻¹⁰ m; nukleoa 5,5 fm = 5,5 · 10⁻¹⁵ m; masa nukleoan % 99,97. 1,3 · 10⁻¹⁰ / 5,5 · 10⁻¹⁵ ≈ 2,4 · 10⁴ (24 000 aldiz inguru). 1 cm-ko nukleo batekin, atomoak 240 m inguru neurtuko luke. Masa ia osoa bolumen txiki-txiki batean dago: atomoa ia hutsik dago |
| 6. jarduera | Aurretik: 6 protoi, 8 neutroi, A = 14, karbono-14. Ondoren: 7, 7, A = 14, nitrogeno-14; «BETA DESINTEGRAZIOA»; «ERALDATU EGIN DA!» zigilua «karbono-14 → nitrogeno-14» testuarekin. Neutroi bat protoi bihurtzen da eta elektroi bat irteten da. Z aldatzen da (6tik 7ra) eta A ez. Erlojuaren denbora saiakera bakoitzean aldatzen da. Ez dago kontraesanik 5730 urteko erdibizitzarekin: lagin handi baten erdia desintegratuko litzatekeen denbora da, eta erlojua azeleratuta doa. Karga 7 − 6 = +1 bihurtzen da: 7 protoi daude eta oraindik 6 elektroi (N⁺ ioia) |
| 7. jarduera | Karbono-11: 5 neutroi, bandaren azpian (neutroiak falta zaizkio), «BETA + DESINTEGRAZIOA», boro-11. Karbono-15: 9 neutroi, bandaren gainean (soberan ditu), «BETA DESINTEGRAZIOA», nitrogeno-15. Neutroiak soberan badaude, bat protoi bihurtzen da (β⁻, Z + 1); falta badira, protoi bat neutroi bihurtzen da (β⁺, Z − 1) |
| Aplikatu ikasitakoa | 1) 11 protoi, 12 neutroi eta 10 elektroi. 2) Kloroa; ³⁷₁₇Cl⁻; A = 37; karga −1; kloro-37 da. 3) Ez dira isotopoak: A bera dute (14) eta Z desberdina (6 eta 7). 4) 3,1 · 10⁻¹⁰ / 9,2 · 10⁻¹⁵ ≈ 3,4 · 10⁴, 34 000 aldiz inguru. 5) Sodioak ez ditu protoiak galtzen: elektroi bat galtzen du eta 11 protoi eta 10 elektroirekin geratzen da, beraz Na⁺ ioia da |
| Gehiago jakiteko | 1) Urrea: atomoa 350 pm = 3,5 · 10⁻¹⁰ m; nukleoa 14 fm = 1,4 · 10⁻¹⁴ m; 25 000 aldiz inguru. 2) Adibidez, karbono-14 eta nitrogeno-14, biak neutroak («Eraiki bi elementu desberdinen atomoak zenbaki masiko berarekin» erronka). 3) Torio-234 (α), protaktinio-234 (β⁻), uranio-234 (β⁻), torio-230 (α)…; berun-206n amaitzen da 8 α eta 6 β⁻rekin. 4) Li 330 pm, Na 380 pm eta K 490 pm: taldean behera egitean handitzen da; Li-tik Ne-ra 330etik 76 pm-ra jaisten da: periodoan zehar txikitzen da |
