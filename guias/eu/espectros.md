# Irakaslearen gida: espektro atomikoen simulazioa

## Laburpena

Simulazioak erakusten du atomo batek energia jakineko fotoiak baino ez dituela xurgatzen eta igortzen, argia edo elektroien talkak jasotzean, eta haren espektroa eraikitzen du. Euskadin Batxilergoko 1. mailan erabiltzen da batez ere, eta DBHko 4. mailan eta Batxilergoko 2. mailako Kimikan ere badu aplikaziorik.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-espectros](https://jrgrijota.github.io/simulacion-espectros/) |
| Mailak | Batxilergoko 1. maila (erabilera nagusia), DBHko 4. maila, Batxilergoko 2. mailako Kimika; noizbehinkako errepasoa Batxilergoko 2. mailako Fisikan |
| Irakasgaia | Fisika eta Kimika |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Elektroiak mailetan dituen atomoaren ideia, espektro ikusgaia eta koloreak; Batxilergoan, E = h·f eta elektronvolta |
| Irisgarritasuna | Lau itxura «Ezarpenak» atalean (SimulaCiencia, Iluna, Argia eta Kontraste handia), pantaila osoa, teklatua (zuriune-barra pausatzeko, L garbitzeko, D jaurtitzeko) eta pantaila-irakurgailuek irakurtzen dituzten mezuak |
| Aurreko bertsioa | Bertsio klasikoak eskuragarri jarraitzen du «Bertsio berritua · ireki aurrekoa» oharretik, 2027ko martxoaren 1era arte; jarduera-fitxek eszena berria erabiltzen dute |

## Nola dabil simulazioa

Pantaila hiru zatiko eszena bat da. Ezkerrean, aukeratutako moduaren esperimentua (lanpara, elektroi-kanoia edo deskarga-hodia, gas-anpuluarekin eta prismarekin) eta, azpian, haren kontrolak. Erdian, Bohrren eredua: atomo bat edo, hodian, gasaren atomoak. Eskuinean, egoera-panela. Behean, espektroskopioa. Goiburuan, «Fotoiak», «Talka» eta «Gas ionizatua» moduen erreila (pantaila estuetan, «Gasa»); azpian, «Elementua» erreila, «Hidrogenoa» (4 maila), «Helioa» (3), «Sodioa» (3) eta «Neona» (5) dituena, eta «⏸ Pausatu» eta «Garbitu» botoiak. «Garbitu»k espektroak eta kontagailuak ezabatzen ditu eta atomoa beheko mailan uzten du; modua edo elementua aldatzeak ere gauza bera egiten du.

| Modua | Irakasleak zer kontrolatzen duen | Zer erakusten duen |
| --- | --- | --- |
| Fotoiak | Iturria: «Argi zuria» (hasierakoa) edo «Kolore bakarra». «Kolore bakarra» aukeratuta, «Uhin-luzera» 380 nm-tik 780 nm-ra, 2 nm-ko urratsetan (hasieran 550 nm). Gero, «Fotoi bat» edo «Jarraitua» (hasierakoa). «Fotoi bat» aukeratuta, «▸ Jaurti» (lanpara sakatuta edo D tekla erabilita ere bai). «Jarraitua» aukeratuta, «Fotoi-fluxua»: «Motela» (hasierakoa), «Lasaia», «Ertaina», «Azkarra» edo «Maximoa» | Lanpara batek fotoiak bidaltzen dizkio atomoari. Argi zuriarekin 380 eta 780 nm arteko edozein uhin-luzeratako fotoiak iristen dira, eta lerro batetik 18 nm baino gutxiagora daudenak xurgatzen dira; kolore bakarrarekin, jauziarekin bat datorrena baino ez. Xurgatzen bada, errotuluak «656 nm XURGATZEN DU» dio eta elektroia orbitaz igotzen da; bestela, «AURRERA DOA» |
| Talka | «Elektroiaren energia» 0,5 eV-tik 6,0 eV-ra, 0,1eko urratsetan (hasieran 3,0 eV). «Elektroi bat» (hasierakoa) edo «Sorta jarraitua». «Elektroi bat» aukeratuta, «▸ Jaurti» (kanoia sakatuta edo D tekla erabilita ere bai). «Sorta jarraitua» aukeratuta, «Jaurtiketa-maiztasuna» «Motela»tik «Maximoa»ra (hasieran «Ertaina») | Kanoiko elektroi batek atomoarekin talka egiten du. Jauzi baten energia gutxienez badu, «KITZIKATUA»: energia hori ematen du eta soberan duenarekin jarraitzen du. Bestela, «TALKA JAUZIRIK GABE» eta errebotatu egiten du. «Energia-mailak» atalean, maila bakoitzak «✓ iristen da» edo «✗ ez da iristen» adierazten du |
| Gas ionizatua | «Elektroien energia» 1 eV-tik 8 eV-ra, 0,2ko urratsetan (hasieran 5,0 eV). «Gas kantitatea» «Oso diluitua»tik «Oso dentsoa»ra (4tik 20 atomora; hasieran «Ertaina», 10 atomo) | Elektroiek zeharkatzen duten deskarga-hodi bat. Atomoak kitzikatzen dituzte, eta horiek distira egiten dute eta igorri egiten dute. Errotuluak «DISTIRATZEN DU» dio edo, energiak lehen jauziraino ez badu iristen, «ARGIRIK EZ». Kontagailu batek «Kitzikatuak: 4 / 10 · fotoiak: 12» adierazten du eta, espektroskopioko lerro ikusgai bakoitzaren gainean, igorritako fotoi kopurua |

Bost elementuk eusten diote azalpenari:

- **Esperimentua.** Argi zuriko edo kolore bakarreko lanpara, elektroi-kanoia edo deskarga-hodia; gero, gasa duen anpulu bat (benetan ikusezina litzateke, eta eszenak horrela errotulatzen du) eta argia koloreetan zabaltzen duen prisma bat. Kolore bakarrarekin, lanpararen irakurketak uhin-luzera markatzen du; kanoian eta hodian, irakurketak elektroien energia markatzen du.
- **Bohrren eredua.** Nukleoa eta orbitak, maila bakoitzaren izenarekin errotulatuta (n=2, 3s, E₁…). Fotoia uhin-pakete gisa marrazten da, bere uhin-luzeraren koloreko (grisa, infragorria bada); elektroia urdina da, eta zirkulu etenak jauzi berri bat egin duena inguratzen du.
- **Egoera-panela.** Kolore bateko errotulua («656 nm XURGATZEN DU», «1879 nm IGORTZEN DU · IR», «KITZIKATUA», «AURRERA DOA», «TALKA JAUZIRIK GABE», «ATSEDENEAN», «DISTIRATZEN DU», «ARGIRIK EZ») eta azaltzen duten esaldi bat edo bi, mailak eta energiak erabiliz. Azpian, «Energia-mailak» («altuera energia da, ez distantzia»): maila bakoitza bere energiarekin, eV-tan, puntu bat elektroiarentzat eta gezi bat azken jauziaren «ΔE» eta «λ» adierazten dituena. Behean, «Xurgatuak: 3 · igorriak: 2» edo, gasean, «Kitzikatuak: 4 / 10 · fotoiak: 12».
- **Ikusi jauziak.** Panelaren behealdean, eskuinean dagoen botoiak «Jauziak: hidrogenoa» (edo aukeratutako elementuarenak) irekitzen du: jauzi bakoitza (n=2 ↔ n=3), haren ΔE eV-tan, haren uhin-luzera eta haren mota (ikusgaia, UV edo IR) dituen taula bat, eta elementuari buruzko ohar bat.
- **Espektroskopioa.** «Fotoiak» moduan bi banda ditu: goian, «xurgapena · aurrez aurre», gasa zeharkatzen duen argia, atomoak fotoiak gorde dituen tokietan marra ilunekin; behean, «igorpena · alboan», atomoak edozein norabidetan igortzen duen argia, marra distiratsuekin. «Talka» eta «Gas ionizatua» moduetan «igorpena» baino ez dago. Alboetan, «UV» eta «IR» kutxek (3000 nm arte) ikusten ez diren marrak biltzen dituzte; pantaila estuetan erregelaren azpian idazten dira. Marrak poliki-poliki itzaltzen dira (distira erdia galtzen dute 77 s inguruan), pausan izan ezik.

«?» botoiak «Zergatik du atomo bakoitzak bere koloreak?» irekitzen du, E = h · f = h · c / λ, ΔE = E_goi − E_behe eta E (eV) = 1240 / λ (nm) formulekin eta ideia nagusiekin (xurgapena, igorpena, talkak, prisma eta Bohrren eredua). «Ezarpenak» engranajeak pantaila osoa eta lau itxurak ematen ditu.

### Zigiluak, erronkak eta hatz-marken albuma

Hiru zigilu agertzen dira eszenan, une batez gelditzea merezi duen zerbait gertatzen denean. Bakoitza behin bakarrik ateratzen da elementu eta bisita bakoitzeko: orria berriz kargatuz gero, berriro daude eskuragarri.

| Zigilua | Noiz agertzen den | Zer erakusten duen |
| --- | --- | --- |
| «BAT DATOZ!» | «Fotoiak» moduan argi zuriarekin, atomo batek marra ikusgai bat igortzen du espektroskopioak xurgapen-marra ilun bat duen puntu berean | Atomoak kolore berberak xurgatzen eta igortzen ditu. Aurrez aurre argi hori falta da; alboan, soberan dago. «Maximoa» fluxuarekin ia beti ateratzen da 5–15 s-tan |
| «JAUZI!» | «Talka» moduan, elektroi batek atomoa kitzikatzen du eta 0,3 eV edo gutxiago soberan geratzen zaio | Jauziak zenbat balio duen: elektroi batek gutxienez energia hori izatea nahikoa du; fotoi batek zehazki hori ekarri beharko luke. Hidrogenoarekin 2,0 eV-an ateratzen da; sodioarekin, 2,1 eV-an |
| «HIDROGENOAREN HATZ-MARKA!» (edo helioarena, sodioarena edo neonarena) | «Gas ionizatua» moduan, elementuaren marra ikusgai guztiak atera dira: 3 hidrogenoan, 2 helioan, 1 sodioan eta 4 neonean | Elementu bakoitzak bere hatz-marka du. 5,0 eV-an, 5 eta 15 s artean behar du hidrogenoak, helioak eta sodioak, eta 8 eta 45 s artean neonak |

«★ Erronkak» botoiak bost erronka zabaltzen ditu, aurrerapen-eraztunarekin, eta «Hatz-marken albuma». Lortutakoa ekipoko nabigatzailean bakarrik gordetzen da; «↺ Ezabatu lortutakoa» botoiak husten du, berrespenarekin.

| Erronka | Nola lortzen den |
| --- | --- |
| «Kolore bakarreko argiarekin, egin hidrogenoak bere hiru marra ikusgaiak xurga ditzan» | Fotoiak, hidrogenoa, «Kolore bakarra»: 656, 486 eta 434 nm, edozein ordenatan |
| «Jaurti hidrogenoak inoiz xurgatzen ez duen kolore bateko 100 fotoi jarraian» | Fotoiak, hidrogenoa, «Kolore bakarra» eta «Jarraitua», jauzi batekin ere bat ez datorren uhin-luzera batekin (adibidez, 550 nm). Uhin-luzera aldatzen bada edo atomoak fotoi bat xurgatzen badu, kontua 0ra itzultzen da |
| «Piztu sodioa ahalik eta energia txikieneko elektroiarekin» | Talka, sodioa, 2,1 eV (lehen jauziak 2,10 eV balio du) |
| «Lortu sodioak ikusten ez den argia igor dezan (infragorria)» | Sodioak 819 nm igortzen ditu: Talka moduan 3,7 eV-tik aurrera edo Gas ionizatua moduan 3,8 eV-tik aurrera |
| «Gas misteriotsua: asmatu hiru jarraian beren hatz-markagatik» | «? Probatu gas misteriotsu bat» botoiak Gas ionizatura pasatzen du (gutxienez 4 eV-ekin) eta gasaren izena, nukleoaren kolorea, mailen eskailera eta jauzien taula ezkutatzen ditu. Ikasleek marrei begiratu eta uste duten elementua sakatzen dute. Asmatzeak segida igotzen du («Segida: 1 / 3»); huts egiteak 0an uzten du. «✕ Irten erronkatik» botoiak erronka uzten du |

«Hatz-marken albumak» («Ikusi albuma» botoia) elementu bakoitzeko zerrenda bat du, bere 10 marra ikusgaiekin (3 hidrogenoarenak, 2 helioarenak, 1 sodioarenak eta 4 neonarenak). Marra bakoitza atomo batek lehen aldiz igortzen duenean itsasten da, edozein modutan.

## Maila bakoitzean nola erabili

DBHko 4. mailan, simulazioak eduki zehatza ematen die eredu atomiko kuantikoei eta energia garraiatzen duen argiari. Batxilergoko 1. mailan, tresna nagusia da erradiazioarekiko interakzioa eta egitura elektronikoa erlazionatzeko. Batxilergoko 2. mailako Kimikan, espektro atomikoei eta Bohrren eredutik egindako bideari laguntzen die. DBHko 3. mailan eta lehenagokoetan ez dago simulazioa sartzeko jakintzarik. Aipatutako oinarrizko jakintzak eta ebaluazio-irizpideak Euskadiko curriculumekoak dira (77/2023 Dekretua DBHrako eta 76/2023 Dekretua Batxilergorako, EHAA, 2023ko ekainaren 9a), testu ofizialaren euskarazko bertsioan. Izartxoak (*) ezinbesteko jakintza dela adierazten du, dekretuan bezala. Kontuan izan DBHko 4. mailako Fisika eta Kimika aukerakoa dela.

### DBHko 4. maila (Fisika eta Kimika): energia-mailak eta argiaren kolorea

*15-16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa: «Eredu atomikoak: eredu atomiko klasiko eta kuantiko nagusien garapen historikoa eta partikula subatomikoen deskribapena, fisikaren eta kimikaren aurrerapenekin duten erlazioa ezarriz.*» eta «Atomoen egitura elektronikoa: atomo baten konfigurazio elektronikoa eta horrek taula periodikoan duen posizioarekin […] duen erlazioa.*». C multzoa: «Energia-transferentziak: […] Argia eta soinua, energia transferitzen duten uhin gisa.*». A multzoa: «Ikaskuntza zientifikoko hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak […].*».

**Ebaluazio-irizpideak.** 1.1 (eguneroko fenomeno fisiko-kimikoak ulertzea eta printzipio, teoria eta lege egokien arabera zorrotz azaltzea), 2.2 (modu esperimentalean edo deduktiboan egiazta daitezkeen erantzunak aurreikustea) eta 6.1 (zientzia etengabe eraikitzen ari den prozesua dela onartzea, aurrerapen zientifikoen analisi historikoaren bidez).

Euskadiko curriculumak ez ditu espektroak eta energia-mailak 4. mailan aipatzen; «eredu atomiko […] kuantiko»etan eta energia transferitzen duen uhin gisa ulertutako argian sartzen dira.

**Helburuak.** Elektroiak energia-maila jakin batzuk baino ez dituela betetzen ohartzea. Xurgatzea maila igotzearekin eta igortzea maila jaistearekin lotzea. Argiaren kolorea jauziaren energiarekin erlazionatzea. Espektroa elementu bakoitzaren hatz-marka gisa ulertzea.

**Azalpen-sekuentzia (15-20 min).**

1. Fotoiak hidrogenoarekin. Sakatu «Kolore bakarra» eta «Fotoi bat» (eszena «Argi zuria» eta «Jarraitua»rekin hasten da) eta utzi 550 nm-an. Jaurti «▸ Jaurti» botoiarekin edo lanpara sakatuta. Fotoiak aurrera egiten du: errotuluak «AURRERA DOA» dio eta 2,25 eV daramatzala eta atomoaren jauzi batek ere ez duela hori balio azaltzen du. Galdetu zergatik ez dion atomoak probetxurik ateratzen.
2. Igo uhin-luzera 656 nm-ra eta jaurti. Errotuluak «656 nm XURGATZEN DU» dio, n=2-tik n=3-ra egindako jauzia dela (1,89 eV) azaltzen du, eta elektroia hurrengo orbitara igotzen da. «Energia-mailak» atalean, gezi batek «ΔE = 1,89 eV» markatzen du.
3. Itxaron 3-5 s inguru: errotuluak «656 nm IGORTZEN DU» dio eta atomoak fotoi bat igortzen du edozein norabidetan. Lerro gorria espektroskopioko «igorpena · alboan» bandan agertzen da. Ondorioztatu atomoak energia kolore bereko argi gisa itzultzen duela.
4. Errepikatu 486 nm-rekin (2,55 eV) eta 434 nm-rekin (2,86 eV), jaurtiketa bakoitzaren aurretik atomoa jaitsi arte itxaronez (edo «Garbitu» erabiliz). Seinalatu argi urdinagoa edo bioletagoa jauzi handiagoei dagokiela. Batzuetan jaitsiera urrats batzuetan egiten da: «1879 nm IGORTZEN DU · IR» eta gero «656 nm IGORTZEN DU»; fotoi infragorria ez da ikusten, baina «IR» kutxan markatzen da.
5. Pasatu «Gas ionizatua» modura 5,0 eV-an. Hidrogenoaren hiru lerro ikusgaiak agertzen dira eta, segundo batzuen buruan, «HIDROGENOAREN HATZ-MARKA!» zigilua. Aldatu elementua sodiora (589 nm-ko lerro horia, kaleko farola zaharrak) eta neonera (errotulu argitsuen gorriak eta laranjak). Elementu bakoitzak espektro desberdina ematen du.

### Batxilergoko 1. maila: espektroak eta egitura elektronikoa

*16-17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa, «Lotura kimikoa eta materiaren egitura»: «Atomoen egitura elektronikoa, erradiazio elektromagnetikoarekin interakzioaren analisiaren ondoren: elementu batek taula periodikoan duen posizioaren azalpena eta talde bakoitzeko elementu kimikoen propietateen antzekotasunen azalpena.».

**Ebaluazio-irizpideak.** 1.2 (eguneroko egoeretatik abiatuta proposatutako problema fisiko-kimikoak ebaztea, lege eta teoria zientifikoak aplikatuz) eta 3.3 (prozesu fisiko-kimiko bati buruzko informazioa interpretatu eta adierazteko hainbat formatu erabiltzea).

Euskadiko curriculumak ez ditu espektro atomikoak 1. mailako jakintza berezi gisa aipatzen; «erradiazio elektromagnetikoarekin interakzioa»n sartzen dira. Izen propioarekin Batxilergoko 2. mailako Kimikan agertzen dira.

**Helburuak.** Fotoi baten energia E = h·c / λ erabiliz kalkulatzea. Lerro bakoitza mailen arteko energia-diferentzia batekin erlazionatzea. Fotoien bidezko kitzikapena (energia zehatza) eta talka bidezkoa (gutxieneko energia) bereiztea. Energiaren kontserbazioa jauzi-segidei aplikatzea.

**Azalpen-sekuentzia (15-20 min).**

1. Fotoiak hidrogenoarekin eta «Kolore bakarra» 656 nm-an. Ireki «Ikusi jauziak» eta egiaztatu n=2 ↔ n=3 jauziaren ΔE. Kalkulatu arbelean 656 nm-ko fotoi baten energia: E = 6,63·10⁻³⁴ · 3,00·10⁸ / 656·10⁻⁹ = 3,03·10⁻¹⁹ J = 1,89 eV. Egiaztatu taularekin bat datorrela.
2. Jarri 600 nm (graduatzailearen gainean teklatuko geziekin) eta jaurti: errotuluak «AURRERA DOA» dio eta 2,07 eV daramatzala, inongo jauziri ez dagokiona. Jarri 486 nm: xurgatu egiten da eta elektroia 2,55 eV-ko mailara igotzen da.
3. Behatu 2,55 eV-tik abiatutako deskitzikapena. Bi urratsetan jaisten bada, 1879 nm (0,66 eV) eta 656 nm (1,89 eV) igortzen ditu. Batu: 0,66 + 1,89 = 2,55 eV. Energia kontserbatu egiten da.
4. «Talka» modua hidrogenoarekin eta «Elektroi bat». 1,5 eV-ekin «TALKA JAUZIRIK GABE» ateratzen da: ez da lehen jauzira iristen (1,89 eV) eta hiru mailek «✗ ez da iristen» markatzen dute. 2,0 eV-ekin, «KITZIKATUA» eta «JAUZI!» zigilua: 1,89 eV ematen ditu eta 0,1 eV-ekin jarraitzen du. 3,0 eV-ekin hiru mailetara iristen da, 2,86 eV-koa kitzikatzen du eta 0,1 eV-ekin jarraitzen du. Konparatu fotoiarekin, zeinak energia zehatza behar duen.
5. «Gas ionizatua» sodioarekin 3,0 eV-an: 589 nm-ko lerroa baino ez da agertzen (2,10 eV) eta, ikusgai bakarra denez, «SODIOAREN HATZ-MARKA!» zigilua. 3,6 eV-an oraindik ez dago besterik: 3,62 eV behar dira. 3,8 eV-an talkak 3d mailara iristen dira eta 819 nm ere agertzen da «IR» kutxan. Egiaztatu 2,10 + 1,52 = 3,62 eV dela. Ez dago 3d → 3s lerro zuzenik: jauzi hori debekatuta dago eta atomoak beti 3p-tik jaisten da.
6. Amaitu absortzio-espektroarekin. Itzuli «Fotoiak» modura hidrogenoarekin, «Argi zuria», «Jarraitua» eta «Fotoi-fluxua» «Maximoa»n. Atomoak 434, 486 eta 656 nm-ko fotoiak kentzen ditu sortatik: segundo gutxiren buruan marra ilunak agertzen dira posizio horietan «xurgapena · aurrez aurre» bandan eta, justu azpian, «igorpena · alboan» bandako marra distiratsuak, «BAT DATOZ!» zigiluarekin. Galdetu zergatik dagoen alboan aurrez aurre falta den argia soberan.

### Batxilergoko 2. maila (Kimika): Bohrren eredutik hidrogenoaren espektrora

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa, «Lotura kimikoa eta materiaren egitura», «1. Espektro atomikoak»: «Espektro atomikoak, eredu atomikoa berrikusteko beharraren erantzule gisa. […]» eta «Elementuen igorpen-espektroaren eta xurgapen-espektroaren interpretazioa. Atomoaren egitura elektronikoarekiko erlazioa.». «2. Egitura atomikoaren printzipio kuantikoak»: «Espektro atomikoen fenomenoaren eta energiaren kuantizazioaren arteko erlazioa. Bohr-en eredutik eredu mekano-kuantikoetara: hainbat mailatako egitura elektroniko baten beharra.».

**Ebaluazio-irizpideak.** 2.3 (kimikaren ereduak eta legeak modu informatu, koherente eta arrazoituan aplikatzea), 6.1 (kimikaren funtsezko kontzeptuak azaltzea, beste diziplina batzuen eta bereziki fisikaren kontzeptuak aplikatuz) eta 6.3 (kimikaren problemak ebaztea, matematikak eta teknologiak eskaintzen dituzten tresnak erabiliz).

Euskadiko curriculumak ez ditu Bohrren postulatuak eta Balmerren seriea izenez aipatzen; «Bohr-en eredutik eredu mekano-kuantikoetara» doan bidean sartzen dira.

**Helburuak.** Hidrogenoaren espektro ikusgaia Balmerren serie gisa interpretatzea. Bohrren postulatuak ikusten denarekin lotzea. Kuantizazioa energia-atalaseekin erakustea. Ereduaren mugak hainbat elektroi dituzten atomoetan ezagutzea.

**Azalpen-sekuentzia (15-20 min).**

1. Seinalatu hidrogenoaren errotuluak: simulazioko mailak n = 2, 3, 4 eta 5 dira, n = 2-tik neurtutako energiekin. Oinarrizkoa, n = 1, ereduaren kanpoan geratzen da.
2. Egiaztatu E_n = −13,6 / n² eV erabiliz: E₃ − E₂ = 1,89 eV, E₄ − E₂ = 2,55 eV eta E₅ − E₂ = 2,86 eV. «Energia-mailak» atalarekin bat datoz. Balmerren formulak 656, 486 eta 434 nm ematen ditu.
3. «Gas ionizatua» hidrogenoarekin 2,0 eV-an: 656 nm-ko lerroa baino ez da agertzen. Igo 2,6 eV-ra: 486 nm ere agertzen da. 3,0 eV-an 434 nm agertzen da. Sakatu «Garbitu» aldaketa bakoitzaren aurretik eta itxaron 30 s inguru: lerro bakoitzak atari bat du, energia kuantizatuta dago.
4. Seinalatu «IR» kutxako 1879 eta 1278 nm-ko IR lerroak. n = 3-n amaitzen diren jauziei dagozkie, Paschenen seriea.
5. Itzuli «Fotoiak» modura «Argi zuria», «Jarraitua» eta «Maximoa»rekin. «xurgapena · aurrez aurre» bandako marra ilunak «igorpena · alboan» bandako lerroen gainean geratzen dira, eta «BAT DATOZ!» agertzen da: xurgatutako uhin-luzerak igorritakoak berak dira. Erlazionatu elementu beraren bi espektroak eta izarren osaera ezagutzeko duten erabilgarritasuna.
6. Aldatu sodiora. 3s eta 3p etiketek Bohrrek azaltzen ez dituen azpimailak adierazten dituzte. Erabili ereduaren mugak eta zenbaki kuantikoen beharra aurkezteko.

### Batxilergoko 2. maila (Fisika): noizbehinkako errepasoa

*17-18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

Ez dago espektroei buruzko jakintza espezifikorik. Simulazioak E multzoari lagun diezaioke, «Fisika erlatibista, kuantikoa, nuklearra eta partikulena», «Uhin-korpuskulu dualtasuna eta kuantizazioa: De Broglie-ren hipotesia eta efektu fotoelektrikoa» lantzean. Hidrogenoarekin, «Kolore bakarra» 550 nm-an eta «Jarraitua» «Fotoi-fluxua» «Maximoa»n dela, fotoi bat ere ez da xurgatzen (eta 100 fotoien erronka betetzen da). Efektu fotoelektrikoarekiko analogia zuzena da: fotoi bakoitzaren energiak du garrantzia, ez zenbat iristen diren.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak batez ere argiaren energia jarraitua dela eta haren intentsitatearen araberakoa baino ez dela dioen ideiari egiten dio aurre. Errenkada bakoitzak ohiko aurretiazko ideia bat eta simulazioarekin nola desegin adierazten du.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Argi asko iristen bada, atomoak xurgatu egingo du azkenean» | Fotoi bakoitza xurgatzen da bere energia jauzi batekin bat badator bakarrik | Hidrogenoa, «Kolore bakarra» 550 nm-an, «Jarraitua» eta «Fotoi-fluxua» «Maximoa»: denek aurrera egiten dute. 656 nm-an, xurgatu egiten dira |
| «Elektroiak edozein energia izan dezake» | Atomoaren energia kuantizatuta dago | «Energia-mailak» hidrogenoarekin: 0; 1,89; 2,55 eta 2,86 eV bakarrik. 600 nm-an fotoiak aurrera egiten du |
| «Argi gorriak argi urdinak baino energia gehiago du» | Fotoiaren energia handitzen da λ txikitzean | Hidrogenoa: 656 nm 1,89 eV-ri dagokio eta 434 nm 2,86 eV-ri. Ikusi «Ikusi jauziak» atalean |
| «Atomoak fotoi bera itzultzen du berehala, ispilu bat bezala» | Pixka bat kitzikatuta geratzen da eta edozein norabidetan igortzen du, batzuetan urrats batzuetan | Hidrogenoa 486 nm-an: segundo batzuen buruan 1879 nm igor ditzake eta gero 656 nm, norabide desberdinetan |
| «Atomo batek kolore bat xurgatzen badu, ezin du igorri» edo «kolore batzuk xurgatzen ditu eta beste batzuk igortzen ditu» | Kolore berberak xurgatzen eta igortzen ditu; aurrez aurre argi hori falta da eta alboan soberan dago | Hidrogenoa, «Argi zuria», «Jarraitua» eta «Maximoa»: marra ilunak «xurgapena · aurrez aurre» bandan eta distiratsuak «igorpena · alboan» bandan, posizio berdinetan («BAT DATOZ!») |
| «Elektroiak energia zehatza behar du, fotoiak bezala» | Talkaz, jauzia adina edo gehiago energia izatea nahikoa da; elektroiak soberan duenarekin jarraitzen du | Talka hidrogenoarekin 2,0 eV-an: «KITZIKATUA» eta «JAUZI!»; 3,0 eV-an hiru mailatara iristen da. 1,5 eV-an, «TALKA JAUZIRIK GABE» |
| «Lanpara distiratsu dago gasa berotzen edo erretzen delako» | Elektroien talkek atomoak kitzikatzen dituzte eta horiek deskitzikatzean argia igortzen dute | «Gas ionizatua» hidrogenoarekin 1,0 eV-an: «ARGIRIK EZ», elektroiak daude baina atomorik ez da kitzikatzen. Igo 2,0 eV-ra: «DISTIRATZEN DU» 656 nm-ko argiarekin |
| «Gas guztiek argi bera ematen dute» | Elementu bakoitzak bere espektroa du, hatz-marka bat bezala | «Gas ionizatua» 5,0 eV-an: aldatu hidrogenoa, helioa, sodioa eta neona artean. Bakoitzak bere «… HATZ-MARKA!» zigilua lortzen du. Gero, «? Probatu gas misteriotsu bat» |
| «Ikusten dugun argia baino ez dago» | Igorpen ultramoreak eta infragorriak daude | «Gas ionizatua» sodioarekin 3,8 eV-an: 819 nm agertzen da «IR» kutxan. Hidrogenoarekin 5,0 eV-an, 1879 eta 1278 nm |

## Ezagutzea komeni diren sinplifikazioak

Simulazioak «maila diskretuak, energia jakineko jauziak» ideiari ematen dio lehentasuna, eta horretarako atomoak eta denborak sinplifikatzen ditu. Komeni da lizentzia horiek ezagutzea, nahi gabe ideia okerrak ez indartzeko.

1. **Hidrogenoa n = 2-n hasten da.** Mailak n = 2tik n = 5era doaz eta 0; 1,89; 2,55 eta 2,86 eV balio dute, n = 2-tik neurtuta: lerroak Balmerrenak dira. Oinarrizkoa, n = 1, kanpoan geratzen da, eta «Ikusi jauziak» ataleko oharrak hala dio. DBHko 4. mailan nahikoa da «beheko maila»z hitz egitea.
2. **Energia positiboak eta maila gutxi.** Energia guztiak beheko mailatik neurtzen dira, 0 balioarekin, eta ez dago energia negatiborik ez ionizaziorik. Atomo bakoitzak 3 eta 5 maila artean ditu. Batxilergoko 2. mailan komeni da gogoraraztea E_n = −13,6 / n² eV dela.
3. **Beheko maila ez da beti oinarrizkoa.** Helioan eta neonean, E₁ maila egoera kitzikatua da jada. Benetako oinarrizkotik 20 eV inguru beharko lirateke. Sodioan mailak 3s, 3p eta 3d dira, benetako energiekin; 3s ↔ 3d jauzia debekatuta dago eta ez da agertzen. Batxilergorako, maila-eredu gisa aurkeztu, ez datu zehatz gisa.
4. **Xurgapen-tartea.** «Argi zuria» aukeratuta, lerro batetik 18 nm baino gutxiagora dagoen edozein fotoi xurgatzen da: hidrogenoarekin, 640 nm ere xurgatzen da 656 nm balitz bezala. «Kolore bakarra» aukeratuta tartea 2 nm baino ez da, beraz uhin-luzera zehatza jarri behar da (graduatzailea 2 nm-ko urratsetan mugitzen da). Benetako lerroak askoz meheagoak dira. Gainera, fotoi ikusgaiak bakarrik xurgatzen dira eta beheko mailatik bakarrik: dagoeneko kitzikatuta dagoen atomo batek fotoiak pasatzen uzten ditu jaitsi arte.
5. **Ausazko jauzi-segida eta denbora motelak.** Atomoa 1,3-2,7 s egoten da kitzikatuta, eta gero 2 s maila bakoitzean igorri aurretik (hodian, 0,7-1,7 s kitzikatuta eta 2 s maila bakoitzeko; igorri ondoren, atomo bakoitzak 2 s atseden hartzen du). Elektroiaren jauzia orbiten artean, aldiz, segundo baten hamarren batekoa da. Maila bakoitzetik beheragoko edozeinera jaisten da, trantsizio baimendua duenera, probabilitate berarekin (sodioan, 3d-tik 3p-ra bakarrik). Errealitatean batez besteko bizitza nanosegundo ingurukoa da eta trantsizio batzuk beste batzuk baino askoz probableagoak dira.
6. **Talka sinplifikatuak.** «Talka» moduan, elektroiak iristen den mailarik altuena kitzikatzen du, energia hori bera ematen du eta soberan duenarekin poliki-poliki jarraitzen du; jauzirik ez badu lortzen, energia berarekin errebotatzen du. Atomoarekin talka egiten du aske badago bakarrik, beheko mailan. «Gas ionizatua» moduan, talka posible bakoitzak % 40ko probabilitatearekin kitzikatzen du eta elektroia moteldu egiten da, baina anodorantz jarraitzen du. «Elektroien energia» elektroi bakoitzarena da, ez lanpara baten benetako tentsioa.
7. **Planeta gisako orbitak.** Elektroiak orbita zirkularretan egiten du bira, eskalarik gabe marraztuta (hidrogenoaren erradioak 68tik 168ra doaz, marrazkiaren unitateetan). Bohrren ereduan erradioak n²-rekin hazten dira. Batxilergoko 2. mailan komeni da orbitalaren ideiarekin kontrastatzea.
8. **Beren kabuz ezabatzen diren espektroak.** Espektroetako eta UV eta IR kutxetako marrek distira erdia galtzen dute 77 s inguruan; pausan izoztu egiten dira. Absortzio-espektroa «Fotoiak» moduan bakarrik agertzen da eta marra ikusgaiak bakarrik biltzen ditu. «Gas ionizatua» moduan, marra bakoitzaren gaineko fotoi-kontagailuak ez dira itzaltzen: «Garbitu» sakatuta edo «Gas kantitatea» aldatuta bakarrik jartzen dira zeroan.
9. **IR kutxa 3000 nm-ra mugatuta.** Hidrogenoaren 4003 nm-ko lerroa eta neonaren 3444 eta 6889 nm-koak igortzen dira, baina ez dira marrazten. «Ikusi jauziak» atalean bakarrik agertzen dira.
10. **Zigiluak eta erronkak.** Zigiluak behin ateratzen dira elementu eta bisita bakoitzeko. Erronketan eta albumean lortutakoa ekipoko nabigatzailean gordetzen da, beraz ordenagailu partekatu batean ikasle batzuen aurrerapena nahastu egiten da: «↺ Ezabatu lortutakoa» botoiak berrabiarazten du.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/espectros/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka du; beraz, informatika-gelan, tabletekin edo etxeko lan gisa erabil daiteke. Word eta LibreOffice formatuetan deskargatzen da, egokitu ahal izateko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 4. maila | Hasi aurretik, 1.etik 4.era bitarteko jarduerak, Aplikatu ikasitakoaren 3. eta 4. galderak, Berrikusi zure ideiak eta Autoebaluazioa | Saio bat |
| Batxilergoko 1. maila | Hasi aurretik, 1.etik 6.era bitarteko jarduerak (7.a aukerakoa da), Aplikatu ikasitakoa, Berrikusi zure ideiak eta Autoebaluazioa | 50-55 minutuko saio bat, edo bi |
| Batxilergoko 2. mailako Kimika | 3., 5. eta 6. jarduerak eta Gehiago jakiteko | Saio bat |

«Hasi aurretik» taulak argiari eta atomoei buruzko bost aurretiazko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira hara. 7. jarduerak (gas misteriotsua) itxiera-lan gisa edo etxeko lan gisa balio du, 4. jardueraren ondoren. Jarduera batzuek itxaron beharra dute (atomoak 5 s inguru behar ditu berriz jaisteko eta gasaren marrek 10 eta 40 s artean ateratzeko): komeni da ikasleei abisatzea.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | Denak gezurrak. a) Bere jauzien uhin-luzerak baino ez ditu xurgatzen (1. jarduera). b) Zenbait mailatan bakarrik egon daiteke (1. jarduera). c) Fotoi bakoitzaren energiak du garrantzia, ez zenbat iristen diren (1. jarduera). d) Elementu bakoitzak bere espektroa du (4. jarduera). e) Urdinak gehiago darama (3. jarduera) |
| 1. jarduera | 550 nm (berdea): ez, «AURRERA DOA». 600 nm (laranja): ez. 656 nm (gorria): bai, n = 2 → 3, 1,89 eV. 486 nm (urdin berdexka): bai, n = 2 → 4, 2,55 eV. 434 nm (bioleta): bai, n = 2 → 5, 2,86 eV. Elektroia maila jakinetara bakarrik igaro daiteke; fotoiak energia-diferentzia hori zehazki eraman behar du |
| 2. jarduera | Ez: 3-5 s-ra jaitsi egiten da eta fotoi bat igortzen du. 656: 656 nm igortzen ditu edozein norabidetan; lerro gorria «igorpena · alboan» bandan. 486: 486 nm igortzen ditu edo, bi urratsetan, 1879 nm (IR, «IR» kutxa) eta 656 nm. 0,66 + 1,89 = 2,55 eV: energia kontserbatzen da |
| 3. jarduera | 656 nm, gorria, n = 2 ↔ 3, 1,89 eV. 486 nm, urdin berdexka, n = 2 ↔ 4, 2,55 eV. 434 nm, bioleta, n = 2 ↔ 5, 2,86 eV. Uhin-luzera zenbat eta txikiagoa, energia gehiago, E = h · c / λ formulak dioen bezala |
| 4. jarduera | Hidrogenoa: 656, 486 eta 434 nm (gorria nagusi). Helioa: 588 eta 447 nm (horia eta urdina). Sodioa: 589 nm (horia). Neona: 703, 639, 585 eta 454 nm (gorriak eta laranjak). Elementu bakoitzak maila desberdinak ditu eta lerro desberdinak igortzen ditu: horiek identifikatuz jakin daiteke zer elementu dauden izar baten argian |
| 5. jarduera | 1,5 eV: «TALKA JAUZIRIK GABE», maila batera ere ez («✗ ez da iristen»), elektroiak 1,5 eV-rekin errebotatzen du. 2,0 eV: «KITZIKATUA» eta «JAUZI!»; 1,89 eV-ko mailara iristen da eta 0,1 eV-rekin jarraitzen du. 3,0 eV: 1,89, 2,55 eta 2,86 eV-ko mailetara iristen da, altuena kitzikatzen du eta 0,1 eV-rekin jarraitzen du. Elektroiak ez du energia zehatza behar: nahikoa da gutxienez jauziarena izatea, eta gainerakoa berarekin eramaten du |
| 6. jarduera | Marra ilunak 656, 486 eta 434 nm-an, lerro distiratsuen gainean zehazki; «BAT DATOZ!» zigilua. Atomoak jauzi berberetan xurgatzen eta igortzen du, maila berberen artean: aurrez aurre argi hori falta da, eta alboan soberan dago |
| 7. jarduera | Erantzun irekia. Pistak: 656, 486 eta 434 nm, hidrogenoa; 588 eta 447 nm, helioa; 589 nm bakarrik, sodioa; 703, 639, 585 eta 454 nm, neona. Helioak eta sodioak ia berdina den marra horia dute (588 eta 589 nm): helioaren 447 nm-koaz eta infragorriaz bereizten dira (1851 nm helioan, 819 nm sodioan). Ez da marra guztien zain egon behar |
| Aplikatu ikasitakoa | 1) E = 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / 656 · 10⁻⁹ = 3,03 · 10⁻¹⁹ J = 1,89 eV. 2) λ = h · c / E = 1,99 · 10⁻²⁵ / (2,10 · 1,60 · 10⁻¹⁹) ≈ 592 nm, horia: sodioa (589 nm). 3) Sodioak ia 589 nm-an bakarrik igortzen du (horia), eta neonaren lerro ikusgai indartsuenak gorrian eta laranjan daude. 4) Haren energia (2,07 eV) ez dator bat inongo jauzirekin: berdin dio zenbat iristen diren |
| Gehiago jakiteko | 1) E₃ − E₂ = 13,6 · (1/4 − 1/9) = 1,89 eV; E₄ − E₂ = 2,55 eV; E₅ − E₂ = 2,86 eV. Bat datoz. 2) 656 nm 2,0 eV-an agertzen da (graduatzailearen 1,89 eV-tik gorako lehen balioa), 486 nm 2,6 eV-an (2,55 eV) eta 434 nm 3,0 eV-an (2,86 eV): lerro bakoitzak atari bat du, energia kuantizatuta dagoelako |
